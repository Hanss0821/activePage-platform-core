<!--
  砸蛋主玩法：奖池横条 + 双蛋展台 + 操作栏 + 砸蛋记录入口
-->
<template>
  <section class="smash-egg-section">
    <button v-if="showRecordBtn" type="button" class="smash-egg-section__record-btn" @click="$emit('open-record')">
      {{ $t('smashRecordBtn') }}
    </button>

    <div class="smash-egg-section__stage-wrap">
      <!-- 固定高度锚层：位置始终不变，切换时隐藏 Banner，蛋动画结束后再淡入 -->
      <div class="smash-egg-section__banner-layer">
        <transition name="smash-banner-fade">
          <BannerList v-if="bannerVisible && rewardList.length" :key="selectedEggType" class="smash-egg-section__banner"
            variant="smash" layout="floating" :egg-type="selectedEggType" :list="rewardList"
            :scroll-paused="scrollPaused" @preview="$emit('preview', $event)" />
        </transition>
      </div>

      <SmashEggStage class="smash-egg-section__stage" :selected-egg-type="selectedEggType" :golden-hammer="goldenHammer"
        :rainbow-hammer="rainbowHammer" @select="handleSelectEgg" />
    </div>

    <SmashActionBar class="smash-egg-section__action" :hammer-count="currentHammerCount" @smash="handleSmash" />
  </section>
</template>

<script>
import BannerList from './BannerList.vue'
import SmashEggStage from './SmashEggStage.vue'
import SmashActionBar from './SmashActionBar.vue'
import { getEggRewardList, doSmash } from '@/api/api.js'
import { SMASH_EGG_TYPE, SMASH_LOTTERY_TYPE } from '@/static/data.js'

const EGG_GOLDEN = SMASH_EGG_TYPE.GOLDEN
const EGG_RAINBOW = SMASH_EGG_TYPE.COLOR
const EGG_REWARD_PAGE_SIZE = 20
/** 与 SmashEggStage smash-egg-pop 动画时长一致 */
const EGG_SWITCH_ANIM_MS = 450

export default {
  name: 'SmashEggSection',

  components: {
    BannerList,
    SmashEggStage,
    SmashActionBar,
  },

  props: {
    goldenHammer: {
      type: Number,
      default: 0,
    },
    rainbowHammer: {
      type: Number,
      default: 0,
    },
    scrollPaused: {
      type: Boolean,
      default: false,
    },
    showRecordBtn: {
      type: Boolean,
      default: true,
    },
    /** activity_info.golden_egg_prize_config */
    goldenEggPrizes: {
      type: Array,
      default: () => [],
    },
    /** activity_info.color_egg_prize_config */
    colorEggPrizes: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      selectedEggType: EGG_GOLDEN,
      rewardList: [],
      rewardLoadSession: 0,
      eggSwitchSession: 0,
      isSmashing: false,
      bannerVisible: false,
    }
  },

  computed: {
    currentHammerCount() {
      return this.selectedEggType === EGG_RAINBOW
        ? this.rainbowHammer
        : this.goldenHammer
    },

  },

  watch: {
    goldenEggPrizes() {
      if (this.selectedEggType === EGG_GOLDEN) {
        this.loadEggRewards(EGG_GOLDEN)
      }
    },
    colorEggPrizes() {
      if (this.selectedEggType === EGG_RAINBOW) {
        this.loadEggRewards(EGG_RAINBOW)
      }
    },
  },

  async mounted() {
    await this.loadEggRewards(this.selectedEggType)
    this.bannerVisible = true
  },

  methods: {
    getPrizeListFromProps(eggType) {
      return eggType === EGG_RAINBOW ? this.colorEggPrizes : this.goldenEggPrizes
    },

    mapRewardItem(item = {}) {
      return {
        reward_id: item.reward_id,
        reward_icon: item.reward_pic || item.reward_icon || item.reward_animate || '',
        reward_type: Number(item.reward_type) || 0,
        reward_value: Number(item.reward_value) || 0,
        reward_num: Number(item.reward_num) || 1,
        reward_valid: Number(item.reward_valid) || 0,
        reward_level: Number(item.reward_level) || 0,
        reward_animate: item.reward_animate || '',
        label: item.label || '',
        reward_name: item.reward_name || item.label || '',
        reward_desc: item.reward_desc || '',
      }
    },

    async loadEggRewards(eggType) {
      const session = ++this.rewardLoadSession
      const propList = this.getPrizeListFromProps(eggType)

      // activity_info 已下发全量奖池时直接使用
      if (propList.length) {
        if (session === this.rewardLoadSession) {
          this.rewardList = propList.map((item) => this.mapRewardItem(item))
        }
        return
      }

      const all = []
      let page = 1
      let hasMore = true

      try {
        while (hasMore) {
          const res = await getEggRewardList(
            {
              egg_type: eggType,
              page,
              page_size: EGG_REWARD_PAGE_SIZE,
            },
            { skipLoading: page > 1 }
          )
          if (session !== this.rewardLoadSession) return
          if (!res || res.code !== 0) break

          const data = res.data || {}
          const rawList =
            data.reward_list ||
            (eggType === EGG_RAINBOW ? data.color_egg_prize_config : data.golden_egg_prize_config) ||
            (eggType === EGG_RAINBOW ? data.rainbow_egg_reward_list : data.golden_egg_reward_list) ||
            data.egg_reward_list ||
            []
          const chunk = rawList.map((item) => this.mapRewardItem(item))
          all.push(...chunk)
          hasMore = data.has_more === true || data.has_more === 1
          page += 1
        }

        if (session === this.rewardLoadSession) {
          this.rewardList = all
        }
      } catch (err) {
        console.error('[loadEggRewards]', err)
        if (session === this.rewardLoadSession) {
          this.rewardList = []
        }
      }
    },

    waitEggSwitchAnim() {
      return new Promise((resolve) => {
        setTimeout(resolve, EGG_SWITCH_ANIM_MS)
      })
    },

    async handleSelectEgg(eggType) {
      if (eggType === this.selectedEggType) return

      const session = ++this.eggSwitchSession

      // 锚层位置不变，仅隐藏 Banner，让蛋动画先播放
      this.bannerVisible = false

      const propList = this.getPrizeListFromProps(eggType)
      if (propList.length) {
        this.rewardList = propList.map((item) => this.mapRewardItem(item))
      }

      this.selectedEggType = eggType
      this.$emit('egg-change', eggType)

      if (!propList.length) {
        await this.loadEggRewards(eggType)
      }

      await this.waitEggSwitchAnim()
      if (session !== this.eggSwitchSession) return

      this.bannerVisible = true
    },

    async handleSmash() {
      if (this.isSmashing || this.currentHammerCount <= 0) return
      this.isSmashing = true
      try {
        const res = await doSmash({
          egg_type: this.selectedEggType,
          lottery_type: SMASH_LOTTERY_TYPE.SINGLE,
        })
        if (res && res.msg && window.showToast) {
          window.showToast(res.msg)
          this.isSmashing = false;
          return;
        }
        if (!res || res.code !== 0) throw new Error('network error')
        this.$emit('smash-success', {
          ...(res.data || {}),
          egg_type: this.selectedEggType,
        })
      } catch (err) {
        console.error('[doSmash]', err);
        window.showToast && window.showToast(this.$t('networkError'))
      } finally {
        this.isSmashing = false
      }
    },

    /** 父级刷新锤次数后可调用 */
    refreshRewards() {
      this.loadEggRewards(this.selectedEggType)
    },
  },
}
</script>

