<!--
  榜单奖励入口按钮（相对榜单区右上，本期仅 UI，点击预留事件）
-->
<template>
  <button type="button" class="rank-reward-entry" @click="$emit('open-reward')">
    <span class="rank-reward-entry__text">{{ $t('rankRewardTitle') }}</span>
  </button>
</template>

<script>
export default {
  name: 'RankRewardEntry',
}
</script>

<style lang="scss" scoped>
$btn-w: 96px;
$btn-h: 41px;
$text-size: 13px;

.rank-reward-entry {
  position: absolute;
  top: 60px;
  right: 0;
  z-index: 3;
  width: $btn-w;
  height: $btn-h;
  padding: 0;
  padding-left: 20px;
  border: none;
  background-color: transparent;
  background-image: var(--rank-reward-entry-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  cursor: pointer;

  &__text {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-family: var(--rank-reward-entry-font-family, 'PingFang SC', sans-serif);
    font-size: $text-size;
    font-weight: 500;
    color: var(--rank-reward-entry-text-color);
    line-height: 1;
  }
}
</style>
