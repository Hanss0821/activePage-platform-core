<!--
  奖励装饰框
  通用的图片装饰框容器，顶部/中段/底部图片通过 CSS 变量注入
  内容通过默认插槽传入，框体高度自动撑开
  skin.js 需要的 key：frameTop、frameMiddle、frameBottom、frameTitleBg（可选）

  用法示例：
    <RewardFrame title="任务奖励">
      <RewardItem v-for="r in rewardList" :key="r.reward_id" :reward="r" />
    </RewardFrame>
-->
<template>
  <div class="reward-frame">
    <!-- 顶部装饰图（含标题条） -->
    <div class="reward-frame__top">
      <span v-if="title" class="reward-frame__title">{{ title }}</span>
      <!-- 标题右侧自定义内容插槽（如：规则按钮） -->
      <slot name="title-right" />
    </div>

    <!-- 内容区（中段可拉伸背景） -->
    <div class="reward-frame__body">
      <slot />
    </div>

    <!-- 底部装饰图 -->
    <div class="reward-frame__bottom" />
  </div>
</template>

<script>
export default {
  name: 'RewardFrame',

  props: {
    /** 框体标题文字，不传则不渲染标题 */
    title: {
      type: String,
      default: '',
    },
  },
}
</script>

<style lang="scss" scoped>
.reward-frame {
  position: relative;
  width: 100%;
  box-sizing: border-box;

  // 顶部装饰图（含标题）
  &__top {
    width: 100%;
    min-height: 48px;
    background-image: var(--frame-top);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: 0 16px;
    box-sizing: border-box;
  }

  &__title {
    font-size: 16px;
    font-weight: bold;
    color: #fff;
    text-align: center;
    position: relative;
    // 标题可通过 --frame-title-bg 叠加一个标签背景（可选）
    background-image: var(--frame-title-bg, none);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    padding: 2px 16px;
  }

  // 内容区（中段平铺背景）
  &__body {
    width: 100%;
    background-image: var(--frame-middle);
    background-repeat: repeat-y;
    background-size: 100% auto;
    padding: 12px 16px;
    box-sizing: border-box;
    // 插槽内容横向居中，换行时自动排列
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: center;
    gap: 8px;
  }

  // 底部装饰图
  &__bottom {
    width: 100%;
    min-height: 24px;
    background-image: var(--frame-bottom);
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }
}
</style>