<style lang="scss" scoped>
$section-w: 375px;
$section-h: 414px;
$record-btn-w: 92px;
$record-btn-h: 41px;
$record-btn-top: -10px;
$record-btn-right: 0px;
$record-text-size: 13px;
$stage-pad-x: 12px;
$egg-slot-offset: 7px;
$egg-slot-w: 198px;
$egg-stage-h: 198px;
$smash-banner-h: 75px;
$banner-float-gap: 0px;
$banner-float-bottom: $egg-slot-w + $banner-float-gap;
// BannerList 改浮动后不再占文档流，用 padding 补回原先横条占位（36 + 75）
$banner-flow-reserve-top: 36px;
$stage-wrap-h: $banner-flow-reserve-top + $egg-stage-h;
$action-bar-flow-h: 89px;
$action-bar-margin-top: 4px;
$banner-fade-duration: 0.28s;

.smash-egg-section {
  position: relative;
  width: $section-w;
  max-width: 100%;
  height: $section-h;
  min-height: $section-h;
  margin: 0 auto;
  box-sizing: border-box;
  background-image: var(--smash-section-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  overflow: visible;
  padding-top: 70px;
}

.smash-egg-section__record-btn {
  position: absolute;
  top: $record-btn-top;
  right: $record-btn-right;
  z-index: 10;
  width: $record-btn-w;
  height: $record-btn-h;
  padding: 0;
  padding-left: 20px;
  border: none;
  cursor: pointer;
  background-color: transparent;
  background-image: var(--smash-record-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: var(--smash-record-text-font-family);
  font-size: $record-text-size;
  font-weight: 500;
  color: var(--smash-record-text-color);
  line-height: 1;
}

.smash-egg-section__stage-wrap {
  position: relative;
  height: $stage-wrap-h;
  min-height: $stage-wrap-h;
  padding-top: $banner-flow-reserve-top;
  box-sizing: border-box;
}

// 脱离文档流的固定高度 Banner 锚层（避免 floating 的 top+bottom 拉伸）
.smash-egg-section__banner-layer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: $banner-float-bottom;
  height: $smash-banner-h;
  z-index: 6;
  pointer-events: none;
}

.smash-egg-section__banner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: auto;
  width: 100%;
  height: $smash-banner-h;
  pointer-events: auto;
}

// 淡入淡出：始终在锚层内过渡，不改变锚层位置
.smash-banner-fade-enter-active,
.smash-banner-fade-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: $smash-banner-h;
  transition: opacity $banner-fade-duration ease;
}

.smash-banner-fade-leave-active {
  pointer-events: none;
}

.smash-banner-fade-enter,
.smash-banner-fade-leave-to {
  opacity: 0;
}

.smash-egg-section__stage {
  // margin-top: 36px;
}

.smash-egg-section__action {
  margin-top: $action-bar-margin-top;
  height: $action-bar-flow-h;
  flex-shrink: 0;
}
</style>
