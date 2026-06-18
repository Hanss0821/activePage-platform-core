<template>
  <div class="page" :style="skinVars">
    <van-pull-refresh v-model="isRefreshing" :pulling-text="$t('pullToRefresh')" :loosing-text="$t('releaseToRefresh')"
      :loading-text="$t('loading')" @refresh="onRefresh">
      <div class="page__content">
        <HeroBanner :date="actDate" :countdown-ms="countDownMs" :tabs="mainTabs" :active-key.sync="currentTab"
          @rule="showRuleModal = true" @change="onMainTabChange" />

        <template v-if="currentTab === 1">
          <div class="page__smash-block">
            <div class="page__user-info">
              <UserInfoSection :user-info="smashUserInfo" :recharge-amount="smashRechargeAmount"
                :total-consume="smashTotalConsume" :milestone-list="smashMilestoneList" :gap-to-next="smashGapToNext"
                @open-tips="showHammerTipsDialog = true" />
            </div>

            <div class="page__smash-egg">
              <SmashEggSection ref="smashEggSection" :golden-hammer="smashGoldenHammer"
                :rainbow-hammer="smashRainbowHammer" :golden-egg-prizes="goldenEggPrizeList"
                :color-egg-prizes="colorEggPrizeList" :scroll-paused="showPreview" :show-record-btn="false"
                @open-record="showSmashRecordDialog = true" @preview="handlePreview"
                @smash-success="handleSmashSuccess" />
            </div>

            <button type="button" class="page__record-btn" @click="showSmashRecordDialog = true">
              {{ $t('smashRecordBtn') }}
            </button>
          </div>
        </template>

        <RankTabPanel v-if="currentTab === 2" :rank-list="rankList" :self-info="selfInfo"
          :rank-list-loading="rankListLoading" :rank-list-finished="rankListFinished" :rank-list-error="rankListError"
          @rank-reward-click="handleRankRewardClick" @rank-list-load="loadMoreRank" @rank-list-retry="retryLoadMoreRank" />
      </div>
    </van-pull-refresh>

    <StatusDialog :visible.sync="showStatusDialog" :status="actStatus" :start-title="$t('eventNotStarted')"
      :end-title="$t('eventHasEnded')" :content="statusDialogContent" />

    <RewardPreview v-if="showPreview" v-model="showPreview" :item="previewItem" />

    <RankRewardDialog :visible.sync="showRankRewardDialog" :list="rankRewardConfig" />

    <RuleDialog :visible.sync="showRuleModal" :reset-coin-label="ruleResetCoinLabel" />

    <HammerTipsDialog :visible.sync="showHammerTipsDialog" :list="hammerTipsList" />

    <SmashRecordDialog :visible.sync="showSmashRecordDialog" />

    <SmashWinRewardDialog :visible.sync="showSmashWinDialog" :result="smashWinResult" />
  </div>
</template>

<script>
import { source, preloadSourceImages, toSkinCssVarName, toSkinCssValue } from '@/assets/static.js'
import { convertUTCToZoneTime, formatCoin } from '@resource/js/utils.js'
import StatusDialog from '@/components/StatusDialog.vue'
import HeroBanner from '@/components/HeroBanner.vue'
import UserInfoSection from '@/components/UserInfoSection.vue'
import SmashEggSection from '@/components/SmashEggSection.vue'
import RankTabPanel from '@/components/panels/RankTabPanel.vue'
import RankRewardDialog from '@/components/RankRewardDialog.vue'
import RuleDialog from '@/components/RuleDialog.vue'
import HammerTipsDialog from '@/components/HammerTipsDialog.vue'
import SmashRecordDialog from '@/components/SmashRecordDialog.vue'
import SmashWinRewardDialog from '@/components/SmashWinRewardDialog.vue'
import RewardPreview from '@resource/components/list/rankingList/rewardPreview.vue'
import { getActivityInfo, getRankList } from '@/api/api.js'
import { MILESTONE_HAMMER_REWARD_ICON } from '@/static/data.js'
import { RANK_LIST_ROW_MAX } from '../../comm/utils/rankDisplay.js'

/** 榜单：接口一次全量返回，前端 slice 触底加载 */
const RANK_LIST_LOAD_MODE = 'slice-full'
const RANK_LIST_PAGE_SIZE = 10
const RANK_LIST_MAX = RANK_LIST_ROW_MAX

