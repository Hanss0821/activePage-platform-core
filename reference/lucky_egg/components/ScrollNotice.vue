<!--
  滚动弹幕（跑马灯）
  水平循环滚动展示多条文字通知，常用于排行榜顶部的抽奖/送礼播报
  skin.js 需要的 key：scrollNoticeBg（容器背景图，可选）
-->
<template>
  <div class="scroll-notice" v-if="list.length">
    <div class="scroll-notice__track">
      <!-- 复制一份 items 实现无缝循环 -->
      <div class="scroll-notice__inner" :style="trackStyle" ref="inner">
        <span
          v-for="(item, i) in doubledList"
          :key="i"
          class="scroll-notice__item"
        >
          <!-- 默认插槽：允许调用方自定义每条文字的渲染 -->
          <slot :item="item" :index="i % list.length">
            {{ item.text }}
          </slot>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ScrollNotice',

  props: {
    /**
     * 弹幕数据列表
     * 最简用法：[{ text: '...' }]
     * 通过默认插槽可自定义渲染内容
     */
    list: {
      type: Array,
      default: () => [],
    },
    /** 滚动速度（px/s），值越大滚动越快 */
    speed: {
      type: Number,
      default: 60,
    },
  },

  data() {
    return {
      trackWidth: 0,  // 内容实际宽度（px），用于计算动画时长
    }
  },

  computed: {
    // 将列表翻倍，实现视觉上的无缝循环
    doubledList() {
      return [...this.list, ...this.list]
    },
    // 根据内容宽度和速度动态计算动画时长
    duration() {
      if (!this.trackWidth || !this.speed) return 10
      return this.trackWidth / 2 / this.speed
    },
    trackStyle() {
      return {
        animation: `scroll-notice-move ${this.duration}s linear infinite`,
      }
    },
  },

  mounted() {
    this.$nextTick(this.measureWidth)
  },

  watch: {
    list() {
      this.$nextTick(this.measureWidth)
    },
  },

  methods: {
    measureWidth() {
      const el = this.$refs.inner
      if (el) this.trackWidth = el.scrollWidth
    },
  },
}
</script>

<style lang="scss" scoped>
.scroll-notice {
  width: 100%;
  overflow: hidden;
  background-image: var(--scroll-notice-bg);
  background-size: 100% 100%;

  &__track {
    overflow: hidden;
    white-space: nowrap;
  }

  &__inner {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }

  &__item {
    display: inline-block;
    padding: 0 24px;
    font-size: 13px;
    color: #fff;
    line-height: 32px;
  }
}

// 水平滚动关键帧（滚动距离为内容总宽度的一半，对应翻倍的列表）
@keyframes scroll-notice-move {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
</style>
