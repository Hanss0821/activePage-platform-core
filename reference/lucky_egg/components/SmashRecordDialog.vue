<!--
  砸蛋记录弹窗：三列记录表（分页）
  skin key：复用 tipsDialogBg / tipsDialogTableHeaderBg / tipsDialog*Color
-->
<template>
  <transition name="smash-record-dialog-fade">
    <div v-if="visible" class="smash-record-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="smash-record-dialog">
        <header class="smash-record-dialog__header">
          <h2 class="smash-record-dialog__title">{{ $t('smashRecordTitle') }}</h2>
        </header>

        <div class="smash-record-dialog__table">
          <div class="smash-record-dialog__table-head">
            <span class="smash-record-dialog__col smash-record-dialog__col--time">{{ $t('recordColTime') }}</span>
            <span class="smash-record-dialog__col smash-record-dialog__col--type">{{ $t('recordColType') }}</span>
            <span class="smash-record-dialog__col smash-record-dialog__col--reward">{{ $t('recordColReward') }}</span>
          </div>

          <div ref="listScroll" class="smash-record-dialog__list">
            <div v-if="showEmpty" class="smash-record-dialog__empty">{{ $t('rankListEmpty') }}</div>
            <van-list v-else v-model="listLoading" :finished="finished" :error.sync="error"
              :loading-text="$t('loading')" :immediate-check="false" @load="fetchRecords">
              <div v-for="item in displayList" :key="item.id" class="smash-record-dialog__row">
                <span class="smash-record-dialog__col smash-record-dialog__col--time">{{ item.timeLabel }}</span>
                <span class="smash-record-dialog__col smash-record-dialog__col--type">{{ item.typeLabel }}</span>
                <span class="smash-record-dialog__col smash-record-dialog__col--reward">{{ item.rewardLabel }}</span>
              </div>
            </van-list>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { getSmashRecord } from '@/api/api.js'
import { convertUTCToZoneTime, formatCoin } from '@resource/js/utils.js'
import rankDataMixin from '@resource/components/list/rankingList/mixin.js'
import { SMASH_RECORD_EGG_TYPE, SMASH_RECORD_PAGE_SIZE } from '@/static/data.js'

const COIN_TYPES = new Set([1, 7])