export default {
  name: 'page',

  components: {
    StatusDialog,
    HeroBanner,
    UserInfoSection,
    SmashEggSection,
    RankTabPanel,
    RankRewardDialog,
    RuleDialog,
    HammerTipsDialog,
    SmashRecordDialog,
    SmashWinRewardDialog,
    RewardPreview,
  },

  provide() {
    return { root: this }
  },

  data() {
    return {
      isRefreshing: false,
      currentTab: 1,

      startTime: '',
      endTime: '',
      currentTime: '',
      endTimeUnix: 0,
      nowTimeUnix: 0,

      showStatusDialog: false,
      showRuleModal: false,
      showHammerTipsDialog: false,
      showSmashRecordDialog: false,
      showSmashWinDialog: false,
      smashWinResult: {},
      showRankRewardDialog: false,
      showPreview: false,
      previewItem: {},

      rewardTypeMap: {},
      rankRewardConfig: [],
      smashHomeInfo: {},
      smashUserInfo: {},
      smashRechargeAmount: 0,
      smashTotalConsume: 0,
      smashMilestoneList: [],
      smashGapToNext: 0,
      smashGoldenHammer: 0,
      smashRainbowHammer: 0,
      hammerTipsList: [],
      goldenEggPrizeList: [],
      colorEggPrizeList: [],
      prevTaskGoldenEggAdd: 0,
      prevTaskColorEggAdd: 0,

      rankList: [],
      selfInfo: {},
      rankListLoading: false,
      rankListFinished: false,
      rankListError: false,
      rankPage: 0,
      rankListSliceIndex: 0,
      rankListSource: [],
      rankListSession: 0,
    }
  },

  computed: {
    mainTabs() {
      return [
        { key: 1, labelKey: 'tabLuckySmash' },
        { key: 2, labelKey: 'tabLeaderboard' },
      ]
    },

    skinVars() {
      return Object.entries(source).reduce((acc, [key, value]) => {
        if (value === undefined || value === null || value === '') return acc
        const cssKey = toSkinCssVarName(key)
        acc[`--${cssKey}`] = toSkinCssValue(value)
        return acc
      }, {})
    },

    actStatus() {
      if (!this.startTime || !this.endTime || !this.currentTime) return 0
      const now = new Date(this.currentTime).getTime()
      const start = new Date(this.startTime).getTime()
      const end = new Date(this.endTime).getTime()
      if (now < start) return 1
      if (now > end) return 2
      return 3
    },

    actDate() {
      const fmt = (dateStr) => {
        if (!dateStr) return ''
        const [datePart, timePart] = dateStr.split(' ')
        if (!timePart) return ''
        const [, month, day] = datePart.split('/')
        const [h, m] = timePart.split(':')
        return `${day}/${month} ${h}:${m}`
      }
      return `${fmt(this.startTime)} - ${fmt(this.endTime)}`
    },

    actDateTime() {
      const fmt = (dateStr) => {
        if (!dateStr) return ''
        // convertUTCToZoneTime 返回 "YYYY/MM/DD HH:mm:ss"，先按空格拆日期与时间
        const [datePart, timePart] = dateStr.split(' ')
        if (!datePart || !timePart) return ''
        const [year, month, day] = datePart.split('/')
        if (!year || !month || !day) return ''
        return `${day}/${month}/${year} ${timePart}`
      }
      return `${fmt(this.startTime)} - ${fmt(this.endTime)}`
    },

    statusDialogContent() {
      return `${this.$t('eventTime')}\n${this.actDateTime} (${this.$t('zone')})`
    },

    countDownMs() {
      if (this.actStatus !== 3) return 0
      return Math.max(0, (this.endTimeUnix - this.nowTimeUnix) * 1000)
    },

    /** 规则文案「进度条满 x 金币」占位，取里程碑最大档位 */
    ruleResetCoinLabel() {
      const list = this.smashMilestoneList || []
      if (!list.length) return 'x'
      const maxThreshold = Math.max(...list.map((item) => Number(item.threshold) || 0))
      return maxThreshold > 0 ? formatCoin(maxThreshold) : 'x'
    },
  },

  watch: {
    actStatus: {
      immediate: true,
      handler(val) {
        this.showStatusDialog = val === 1 || val === 2
      },
    },
    currentTab: {
      handler(tab) {
        this.loadTabData(tab)
      },
    },
  },

  async mounted() {
    // 用于服务端调用刷新页面（充值成功后更新活动数据）
    window.reloadPage = () => {
      this.reloadPage()
    }
    preloadSourceImages()
    await this.fetchPageData()
  },

  beforeDestroy() {
    delete window.reloadPage
  },

  methods: {
    handleTimeByZone(startTime, endTime, nowTime) {
      const zone = (this.commonData && this.commonData.are) || 'id'
      this.startTime = convertUTCToZoneTime(zone, startTime)
      this.endTime = convertUTCToZoneTime(zone, endTime)
      this.currentTime = convertUTCToZoneTime(zone, nowTime)
      this.endTimeUnix = Number(endTime) || 0
      this.nowTimeUnix = Number(nowTime) || 0
    },

    mapRewardItem(item = {}) {
      const rewardNum = Number(item.reward_num ?? item.reward_value) || 1
      return {
        reward_id: item.reward_id,
        reward_icon: item.reward_pic || item.reward_icon || item.reward_animate || '',
        reward_type: Number(item.reward_type) || 0,
        reward_value: Number(item.reward_value ?? item.reward_num) || 0,
        reward_num: rewardNum,
        reward_valid: Number(item.reward_valid) || 0,
        reward_level: Number(item.reward_level) || 0,
        reward_animate: item.reward_animate || '',
        label: item.label || '',
        reward_name: item.reward_name || item.label || '',
        reward_desc: item.reward_desc || '',
      }
    },

    /** task_config → 进度条里程碑 */
    mapTaskConfigToMilestones(taskConfig = [], cycleProgress = 0) {
      const progress = Number(cycleProgress) || 0
      const sorted = [...taskConfig].sort(
        (a, b) => Number(a.target_amount) - Number(b.target_amount),
      )
      let foundActive = false

      return sorted.map((item) => {
        const threshold = Number(item.target_amount) || 0
        let status = 0
        if (progress >= threshold) {
          status = 2
        } else if (!foundActive) {
          status = 1
          foundActive = true
        }
        return {
          threshold,
          golden_hammer: Number(item.golden_egg_count) || 0,
          rainbow_hammer: Number(item.color_egg_count) || 0,
          status,
        }
      })
    },

    /** task_config → Tips 对照表 */
    mapTaskConfigToTips(taskConfig = []) {
      return [...taskConfig]
        .sort((a, b) => Number(a.target_amount) - Number(b.target_amount))
        .map((item) => ({
          consume_amount: Number(item.target_amount) || 0,
          golden_hammer: Number(item.golden_egg_count) || 0,
          rainbow_hammer: Number(item.color_egg_count) || 0,
        }))
    },

    /** 距下一档 task 还差多少消耗 */
    calcTaskGapToNext(taskConfig = [], cycleProgress = 0) {
      const progress = Number(cycleProgress) || 0
      const sorted = [...taskConfig].sort(
        (a, b) => Number(a.target_amount) - Number(b.target_amount),
      )
      const next = sorted.find((item) => progress < Number(item.target_amount))
      return next ? Math.max(0, Number(next.target_amount) - progress) : 0
    },

    /** rank_reward_config：补全 start_rank，映射奖励列表 */
    mapRankRewardConfig(list = []) {
      const sorted = [...list].sort(
        (a, b) => Number(a.start_rank ?? a.end_rank) - Number(b.start_rank ?? b.end_rank),
      )
      let prevEnd = 0

      return sorted.map((tier) => {
        const endRank = Number(tier.end_rank) || 0
        const startRank = Number(tier.start_rank) || (prevEnd > 0 ? prevEnd + 1 : endRank)
        prevEnd = Math.max(prevEnd, endRank)
        const rewards = tier.reward_list || tier.rewards || []

        return {
          ...tier,
          start_rank: startRank,
          end_rank: endRank,
          reward_list: rewards.map((item) => this.mapRewardItem(item)),
        }
      })
    },

    handlePreview(item) {
      this.previewItem = item || {}
      this.showPreview = true
    },

    async handleSmashSuccess(data = {}) {
      const remainGolden =
        data.golden_egg_left ?? data.remain_golden ?? data.golden_hammer_remain
      const remainRainbow =
        data.color_egg_left ?? data.remain_rainbow ?? data.rainbow_hammer_remain
      if (remainGolden !== undefined) {
        this.smashGoldenHammer = Number(remainGolden) || 0
      }
      if (remainRainbow !== undefined) {
        this.smashRainbowHammer = Number(remainRainbow) || 0
      }
      this.smashWinResult = {
        mode: 'smash',
        ...this.mapSmashResult(data),
      }
      this.showSmashWinDialog = true
      await this.fetchActivitySmashInfo({ skipLoading: true })
    },

    onMainTabChange(tab) {
      this.currentTab = tab
    },

    handleRankRewardClick() {
      this.showRankRewardDialog = true
    },

    async onRefresh() {
      await this.fetchPageData()
      this.isRefreshing = false
    },

    /** 充值成功后由原生/服务端调用 window.reloadPage 触发 */
    async reloadPage() {
      await this.getActivityConfig()
      await this.fetchRankingUserInfo()
    },

    async fetchPageData() {
      await this.getActivityConfig()
      await this.fetchRankingUserInfo()
      await this.loadTabData(this.currentTab)
    },

    async loadTabData(tab) {
      if (tab === 1) {
        await this.fetchActivitySmashInfo()
        return
      }
      if (tab === 2) {
        this.resetRankListState()
        await this.loadMoreRank()
      }
    },

    /**
     * /api/recharge_lucky_egg/activity_info
     * start_time · end_time · now_time · reward_type_mapping · rank_reward_config
     * recharge_total · cycle_progress · task_config · golden/color_egg_left · *_prize_config
     */
    async getActivityConfig() {
      try {
        const res = await getActivityInfo()
        if (!res || res.code !== 0) return
        this.applyActivityInfo(res.data || {})
      } catch (err) {
        console.error('[getActivityInfo]', err)
      }
    },

    /** 砸蛋 Tab 刷新：与 activity_info 同源 */
    async fetchActivitySmashInfo(options = {}) {
      try {
        const res = await getActivityInfo({}, options)
        if (!res || res.code !== 0) return
        this.applyActivityInfo(res.data || {})
      } catch (err) {
        console.error('[fetchActivitySmashInfo]', err)
      }
    },

    applyActivityInfo(data = {}) {
      const {
        start_time,
        end_time,
        now_time,
        reward_type_mapping,
        rank_reward_config,
        task_config,
        cycle_progress,
        recharge_total,
        golden_egg_left,
        color_egg_left,
        golden_egg_prize_config,
        color_egg_prize_config,
      } = data

      this.smashHomeInfo = data
      this.rewardTypeMap = reward_type_mapping || {}
      this.rankRewardConfig = this.mapRankRewardConfig(rank_reward_config || [])
      this.handleTimeByZone(start_time, end_time, now_time)

      const taskList = task_config || []
      const cycleProgress = Number(cycle_progress) || 0

      this.smashRechargeAmount = Number(recharge_total) || 0
      this.smashTotalConsume = cycleProgress
      this.smashMilestoneList = this.mapTaskConfigToMilestones(taskList, cycleProgress)
      this.smashGapToNext = this.calcTaskGapToNext(taskList, cycleProgress)
      this.smashGoldenHammer = Number(golden_egg_left) || 0
      this.smashRainbowHammer = Number(color_egg_left) || 0
      this.hammerTipsList = this.mapTaskConfigToTips(taskList)
      this.goldenEggPrizeList = (golden_egg_prize_config || []).map((item) => this.mapRewardItem(item))
      this.colorEggPrizeList = (color_egg_prize_config || []).map((item) => this.mapRewardItem(item))
      this.tryShowMilestoneRewardDialog(data)
    },

    /**
     * activity_info：task_golden_egg_add / task_color_egg_add 有值时弹里程碑奖励窗
     */
    tryShowMilestoneRewardDialog(data = {}) {
      const goldenAdd = Number(data.task_golden_egg_add) || 0
      const colorAdd = Number(data.task_color_egg_add) || 0
      if (goldenAdd <= 0 && colorAdd <= 0) return

      const changed =
        goldenAdd !== this.prevTaskGoldenEggAdd || colorAdd !== this.prevTaskColorEggAdd
      this.prevTaskGoldenEggAdd = goldenAdd
      this.prevTaskColorEggAdd = colorAdd
      if (!changed) return

      this.smashWinResult = {
        mode: 'milestone',
        task_golden_egg_add: goldenAdd,
        task_color_egg_add: colorAdd,
        reward_icon: MILESTONE_HAMMER_REWARD_ICON,
      }
      this.showSmashWinDialog = true
    },

    /**
     * /api/recharge_lucky_egg/smash
     * reward_list[] · golden_egg_left · color_egg_left
     */
    mapSmashResult(data = {}) {
      const rewardList = data.reward_list || data.rewards || []
      return {
        ...data,
        egg_type: Number(data.egg_type) || 0,
        reward_list: rewardList.map((item) => this.mapRewardItem(item)),
        golden_egg_left: Number(data.golden_egg_left ?? data.remain_golden ?? 0) || 0,
        color_egg_left: Number(data.color_egg_left ?? data.remain_rainbow ?? 0) || 0,
      }
    },

    resetRankListState() {
      this.rankList = []
      this.selfInfo = {}
      this.rankListLoading = false
      this.rankListFinished = false
      this.rankListError = false
      this.rankPage = 0
      this.rankListSliceIndex = 0
      this.rankListSource = []
      this.rankListSession += 1
    },

    /**
     * /api/recharge_lucky_egg/ranking
     * ranking_list[]：rank · name · head · score · vip_level · uid · tat_id · rid
     */
    mapRankListItems(list = []) {
      return (list || []).map((item) => ({
        rank: Number(item.rank) || 0,
        name: item.name || '',
        head: item.head || '',
        score: Number(item.score) || 0,
        vip_level: Number(item.vip_level) || 0,
        need_score_to_prev: Number(item.need_score_to_prev ?? item.gap_score ?? 0),
        uid: item.uid || '',
        tat_id: item.tat_id || '',
        rid: item.rid || '',
      }))
    },

    /**
     * ranking 吸底「我的」
     * my_rank · my_score · my_name · my_head · my_uid · my_tat_id · my_rid
     */
    applyRankSelfInfo(data = {}) {
      this.selfInfo = {
        rank: Number(data.my_rank) || 0,
        score: Number(data.my_score) || 0,
        name: data.my_name || '',
        head: data.my_head || '',
        vip_level: Number(data.my_vip_level ?? data.vip_level) || 0,
        uid: data.my_uid || '',
        tat_id: data.my_tat_id || '',
        rid: data.my_rid || '',
      }
    },

    /** ranking my_* → 砸蛋 Tab 用户信息栏 */
    applyRankingMyInfo(data = {}) {
      this.smashUserInfo = {
        name: data.my_name || '',
        head: data.my_head || '',
        uid: data.my_uid || (this.commonData && this.commonData.uid) || '',
        tat_id: data.my_tat_id || '',
        rid: data.my_rid || '',
      }
    },

    /** 首屏/刷新：拉 ranking 全量，取 my_* 用户信息 */
    async fetchRankingUserInfo() {
      try {
        const res = await getRankList({}, { skipLoading: true })
        if (!res || res.code !== 0) return
        const data = res.data || {}
        this.applyRankingMyInfo(data)
        this.applyRankSelfInfo(data)
      } catch (err) {
        console.error('[fetchRankingUserInfo]', err)
      }
    },

    mergeRankListItems(current = [], incoming = []) {
      const map = new Map()
        ;[...current, ...incoming].forEach((item) => {
          if (item && item.rank) map.set(item.rank, item)
        })
      return Array.from(map.values()).sort((a, b) => a.rank - b.rank)
    },

    loadMoreRank() {
      if (RANK_LIST_LOAD_MODE === 'slice-full') {
        return this.loadMoreRankByFullThenSlice()
      }
      if (RANK_LIST_LOAD_MODE === 'page-api') {
        return this.loadMoreRankByApi()
      }
      return Promise.resolve()
    },

    retryLoadMoreRank() {
      this.rankListError = false
      return this.loadMoreRank()
    },

    /**
     * 从 rankListSource 追加下一批（TOP3 首次展示，之后每次追加 PAGE_SIZE 条 4 名以后）
     */
    appendRankListSliceFromSource() {
      const top3 = this.rankListSource.filter((item) => item.rank <= 3)
      const rest = this.rankListSource.filter((item) => item.rank > 3 && item.rank <= 99)

      if (this.rankPage === 0) {
        this.rankList = [...top3]
      }

      const start = this.rankListSliceIndex
      const chunk = rest.slice(start, start + RANK_LIST_PAGE_SIZE)
      if (chunk.length) {
        this.rankList = this.mergeRankListItems(this.rankList, chunk)
        this.rankListSliceIndex = start + chunk.length
      }
      this.rankPage += 1

      const restCount = this.rankList.filter((item) => item.rank > 3).length
      this.rankListFinished =
        this.rankListSliceIndex >= rest.length || restCount >= RANK_LIST_MAX
    },

    /** slice-full：首次请求全量 ranking，之后仅本地 slice */
    async loadMoreRankByFullThenSlice() {
      if (this.rankListLoading || this.rankListFinished) return
      const session = this.rankListSession
      this.rankListLoading = true
      this.rankListError = false

      try {
        if (!this.rankListSource.length) {
          const res = await getRankList({}, { skipLoading: true })
          if (session !== this.rankListSession) return
          if (!res || res.code !== 0) {
            this.rankListError = true
            return
          }
          const data = res.data || {}
          const list = this.mapRankListItems(data.ranking_list || data.rank_list || [])
          this.rankListSource = list
            .filter((item) => item.rank > 0 && item.rank <= 99)
            .sort((a, b) => a.rank - b.rank)
          this.applyRankSelfInfo(data)
          this.applyRankingMyInfo(data)
        }

        if (session !== this.rankListSession) return
        this.appendRankListSliceFromSource()
      } catch (err) {
        console.error('[loadMoreRankByFullThenSlice]', err)
        this.rankListError = true
      } finally {
        if (session === this.rankListSession) {
          this.rankListLoading = false
        }
      }
    },

    /** page-api 保留，便于后续切换 */
    async loadMoreRankByApi() {
      if (this.rankListLoading || this.rankListFinished) return
      const session = this.rankListSession
      const nextPage = this.rankPage + 1
      this.rankListLoading = true
      this.rankListError = false

      try {
        const res = await getRankList(
          { page: nextPage, page_size: RANK_LIST_PAGE_SIZE },
          { skipLoading: true }
        )
        if (session !== this.rankListSession) return
        if (!res || res.code !== 0) {
          this.rankListError = true
          return
        }

        const data = res.data || {}
        const incoming = this.mapRankListItems(data.ranking_list || data.rank_list || [])
        this.rankList = this.mergeRankListItems(this.rankList, incoming)
        this.rankPage = nextPage

        if (nextPage === 1) {
          this.applyRankSelfInfo(data)
          this.applyRankingMyInfo(data)
        }

        const page = Number(data.page) || nextPage
        const pageSize = Number(data.page_size) || RANK_LIST_PAGE_SIZE
        const totalCount = Number(data.total_count) || 0
        const hasMore =
          data.has_more != null
            ? data.has_more === true || data.has_more === 1
            : totalCount > 0
              ? page * pageSize < totalCount
              : incoming.length >= pageSize

        this.rankListFinished = !hasMore || this.rankList.length >= RANK_LIST_MAX
      } catch (err) {
        console.error('[loadMoreRankByApi]', err)
        this.rankListError = true
      } finally {
        if (session === this.rankListSession) {
          this.rankListLoading = false
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.page {
  background-color: var(--page-bg);
}

.page__content {
  min-height: 100vh;
  padding-bottom: 60px;
}

$user-info-min-h: 311px;
$user-info-overlap-hero: 28px;
$smash-overlap: 22px;
$record-btn-top-offset: 20px;

.page__smash-block {
  position: relative;
}

.page__user-info {
  position: relative;
  z-index: 2;
  margin-top: -28px;
}

.page__smash-egg {
  position: relative;
  z-index: 1;
  margin-top: -$smash-overlap;
}

$page-record-btn-w: 92px;
$page-record-btn-h: 41px;

.page__record-btn {
  position: absolute;
  top: calc(#{$user-info-min-h} - #{$user-info-overlap-hero} - #{$smash-overlap} + #{$record-btn-top-offset});
  right: 0px;
  z-index: 5;
  width: $page-record-btn-w;
  height: $page-record-btn-h;
  padding: 0;
  padding-left: 20px;
  border: none;
  cursor: pointer;
  background-color: transparent;
  background-image: var(--smash-record-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: var(--smash-record-text-font-family);
  font-size: 13px;
  font-weight: 500;
  color: var(--smash-record-text-color);
  line-height: 1;
}
</style>
