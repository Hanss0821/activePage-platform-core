<!--
  头图 + 活动时间 + 倒计时 + 规则入口 + 内嵌主 Tab
  skin key：heroBg / heroDateBarBg / countdownNumBg* / heroRuleBtn / tabBtn / tabBtnActive
-->
<template>
  <header class="hero-banner">
    <div :class="['hero-banner__bg', { 'hero-banner__bg--id': isIdLang }]" aria-hidden="true" />

    <button type="button" class="hero-banner__rule" @click="$emit('rule')">
      <span class="hero-banner__rule-text">{{ $t('eventRules') }}</span>
    </button>

    <div class="hero-banner__foot">
      <div class="hero-banner__date">
        <span class="hero-banner__date-text">{{ date }}</span>
      </div>

      <HeroCountDown class="hero-banner__countdown" :ms="countdownMs" />

      <nav class="hero-banner__tabs">
        <button v-for="tab in resolvedTabs" :key="tab.key" type="button" class="hero-banner__tab"
          :class="{ 'hero-banner__tab--active': tab.key === activeKey }" @click="handleTabClick(tab)">
          <span class="hero-banner__tab-text">{{ tab.label }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<script>
import HeroCountDown from './HeroCountDown.vue'

export default {
  name: 'HeroBanner',

  components: {
    HeroCountDown,
  },

  model: {
    prop: 'activeKey',
    event: 'update:activeKey',
  },

  props: {
    /** 头图活动时间，格式 15/06 00:00 - 21/06 23:59 */
    date: {
      type: String,
      default: '',
    },
    countdownMs: {
      type: Number,
      default: 0,
    },
    activeKey: {
      type: Number,
      default: 1,
    },
    tabs: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    isIdLang() {
      return Number(this.commonData && this.commonData.lang) === 4
    },

    resolvedTabs() {
      return this.tabs.map((tab) => ({
        ...tab,
        label: tab.label || (tab.labelKey ? this.$t(tab.labelKey) : ''),
      }))
    },
  },

  methods: {
    handleTabClick(tab) {
      if (tab.key === this.activeKey) return
      this.$emit('update:activeKey', tab.key)
      this.$emit('change', tab.key, tab)
    },
  },
}
</script>

<style lang="scss" scoped>
$banner-h: 430px;
$hero-tab-overlap: 20px;
$date-bar-w: 375px;
$date-bar-h: 32px;
$date-countdown-gap: 9px;
$date-text-size: 13px;
$tab-active-w: 183px;
$tab-active-h: 108px;
$tab-inactive-w: 188px;
$tab-inactive-h: 98px;
$tab-gap: 0px;
$tab-text-size: 18px;
$rule-btn-w: 73px;
$rule-btn-h: 37px;
$rule-btn-bottom: 142px;
$rule-text-size: 14px;

.hero-banner {
  position: relative;
  z-index: 10;
  width: 100%;
  height: $banner-h;
  box-sizing: border-box;

  &__bg {
    position: absolute;
    inset: 0;
    background-image: var(--hero-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    pointer-events: none;

    &--id {
      background-image: var(--hero-bg-id, var(--hero-bg));
    }
  }

  &__foot {
    position: absolute;
    left: 0;
    right: 0;
    bottom: $hero-tab-overlap;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__date {
    display: flex;
    align-items: center;
    justify-content: center;
    width: $date-bar-w;
    height: $date-bar-h;
    background-image: var(--hero-date-bar-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  &__date-text {
    font-family: var(--hero-date-font-family);
    font-size: $date-text-size;
    font-weight: 500;
    color: var(--hero-date-color);
    line-height: 1;
    white-space: nowrap;
  }

  &__countdown {
    margin-top: $date-countdown-gap;
  }

  &__rule {
    position: absolute;
    right: 0;
    bottom: $rule-btn-bottom;
    z-index: 2;
    box-sizing: border-box;
    width: $rule-btn-w;
    height: $rule-btn-h;
    padding: 0;
    padding-left: 20px;
    border: none;
    cursor: pointer;
    background-color: transparent;
    background-image: var(--hero-rule-btn);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__rule-text {
    font-family: var(--hero-rule-btn-font-family);
    font-size: $rule-text-size;
    font-weight: 500;
    color: var(--hero-rule-btn-text-color);
    line-height: 1;
    white-space: nowrap;
  }

  &__tabs {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: $tab-gap;
    width: 100%;
    margin-top: 8px;
  }

  &__tab {
    flex: none;
    box-sizing: border-box;
    width: $tab-inactive-w;
    height: $tab-inactive-h;
    padding: 0;
    padding-top: 6px;
    border: none;
    cursor: pointer;
    background-color: transparent;
    background-image: var(--tab-btn);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;

    &--active {
      width: $tab-active-w;
      height: $tab-active-h;
      padding-top: 16px;
      box-sizing: border-box;
      background-image: var(--tab-btn-active);
    }
  }

  &__tab-text {
    font-family: var(--tab-text-font-family);
    font-size: $tab-text-size;
    font-weight: 500;
    color: var(--tab-text-color);
    opacity: 0.8;
    line-height: 1;
    white-space: nowrap;
  }

  &__tab--active &__tab-text {
    color: var(--tab-text-color-active);
    opacity: 1;
    font-weight: bold;
  }
}
</style>
