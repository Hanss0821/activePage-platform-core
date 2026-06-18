<!--
  主 Tab 导航
  2~4 个横排按钮，切换页面主内容区
  skin.js 需要的 key：tabBtnBg（普通态）、tabBtnBgActive（激活态）
-->
<template>
  <div class="main-tab">
    <button
      v-for="tab in resolvedTabs"
      :key="tab.key"
      class="main-tab__btn"
      :class="{ 'main-tab__btn--active': tab.key === activeKey }"
      @click="handleClick(tab)"
    >
      <!-- 激活态：描边渐变文字；普通态：普通白色文字 -->
      <StrokeText
        v-if="tab.key === activeKey"
        :text="tab.label"
        :font-size="activeFontSize"
        :fill-colors="activeFillColors"
        :stroke-colors="activeStrokeColors"
      />
      <span v-else class="main-tab__label">{{ tab.label }}</span>
    </button>
  </div>
</template>

<script>
import StrokeText from './StrokeText.vue'

export default {
  name: 'MainTab',

  components: { StrokeText },

  model: {
    prop: 'activeKey',
    event: 'update:activeKey',
  },

  props: {
    /**
     * Tab 配置列表
     * 每项：{ key: Number, label?: String, labelKey?: String }
     * label 直接用文字；labelKey 从 i18n 取文案（二选一）
     */
    tabs: {
      type: Array,
      default: () => [],
    },
    /** 当前激活的 tab key，支持 .sync */
    activeKey: {
      type: Number,
      default: 0,
    },
    // ── 激活态文字颜色，不同活动可通过 props 覆盖 ──
    activeFontSize: { type: Number, default: 18 },
    activeFillColors: { type: Array, default: () => ['#FFFFFF', '#FFEB9A'] },
    activeStrokeColors: { type: Array, default: () => ['#873F00', '#D76413'] },
  },

  computed: {
    resolvedTabs() {
      return this.tabs.map(tab => ({
        ...tab,
        label: tab.label || (tab.labelKey ? this.$t(tab.labelKey) : ''),
      }))
    },
  },

  methods: {
    handleClick(tab) {
      if (tab.key === this.activeKey) return
      this.$emit('update:activeKey', tab.key)
      this.$emit('change', tab.key, tab)
    },
  },
}
</script>

<style lang="scss" scoped>
.main-tab {
  display: flex;
  width: 100%;

  &__btn {
    flex: 1;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: none;
    padding: 0;
    background-image: var(--tab-btn-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-color: transparent;
    transition: opacity 0.15s;

    &--active {
      background-image: var(--tab-btn-bg-active);
    }
  }

  // 普通态文字
  &__label {
    font-size: 16px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.72);
  }
}
</style>
