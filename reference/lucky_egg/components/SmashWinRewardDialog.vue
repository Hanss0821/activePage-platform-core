<!--
  砸蛋中奖奖励弹窗
  上方徽章：奖励类型名称；中间图标：reward_pic / reward_animate；下方：× reward_num
  skin key：smashWinDialogBg / smashWinDialogBadgeBg / smashWinDialog*Color
-->
<template>
  <transition name="smash-win-dialog-fade">
    <div v-if="visible" class="smash-win-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="smash-win-dialog">
        <header class="smash-win-dialog__header">
          <h2 class="smash-win-dialog__title">{{ $t('congratsWinning') }}</h2>
        </header>

        <div class="smash-win-dialog__body">
          <div v-if="badgeText" class="smash-win-dialog__badge">
            <span class="smash-win-dialog__badge-text">{{ badgeText }}</span>
          </div>

          <div class="smash-win-dialog__icon-wrap">
            <img v-if="iconSrc" :key="iconSrc" :src="iconSrc" class="smash-win-dialog__icon" alt="" />
          </div>

          <p v-if="summaryText" class="smash-win-dialog__summary">{{ summaryText }}</p>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'
import rankDataMixin from '@resource/components/list/rankingList/mixin.js'
import { MILESTONE_HAMMER_REWARD_ICON } from '@/static/data.js'

export default {
  name: 'SmashWinRewardDialog',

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
    /** /smash 返回的 data（含 egg_type / reward_list） */
    result: {
      type: Object,
      default: () => ({}),
    },
  },

  data() {
    return {
      originParent: null,
      originNextSibling: null,
    }
  },

  computed: {
    skinVars() {
      return (this.root && this.root.skinVars) || {}
    },

    isMilestoneReward() {
      return this.result.mode === 'milestone'
    },

    reward() {
      const list = (this.result && this.result.reward_list) || []
      return list[0] || {}
    },

    /** 上方：砸蛋为奖励类型名称；里程碑为 *总次数 */
    badgeText() {
      if (this.isMilestoneReward) {
        const goldenAdd = Number(this.result.task_golden_egg_add) || 0
        const colorAdd = Number(this.result.task_color_egg_add) || 0
        const total = goldenAdd + colorAdd
        return total > 0 ? `*${total}` : ''
      }
      return this.getRewardTypeName(this.reward)
    },

    iconSrc() {
      if (this.isMilestoneReward) {
        return this.result.reward_icon || MILESTONE_HAMMER_REWARD_ICON
      }
      const type = Number(this.reward.reward_type)
      if (type === 6) {
        return this.getNobleIcon(this.reward.reward_level)
      }
      return this.reward.reward_icon || this.reward.reward_pic || this.reward.reward_animate || ''
    },

    /** 下方：砸蛋为 ×num；里程碑为金蛋/彩蛋对应数量 */
    summaryText() {
      if (this.isMilestoneReward) {
        const parts = []
        const goldenAdd = Number(this.result.task_golden_egg_add) || 0
        const colorAdd = Number(this.result.task_color_egg_add) || 0
        if (goldenAdd > 0) {
          parts.push(this.$t('taskHammerRewardGolden', [goldenAdd]))
        }
        if (colorAdd > 0) {
          parts.push(this.$t('taskHammerRewardColor', [colorAdd]))
        }
        return parts.join(', ')
      }

      const type = Number(this.reward.reward_type)
      const num = Number(this.reward.reward_num) || 0
      const lang = this.commonData && this.commonData.lang
      const langMap = this.getLangMap(lang)

      if (this.isValidityConfig(type)) {
        const days = Number(this.reward.reward_valid)
        if (!days) return ''
        if (days === 9999) return langMap.text3
        return `× ${days}${langMap.text1 ? ` ${langMap.text1}` : 'D'}`
      }

      if (num > 0) {
        return `× ${formatCoin(num)}`
      }
      return ''
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.$nextTick(this.appendToBody)
      }
    },
  },

  mounted() {
    if (this.visible) {
      this.appendToBody()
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

    /** reward_list[].reward_type → activity_info.reward_type_mapping 名称 */
    getRewardTypeName(reward = {}) {
      if (reward.reward_name) return reward.reward_name
      const type = Number(reward.reward_type)
      if (!type) return ''
      if (type === 6) {
        const lang = this.commonData && this.commonData.lang
        return this.getNobleLevelText(lang, reward.reward_level) || ''
      }
      const typeMap = (this.root && this.root.rewardTypeMap) || {}
      return typeMap[type] || typeMap[String(type)] || ''
    },

    handleClose() {
      this.$emit('update:visible', false)
      this.$emit('close')
    },
  },
}
</script>

<style lang="scss" scoped>
$dialog-w: 375px;
$dialog-h: 432px;
$header-h: 56px;
$title-size: 17px;
$badge-w: 189px;
$badge-h: 31px;
$badge-text-size: 18px;
$icon-size: 160px;
$summary-size: 14px;
$body-pad-bottom: 48px;

.smash-win-dialog {
  position: relative;
  z-index: 10002;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: $dialog-w;
  height: $dialog-h;
  padding: 0 0 $body-pad-bottom;
  background-image: var(--smash-win-dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--smash-win-dialog-mask-color);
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
    font-family: var(--smash-win-dialog-title-font-family);
    font-size: $title-size;
    font-weight: 500;
    color: var(--smash-win-dialog-title-color);
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }

  &__body {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 8px 20px 0;
  }

  &__badge {
    position: relative;
    top: -10px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: $badge-w;
    height: $badge-h;
    box-sizing: border-box;
    background-image: var(--smash-win-dialog-badge-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  &__badge-text {
    font-family: var(--smash-win-dialog-badge-font-family);
    font-size: $badge-text-size;
    font-weight: 700;
    color: var(--smash-win-dialog-badge-color);
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }

  &__icon-wrap {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: $icon-size;
    height: $icon-size;
    margin-top: 20px;
  }

  &__icon {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__summary {
    flex: none;
    margin: 20px 0 0;
    max-width: 100%;
    font-family: var(--smash-win-dialog-summary-font-family);
    font-size: $summary-size;
    font-weight: 400;
    color: var(--smash-win-dialog-summary-color);
    line-height: 1.4;
    text-align: center;
    white-space: nowrap;
  }
}

.smash-win-dialog-fade-enter-active,
.smash-win-dialog-fade-leave-active {
  transition: opacity 0.2s ease;
}

.smash-win-dialog-fade-enter,
.smash-win-dialog-fade-leave-to {
  opacity: 0;
}
</style>