export default {
  name: 'SmashRecordDialog',

  mixins: [rankDataMixin],

  inject: {
    root: { default: null },
  },

  model: {
    prop: 'visible',
    event: 'update:visible',
  },

  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      originParent: null,
      originNextSibling: null,
      records: [],
      page: 1,
      listLoading: false,
      finished: false,
      error: false,
      fetchSession: 0,
    }
  },

  computed: {
    skinVars() {
      return (this.root && this.root.skinVars) || {}
    },

    showEmpty() {
      return !this.listLoading && !this.records.length && !this.error
    },

    displayList() {
      return (this.records || []).map((item, index) => ({
        id: item.id || `${item.time}_${index}`,
        timeLabel: item.time || '',
        typeLabel: this.getEggTypeLabel(item.egg_type),
        rewardLabel: item.reward_name || '',
      }))
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.$nextTick(() => {
          this.appendToBody()
          this.resetListState()
          this.fetchRecords()
        })
      }
    },
  },

  mounted() {
    if (this.visible) {
      this.appendToBody()
      this.resetListState()
      this.fetchRecords()
    }
  },

  beforeDestroy() {
    this.restoreContainer()
  },

  methods: {
    appendToBody() {
      const el = this.$el
      if (!el || el.parentNode === document.body) return
      this.originParent = el.parentNode
      this.originNextSibling = el.nextSibling
      document.body.appendChild(el)
    },

    restoreContainer() {
      const el = this.$el
      if (!el || !this.originParent || el.parentNode !== document.body) return
      this.originParent.insertBefore(el, this.originNextSibling)
    },

    handleClose() {
      this.$emit('update:visible', false)
      this.$emit('close')
    },

    resetListState() {
      this.fetchSession += 1
      this.records = []
      this.page = 1
      this.finished = false
      this.error = false
      this.listLoading = false
    },

    getEggTypeLabel(eggType) {
      return SMASH_RECORD_EGG_TYPE[Number(eggType)] || ''
    },

    /** reward_list[].reward_type → activity_info.reward_type_mapping 名称 */
    getRewardTypeName(reward = {}) {
      const type = Number(reward.reward_type)
      if (!type) return ''
      if (type === 6) {
        const lang = this.commonData && this.commonData.lang
        return this.getNobleLevelText(lang, reward.reward_level) || ''
      }
      const typeMap = (this.root && this.root.rewardTypeMap) || {}
      return typeMap[type] || typeMap[String(type)] || ''
    },

    formatRewardNum(reward = {}) {
      const type = Number(reward.reward_type)
      const num = Number(reward.reward_num) || 0
      if (COIN_TYPES.has(type)) return formatCoin(num)
      return String(num)
    },

    /** 奖励展示：映射类型名 * reward_num，多项逗号拼接 */
    mapRewardLabels(rewardList = []) {
      return (rewardList || [])
        .map((reward) => {
          const name = this.getRewardTypeName(reward)
          if (!name) return ''
          const num = Number(reward.reward_num) || 0
          if (num > 0) {
            return `${name} * ${this.formatRewardNum(reward)}`
          }
          return name
        })
        .filter(Boolean)
        .join(', ')
    },

    /**
     * /api/recharge_lucky_egg/smash_record
     * ctime · egg_type(1001/1002) · reward_list[]
     */
    mapRecordItem(item = {}, index = 0) {
      const eggType = Number(item.egg_type) || 0
      const ctime = item.ctime
      return {
        id: `${ctime}_${eggType}_${index}`,
        time: this.formatRecordTime(ctime),
        reward_name: this.mapRewardLabels(item.reward_list),
        egg_type: eggType,
      }
    },

    /** ctime（Unix 秒）转大区时间，格式：日/月/年 时分秒 */
    formatRecordTime(ctime) {
      if (ctime === undefined || ctime === null || ctime === '') return ''
      const zone = (this.commonData && this.commonData.are) || 'id'
      const raw = convertUTCToZoneTime(zone, ctime)
      if (!raw) return ''
      const [datePart, timePart] = raw.split(' ')
      if (!datePart || !timePart) return raw
      const [year, month, day] = datePart.split('/')
      if (!year || !month || !day) return raw
      return `${day}/${month}/${year} ${timePart}`
    },

    async fetchRecords() {
      // van-list 触发 @load 时会先把 v-model(listLoading) 设为 true，不可在此拦截 listLoading
      if (this.finished) {
        this.listLoading = false
        return
      }

      const session = this.fetchSession
      this.listLoading = true
      this.error = false

      try {
        const res = await getSmashRecord({ page: this.page }, { skipLoading: true })

        if (session !== this.fetchSession) return
        if (!res || res.code !== 0) {
          this.error = true
          return
        }

        const data = res.data || {}
        const list = (data.record_list || data.smash_record_list || data.list || []).map(
          (item, index) => this.mapRecordItem(item, index),
        )

        this.records = this.page === 1 ? list : this.records.concat(list)

        const pageSize = Number(data.page_size) || SMASH_RECORD_PAGE_SIZE
        const total = Number(data.total)
        const hasTotal = !Number.isNaN(total) && total >= 0
        const hasMore =
          data.has_more != null
            ? data.has_more === true || data.has_more === 1
            : data.has_next != null
              ? data.has_next === true || data.has_next === 1
              : hasTotal
                ? this.records.length < total
                : list.length >= pageSize
        this.finished = !hasMore

        if (!this.finished) {
          this.page += 1
        }
      } catch (err) {
        if (session !== this.fetchSession) return
        console.error('[getSmashRecord]', err)
        this.error = true
      } finally {
        if (session === this.fetchSession) {
          this.listLoading = false
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
$dialog-w: 375px;
$dialog-h: 432px;
$header-h: 56px;
$title-size: 17px;
$table-margin-top: 30px;
$table-head-h: 33px;
$row-h: 50px;
$header-size: 12px;
$cell-size: 12px;

.smash-record-dialog {
  position: relative;
  z-index: 10002;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: $dialog-w;
  height: $dialog-h;
  padding: 0 0 60px;
  background-image: var(--tips-dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--tips-dialog-mask-color);
  }

  &__header {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    height: $header-h;
    box-sizing: border-box;
    position: relative;
    top: 7px;
  }

  &__title {
    margin: 0;
    font-family: var(--tips-dialog-title-font-family);
    font-size: $title-size;
    font-weight: 500;
    color: var(--tips-dialog-title-color);
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }

  &__table {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    margin-top: $table-margin-top;
    box-sizing: border-box;
  }

  &__table-head,
  &__row {
    display: flex;
    align-items: center;
    box-sizing: border-box;
  }

  &__table-head {
    flex: none;
    height: $table-head-h;
    padding: 0 12px;
    background-image: var(--tips-dialog-table-header-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    font-family: var(--tips-dialog-font-family);
    font-size: $header-size;
    font-weight: 500;
    color: var(--tips-dialog-header-color);
    line-height: 1.2;
  }

  &__list {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior-y: none;
    touch-action: pan-y;
  }

  &__row {
    // height: $row-h;
    padding: 16px 12px;
    border-bottom: 1px solid var(--tips-dialog-row-border-color);
    font-family: var(--tips-dialog-font-family);
    font-size: $cell-size;
    font-weight: 400;
    color: var(--tips-dialog-text-color);
    line-height: 1.2;
  }

  &__col {
    flex: 1;
    min-width: 0;
    text-align: center;
    overflow: hidden;
    // text-overflow: ellipsis;
    // white-space: nowrap;
  }

  &__empty {
    padding: 32px 12px;
    font-family: var(--tips-dialog-font-family);
    font-size: $cell-size;
    color: rgba(255, 255, 255, 0.6);
    text-align: center;
  }
}

.smash-record-dialog-fade-enter-active,
.smash-record-dialog-fade-leave-active {
  transition: opacity 0.2s ease;
}

.smash-record-dialog-fade-enter,
.smash-record-dialog-fade-leave-to {
  opacity: 0;
}
</style>
