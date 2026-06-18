<!--
  奖励横条跑马灯（换皮自 football_grand_carnival/GiftBanner）
  单项展示复用 RewardItem；variant=smash 用于砸蛋奖池横条
  skin key：bannerListBg / bannerListBorderColor / rewardItemSmBg / rewardTagBg
-->
<template>
  <div class="banner-list" :class="[
    `banner-list--${variant}`,
    { 'banner-list--floating': layout === 'floating' },
    { 'banner-list--golden': isGoldenEgg },
  ]">
    <div ref="viewport" class="banner-list__viewport" :class="{ 'banner-list__viewport--static': !isScrolling }">
      <div ref="track" class="banner-list__track" :class="{
        'banner-list__track--marquee': isScrolling,
        'banner-list__track--paused': isScrolling && scrollPaused,
      }" :style="trackStyle">
        <div ref="firstSegment" class="banner-list__segment">
          <RewardItem v-for="item in renderList" :key="item._bannerKey" class="banner-list__item" :reward="item"
            size="sm" @preview="handlePreview" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import RewardItem from '@/components/reward/RewardItem.vue'
import { SMASH_EGG_TYPE } from '@/static/data.js'

export default {
  name: 'BannerList',

  components: {
    RewardItem,
  },

  props: {
    /** 标准 rewardItem 结构数组 */
    list: {
      type: Array,
      default: () => [],
    },
    /** 滚动线速度（像素/秒） */
    speedPxPerSec: {
      type: Number,
      default: 36,
    },
    /** 预览弹层打开时暂停跑马灯 */
    scrollPaused: {
      type: Boolean,
      default: false,
    },
    /** smash：砸蛋奖池横条换皮 */
    variant: {
      type: String,
      default: 'default',
      validator: (v) => ['default', 'smash'].includes(v),
    },
    /** floating：浮在选中蛋上方，缩窄宽度 */
    layout: {
      type: String,
      default: 'default',
      validator: (v) => ['default', 'floating'].includes(v),
    },
    /** 砸蛋类型：1 金蛋 / 2 彩蛋；背景图默认彩蛋朝向，金蛋时沿 Y 轴翻转 */
    eggType: {
      type: Number,
      default: SMASH_EGG_TYPE.COLOR,
    },
  },

  data() {
    return {
      isScrolling: false,
      segmentWidthPx: 0,
      resizeObserver: null,
      measureRaf: null,
      resizeDebounceTimer: null,
      lastMeasureSignature: '',
    }
  },

  computed: {
    /** 金蛋态：背景图相对彩蛋默认朝向做 Y 轴翻转 */
    isGoldenEgg() {
      return this.variant === 'smash' && this.eggType === SMASH_EGG_TYPE.GOLDEN
    },

    /** 跑马灯单段列表：滚动时在段内复制一份，保证衔接处 item 间距与段内一致 */
    renderList() {
      const list = this.list || []
      // reward_id 在奖池内可能重复，key 须带 index 保证唯一
      const base = list.map((item, index) => ({
        ...item,
        _bannerKey: `seg0-${index}`,
      }))
      if (!this.isScrolling) return base
      return [
        ...base,
        ...list.map((item, index) => ({
          ...item,
          _bannerKey: `seg1-${index}`,
        })),
      ]
    },

    trackStyle() {
      if (!this.isScrolling || this.segmentWidthPx <= 0) return {}
      const sec = Math.max(this.segmentWidthPx / this.speedPxPerSec, 1)
      return {
        '--marquee-duration': `${sec}s`,
      }
    },
  },

  watch: {
    list: {
      handler() {
        this.lastMeasureSignature = ''
        this.scheduleMeasure()
      },
      deep: true,
    },
  },

  mounted() {
    this.$nextTick(() => {
      this.bindResizeObserver()
      this.scheduleMeasure()
    })
  },

  beforeDestroy() {
    this.teardownResizeObserver()
    if (this.measureRaf != null) {
      cancelAnimationFrame(this.measureRaf)
      this.measureRaf = null
    }
    if (this.resizeDebounceTimer != null) {
      clearTimeout(this.resizeDebounceTimer)
      this.resizeDebounceTimer = null
    }
  },

  methods: {
    scheduleMeasure() {
      if (this.measureRaf != null) {
        cancelAnimationFrame(this.measureRaf)
      }
      this.measureRaf = requestAnimationFrame(() => {
        this.measureRaf = null
        this.measureLayout()
      })
    },

    measureLayout() {
      const viewport = this.$refs.viewport
      const firstSegment = this.$refs.firstSegment
      if (!viewport || !firstSegment || !this.list.length) {
        this.lastMeasureSignature = ''
        this.isScrolling = false
        this.segmentWidthPx = 0
        return
      }

      const viewW = viewport.getBoundingClientRect().width
      const segW = firstSegment.getBoundingClientRect().width
      // 滚动时段内复制了一份，单圈宽度为段宽的一半
      const loopW = this.isScrolling ? segW / 2 : segW
      const shouldScroll = loopW > viewW + 0.5
      const signature = `${shouldScroll ? 1 : 0}|${Math.round(viewW)}|${Math.round(loopW)}`
      if (signature === this.lastMeasureSignature) {
        return
      }
      this.lastMeasureSignature = signature

      if (!shouldScroll) {
        this.isScrolling = false
        this.segmentWidthPx = 0
        return
      }

      this.isScrolling = true
      this.segmentWidthPx = loopW

      this.$nextTick(() => {
        if (!this.isScrolling) return
        const segEl = this.$refs.firstSegment
        const vp = this.$refs.viewport
        if (segEl && vp) {
          const w = segEl.getBoundingClientRect().width
          const vw = vp.getBoundingClientRect().width
          // 段内已复制一份，动画 -50% 对应单圈宽度
          this.segmentWidthPx = w / 2
          this.lastMeasureSignature = `1|${Math.round(vw)}|${Math.round(w / 2)}`
        }
      })
    },

    onViewportResizeDebounced() {
      if (this.resizeDebounceTimer != null) {
        clearTimeout(this.resizeDebounceTimer)
      }
      this.resizeDebounceTimer = setTimeout(() => {
        this.resizeDebounceTimer = null
        this.lastMeasureSignature = ''
        this.scheduleMeasure()
      }, 120)
    },

    bindResizeObserver() {
      const viewport = this.$refs.viewport
      if (!viewport || typeof ResizeObserver === 'undefined') {
        window.addEventListener('resize', this.onViewportResizeDebounced, false)
        return
      }
      this.resizeObserver = new ResizeObserver(() => {
        this.onViewportResizeDebounced()
      })
      this.resizeObserver.observe(viewport)
    },

    teardownResizeObserver() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect()
        this.resizeObserver = null
      }
      window.removeEventListener('resize', this.onViewportResizeDebounced, false)
    },

    handlePreview(item) {
      this.$emit('preview', item)
    },
  },
}
</script>

