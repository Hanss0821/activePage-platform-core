<!--
  榜单奖励预览弹窗
  三档位左右切换；奖励区支持 1 / 2 / 3(上1下2) / 4(2+2) / 5(2+3) 布局
-->
<template>
  <transition name="rank-reward-fade">
    <div v-if="visible" class="rank-reward-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="rank-reward-dialog">
        <header class="rank-reward-dialog__header">
          <div class="rank-reward-dialog__title-wrap">
            <h3 class="rank-reward-dialog__title">{{ $t('rankRewardDialogTitle') }}</h3>
          </div>
        </header>

        <div class="rank-reward-dialog__tier-strip">
          <span class="rank-reward-dialog__tier-text">{{ activeTierLabel }}</span>
        </div>

        <div class="rank-reward-dialog__body">
          <button type="button" class="rank-reward-dialog__arrow rank-reward-dialog__arrow--prev"
            :class="{ 'rank-reward-dialog__arrow--disabled': !canGoPrev }" :disabled="!canGoPrev" @click="goPrev" />

          <div v-if="hasRewards" class="rank-reward-dialog__rewards"
            :class="`rank-reward-dialog__rewards--${rewardLayoutMode}`">
            <template v-if="rewardLayoutMode === 'grid-5'">
              <div class="rank-reward-dialog__rewards-row">
                <RewardItem v-for="(reward, index) in topRowRewards"
                  :key="`${activeTierKey}-top-${reward.reward_id || index}`" :reward="reward" size="rank"
                  @preview="handleRewardPreview" />
              </div>
              <div class="rank-reward-dialog__rewards-row">
                <RewardItem v-for="(reward, index) in bottomRowRewards"
                  :key="`${activeTierKey}-bottom-${reward.reward_id || index}`" :reward="reward" size="rank"
                  @preview="handleRewardPreview" />
              </div>
            </template>

            <template v-else-if="rewardLayoutMode === 'grid-4'">
              <div class="rank-reward-dialog__rewards-row">
                <RewardItem v-for="(reward, index) in topRowRewards"
                  :key="`${activeTierKey}-top-${reward.reward_id || index}`" :reward="reward" size="rank"
                  @preview="handleRewardPreview" />
              </div>
              <div class="rank-reward-dialog__rewards-row">
                <RewardItem v-for="(reward, index) in bottomRowRewards"
                  :key="`${activeTierKey}-bottom-${reward.reward_id || index}`" :reward="reward" size="rank"
                  @preview="handleRewardPreview" />
              </div>
            </template>

            <template v-else-if="rewardLayoutMode === 'stack'">
              <RewardItem :key="`${activeTierKey}-main-${displayRewards[0].reward_id || 0}`" :reward="displayRewards[0]"
                size="rank" @preview="handleRewardPreview" />
              <div class="rank-reward-dialog__rewards-row">
                <RewardItem v-for="(reward, index) in displayRewards.slice(1, 3)"
                  :key="`${activeTierKey}-sub-${reward.reward_id || index}`" :reward="reward" size="rank"
                  @preview="handleRewardPreview" />
              </div>
            </template>

            <div v-else class="rank-reward-dialog__rewards-row">
              <RewardItem v-for="(reward, index) in displayRewards"
                :key="`${activeTierKey}-row-${reward.reward_id || index}`" :reward="reward" size="rank"
                @preview="handleRewardPreview" />
            </div>
          </div>

          <button type="button" class="rank-reward-dialog__arrow rank-reward-dialog__arrow--next"
            :class="{ 'rank-reward-dialog__arrow--disabled': !canGoNext }" :disabled="!canGoNext" @click="goNext" />
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import RewardItem from '@/components/reward/RewardItem.vue'

export default {
  name: 'RankRewardDialog',

  components: {
    RewardItem,
  },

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
    list: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      activeIndex: 0,
      originParent: null,
      originNextSibling: null,
    }
  },

  computed: {
    skinVars() {
      return (this.root && this.root.skinVars) || {}
    },

    displayTiers() {
      return [...(this.list || [])].sort(
        (a, b) => Number(a.start_rank ?? a.end_rank) - Number(b.start_rank ?? b.end_rank),
      )
    },

    activeTierData() {
      return this.displayTiers[this.activeIndex] || null
    },

    activeTierKey() {
      const tier = this.activeTierData
      if (!tier) return ''
      const start = tier.start_rank ?? tier.rank
      const end = tier.end_rank
      if (start != null && end != null) return `${start}-${end}`
      if (tier.rank != null) return String(tier.rank)
      return `tier-${this.activeIndex}`
    },

    activeTierLabel() {
      return this.formatRankLabel(this.activeTierData)
    },

    activeRewards() {
      return (this.activeTierData && this.activeTierData.reward_list) || []
    },

    displayRewards() {
      return this.activeRewards
    },

    hasRewards() {
      return this.displayRewards.length > 0
    },

    canGoPrev() {
      return this.activeIndex > 0
    },

    canGoNext() {
      return this.activeIndex < this.displayTiers.length - 1
    },

    rewardLayoutMode() {
      const count = this.displayRewards.length
      if (count >= 5) return 'grid-5'
      if (count === 4) return 'grid-4'
      if (count === 3) return 'stack'
      if (count === 2) return 'row'
      return 'single'
    },

    topRowRewards() {
      const count = this.displayRewards.length
      if (count >= 5) return this.displayRewards.slice(0, 2)
      if (count === 4) return this.displayRewards.slice(0, 2)
      return []
    },

    bottomRowRewards() {
      const count = this.displayRewards.length
      if (count >= 5) return this.displayRewards.slice(2, 5)
      if (count === 4) return this.displayRewards.slice(2, 4)
      return []
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.activeIndex = 0
        this.$nextTick(() => this.appendToBody())
      }
    },

    list() {
      this.activeIndex = 0
    },
  },

  mounted() {
    if (this.visible) {
      this.$nextTick(() => this.appendToBody())
    }
  },

  beforeDestroy() {
    this.restoreContainer()
  },

  methods: {
    /** 档位标题：TOP1 / TOP2-3 等 */
    formatRankLabel(tier = {}) {
      const start = Number(tier.start_rank ?? tier.rank)
      const end = Number(tier.end_rank ?? tier.start_rank ?? tier.rank)
      if (!start) return ''
      return start === end ? `TOP${start}` : `TOP${start}-${end}`
    },

    goPrev() {
      if (!this.canGoPrev) return
      this.activeIndex -= 1
    },

    goNext() {
      if (!this.canGoNext) return
      this.activeIndex += 1
    },

    handleRewardPreview(previewItem) {
      if (!previewItem) return
      if (this.root && typeof this.root.handlePreview === 'function') {
        this.root.handlePreview(previewItem)
      }
    },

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
  },
}
</script>

