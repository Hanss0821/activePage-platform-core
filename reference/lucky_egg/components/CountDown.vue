<!--
  倒计时组件
  基于 vant van-countdown 封装，统一样式，数字格背景通过 CSS 变量注入
  skin.js 需要的 key：countdownNumBg（数字格背景图）
-->
<template>
  <div class="countdown">
    <van-count-down :time="ms" format="HH:mm:ss" @finish="$emit('finish')">
      <template #default="{ hours, minutes, seconds }">
        <div class="countdown__group">
          <!-- 时 -->
          <span class="countdown__cell">{{ pad(hours) }}</span>
          <span class="countdown__sep">:</span>
          <!-- 分 -->
          <span class="countdown__cell">{{ pad(minutes) }}</span>
          <span class="countdown__sep">:</span>
          <!-- 秒 -->
          <span class="countdown__cell">{{ pad(seconds) }}</span>
        </div>
      </template>
    </van-count-down>
  </div>
</template>

<script>
export default {
  name: 'CountDown',

  props: {
    /** 剩余毫秒数，由父组件的 countDownTime computed 提供 */
    ms: {
      type: Number,
      default: 0,
    },
  },

  emits: ['finish'],

  methods: {
    /** 补零，确保始终显示两位数 */
    pad(n) {
      return String(n).padStart(2, '0')
    },
  },
}
</script>

<style lang="scss" scoped>
.countdown {
  display: inline-flex;
  align-items: center;

  &__group {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  // 单个数字格，背景图通过 CSS 变量注入
  &__cell {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 36px;
    background-image: var(--countdown-num-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    font-family: 'D-DIN-PRO-Bold', sans-serif;
    font-size: 18px;
    color: #fff;
  }

  // 冒号分隔符
  &__sep {
    font-family: 'D-DIN-PRO-Bold', sans-serif;
    font-size: 18px;
    color: #fff;
    line-height: 1;
    padding: 0 1px;
  }
}
</style>