<style lang="scss" scoped>
$banner-list-w: 368px;
$banner-list-h: 138px;
$smash-banner-w: 375px;
$smash-banner-h: 75px;
$smash-banner-pad-x: 6px;
$segment-gap: 30px;

.banner-list {
  width: $banner-list-w;
  height: $banner-list-h;
  box-sizing: border-box;
  flex-shrink: 0;
  background-image: var(--banner-list-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  padding: 0 3px;
  overflow: hidden;

  &--smash {
    position: relative;
    width: $smash-banner-w;
    height: $smash-banner-h;
    max-width: 100%;
    padding: 0 $smash-banner-pad-x;
    box-sizing: border-box;
    border-radius: 2px;
    background-image: none;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-image: var(--banner-list-bg);
      background-size: 100% 100%;
      background-repeat: no-repeat;
      background-position: center;
      pointer-events: none;
      z-index: 0;
    }

    &.banner-list--golden::before {
      transform: scaleX(-1);
    }

    .banner-list__viewport {
      position: relative;
      z-index: 1;
    }

    &.banner-list--floating {
      width: 100%;
      top: 0px;
    }

    .banner-list__segment {
      padding: 0 4px;
      align-items: center;
    }
  }
}

.banner-list__viewport {
  width: 100%;
  height: 100%;
  overflow: hidden;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding-bottom: 4px;
}

.banner-list__viewport--static {
  justify-content: center;
}

.banner-list__track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: flex-start;
}

.banner-list__track--marquee {
  animation: banner-list-marquee var(--marquee-duration, 12s) linear infinite;
}

.banner-list__track--paused {
  animation-play-state: paused;
}

@keyframes banner-list-marquee {
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    transform: translate3d(-50%, 0, 0);
  }
}

.banner-list__segment {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  flex-shrink: 0;
  align-items: flex-start;
  column-gap: $segment-gap;
  padding: 0 8px;
  box-sizing: border-box;
}

.banner-list__item {
  flex-shrink: 0;
}
</style>