<style lang="scss" scoped>
$dialog-w: 375px;
$dialog-h: 432px;
$title-bg-w: 189px;
$title-bg-h: 31px;
$title-size: 17px;
$tier-strip-w: 189px;
$tier-strip-h: 31px;
$tier-text-size: 18px;
$arrow-w: 36px;
$arrow-h: 28px;
$arrow-inset-x: 16px;
$arrow-shift-up: 10px;
$rewards-area-w: $dialog-w - ($arrow-inset-x + $arrow-w) * 2;
$rewards-row-gap-double: 18px;
$rewards-row-gap-triple: 12px;

.rank-reward-dialog {
  position: relative;
  z-index: 10002;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: $dialog-w;
  min-height: $dialog-h;
  padding: 0 0 50px 0;
  background-image: var(--rank-reward-dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--rank-reward-dialog-mask-color);
  }

  &__header {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 22px;
  }

  &__title-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: $title-bg-w;
    min-height: $title-bg-h;
  }

  &__title {
    margin: 0;
    font-family: var(--rank-reward-dialog-title-font-family, 'PingFang SC', sans-serif);
    font-size: $title-size;
    font-weight: 500;
    color: var(--rank-reward-dialog-title-color);
    line-height: 1;
    text-align: center;
  }

  &__tier-strip {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: $tier-strip-w;
    height: $tier-strip-h;
    margin: 24px auto 0;
    box-sizing: border-box;
    background-image: var(--rank-reward-sub-title-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  &__tier-text {
    font-family: 'D-DIN-PRO-Bold', sans-serif;
    font-size: $tier-text-size;
    color: var(--rank-reward-tier-text-color, #fff);
    line-height: 1;
    text-align: center;
  }

  &__body {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    // padding: 12px 0 0;
    box-sizing: border-box;
  }

  &__arrow {
    position: absolute;
    top: 50%;
    z-index: 2;
    width: $arrow-w;
    height: $arrow-h;
    padding: 0;
    border: none;
    cursor: pointer;
    background-color: transparent;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    transform: translateY(calc(-50% - #{$arrow-shift-up}));

    // 左箭头图=禁用；右箭头图=激活；左右通过 scaleX(-1) 复用
    &--prev {
      left: $arrow-inset-x;
      background-image: var(--rank-reward-arrow-btn-active);
      transform: translateY(calc(-50% - #{$arrow-shift-up})) scaleX(-1);

      &.rank-reward-dialog__arrow--disabled {
        background-image: var(--rank-reward-arrow-btn);
        transform: translateY(calc(-50% - #{$arrow-shift-up}));
      }
    }

    &--next {
      right: $arrow-inset-x;
      background-image: var(--rank-reward-arrow-btn-active);
      transform: translateY(calc(-50% - #{$arrow-shift-up}));

      &.rank-reward-dialog__arrow--disabled {
        background-image: var(--rank-reward-arrow-btn);
        transform: translateY(calc(-50% - #{$arrow-shift-up})) scaleX(-1);
      }
    }

    &--disabled {
      cursor: default;
      pointer-events: none;
    }
  }

  &__rewards {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
    width: $rewards-area-w;
    box-sizing: border-box;
  }

  &__rewards-row {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-shrink: 0;
    gap: 0;
    width: 100%;
  }

  &__rewards--single,
  &__rewards--row {
    .rank-reward-dialog__rewards-row {
      gap: $rewards-row-gap-double;
    }
  }

  &__rewards--stack {
    padding-top: 4px;

    > :deep(.reward-item--rank:first-child) {
      position: relative;
      top: -6px;
    }

    .rank-reward-dialog__rewards-row {
      gap: $rewards-row-gap-double;
      margin-top: 16px;
    }
  }

  &__rewards--grid-4 {
    .rank-reward-dialog__rewards-row {
      gap: $rewards-row-gap-double;

      &+.rank-reward-dialog__rewards-row {
        margin-top: 16px;
      }
    }
  }

  &__rewards--grid-5 {
    .rank-reward-dialog__rewards-row {
      gap: $rewards-row-gap-double;

      &+.rank-reward-dialog__rewards-row {
        gap: $rewards-row-gap-triple;
        margin-top: 16px;
      }
    }
  }

  &__rewards {
    :deep(.reward-item--rank) {
      flex-shrink: 0;
    }
  }
}

.rank-reward-fade-enter-active,
.rank-reward-fade-leave-active {
  transition: opacity 0.2s ease;
}

.rank-reward-fade-enter,
.rank-reward-fade-leave-to {
  opacity: 0;
}
</style>
