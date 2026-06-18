<!--
  砸蛋操作栏：主按钮（呼吸动效）+ 锤图标 + 当前蛋剩余锤数
-->
<template>
  <div class="smash-action-bar">
    <button type="button" class="smash-action-bar__btn" :class="{
      'smash-action-bar__btn--active': canSmash,
      'smash-action-bar__btn--disabled': !canSmash,
    }" :disabled="!canSmash" @click="$emit('smash')">
      <span class="smash-action-bar__btn-text">{{ $t('smashEgg') }}</span>
    </button>

    <div class="smash-action-bar__hammer">
      <div class="smash-action-bar__hammer-wrap">
        <i class="smash-action-bar__hammer-bg" aria-hidden="true" />
        <i class="smash-action-bar__hammer-icon" aria-hidden="true" />
      </div>
      <span class="smash-action-bar__hammer-count">{{ hammerCount }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SmashActionBar',

  props: {
    hammerCount: {
      type: Number,
      default: 0,
    },
  },

  computed: {
    canSmash() {
      return this.hammerCount > 0
    },
  },
}
</script>

<style lang="scss" scoped>
$bar-pad-x: 16px;
$main-btn-w: 194px;
$main-btn-h: 77px;
$btn-text-size: 16px;
$hammer-bg-size: 66px;
$hammer-bg-border: 2px;
$hammer-icon-w: 66px;
$hammer-icon-h: 70px;
$hammer-count-bg-w: 67px;
$hammer-count-bg-h: 23px;
$hammer-count-size: 13px;
$hammer-gap: 8px;

.smash-action-bar {
  position: relative;
  bottom: -44px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: $hammer-gap;
  padding: 0 $bar-pad-x 12px;
  box-sizing: border-box;
}

.smash-action-bar__btn {
  width: $main-btn-w;
  height: $main-btn-h;
  padding: 0;
  border: none;
  cursor: pointer;
  background-color: transparent;
  background-image: var(--smash-main-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;

  &--active {
    animation: smash-btn-breathe 1.6s ease-in-out infinite;
  }

  &--disabled {
    background-image: var(--smash-main-btn-disabled);
    animation: none;
  }
}

.smash-action-bar__btn-text {
  font-family: var(--smash-btn-text-font-family);
  font-size: $btn-text-size;
  font-weight: 500;
  color: var(--smash-btn-text-color);
  line-height: 1;
}

.smash-action-bar__hammer {
  position: absolute;
  right: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.smash-action-bar__hammer-wrap {
  position: relative;
  width: $hammer-bg-size;
  height: $hammer-bg-size;
  flex-shrink: 0;
}

.smash-action-bar__hammer-bg {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  box-sizing: border-box;
  border: $hammer-bg-border solid var(--smash-hammer-bg-border-color);
  background: linear-gradient(180deg,
      var(--smash-hammer-bg-color-start) 0%,
      var(--smash-hammer-bg-color-end) 100%);
}

.smash-action-bar__hammer-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: $hammer-icon-w;
  height: $hammer-icon-h;
  background-image: var(--smash-hammer-icon);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  pointer-events: none;
}

.smash-action-bar__hammer-count {
  position: relative;
  z-index: 10;
  margin-top: -20px;
  min-width: $hammer-count-bg-w;
  height: $hammer-count-bg-h;
  padding: 0 6px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: var(--smash-hammer-count-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: var(--smash-hammer-count-font-family);
  font-size: $hammer-count-size;
  font-weight: blod;
  color: var(--smash-hammer-count-color);
  line-height: 1;
}

@keyframes smash-btn-breathe {

  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.05);
  }
}
</style>
