<!--
  双蛋展台：选中变大换图 + 轻弹动效
-->
<template>
  <div class="smash-egg-stage">
    <button type="button" class="smash-egg-stage__item"
      :class="{ 'smash-egg-stage__item--active': selectedEggType === EGG_GOLDEN }" @click="handleSelect(EGG_GOLDEN)">
      <div class="smash-egg-stage__egg-slot smash-egg-stage__egg-slot--golden">
        <i class="smash-egg-stage__egg smash-egg-stage__egg--golden"
          :class="{ 'smash-egg-stage__egg--active': selectedEggType === EGG_GOLDEN }" aria-hidden="true" />
      </div>
      <span class="smash-egg-stage__count">
        {{ $t('goldenEggCount', [goldenHammer]) }}
      </span>
    </button>

    <button type="button" class="smash-egg-stage__item"
      :class="{ 'smash-egg-stage__item--active': selectedEggType === EGG_RAINBOW }" @click="handleSelect(EGG_RAINBOW)">
      <div class="smash-egg-stage__egg-slot smash-egg-stage__egg-slot--rainbow">
        <i class="smash-egg-stage__egg smash-egg-stage__egg--rainbow"
          :class="{ 'smash-egg-stage__egg--active': selectedEggType === EGG_RAINBOW }" aria-hidden="true" />
      </div>
      <span class="smash-egg-stage__count">
        {{ $t('rainbowEggCount', [rainbowHammer]) }}
      </span>
    </button>
  </div>
</template>

<script>
const EGG_GOLDEN = 1
const EGG_RAINBOW = 2

export default {
  name: 'SmashEggStage',

  props: {
    selectedEggType: {
      type: Number,
      default: EGG_GOLDEN,
    },
    goldenHammer: {
      type: Number,
      default: 0,
    },
    rainbowHammer: {
      type: Number,
      default: 0,
    },
  },

  data() {
    return {
      EGG_GOLDEN,
      EGG_RAINBOW,
    }
  },

  methods: {
    handleSelect(eggType) {
      if (eggType === this.selectedEggType) return
      this.$emit('select', eggType)
    },
  },
}
</script>

<style lang="scss" scoped>
$stage-pad-x: 12px;
$egg-size: 148px;
$egg-active-size: 198px;
$egg-slot-w: $egg-active-size;
$egg-slot-h: $egg-active-size;
$count-label-h: 38px;
$count-label-size: 13px;
$egg-slot-offset: 7px;

.smash-egg-stage {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 0;
  min-height: $egg-slot-h;
  padding: 0 $stage-pad-x;
  box-sizing: border-box;
}

.smash-egg-stage__item {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.smash-egg-stage__egg-slot {
  width: $egg-slot-w;
  height: $egg-slot-h;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  flex-shrink: 0;
  position: relative;

  &--golden {
    left: $egg-slot-offset;
  }

  &--rainbow {
    right: $egg-slot-offset;
  }
}

.smash-egg-stage__egg {
  display: block;
  flex-shrink: 0;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  transform-origin: bottom center;
  transition: width 0.35s ease, height 0.35s ease;

  &--golden {
    width: $egg-size;
    height: $egg-size;
    background-image: var(--smash-golden-egg);

    &.smash-egg-stage__egg--active {
      width: $egg-active-size;
      height: $egg-active-size;
      background-image: var(--smash-golden-egg-selected);
      animation: smash-egg-pop 0.45s ease;
    }
  }

  &--rainbow {
    width: $egg-size;
    height: $egg-size;
    background-image: var(--smash-rainbow-egg);

    &.smash-egg-stage__egg--active {
      width: $egg-active-size;
      height: $egg-active-size;
      background-image: var(--smash-rainbow-egg-selected);
      animation: smash-egg-pop 0.45s ease;
    }
  }
}

.smash-egg-stage__count {
  position: relative;
  z-index: 10;
  margin-top: -38px;
  min-width: 120px;
  max-width: 187px;
  height: $count-label-h;
  padding: 0 8px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: var(--smash-egg-count-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: var(--smash-egg-count-font-family);
  font-size: $count-label-size;
  font-weight: 500;
  color: var(--smash-egg-count-color);
  white-space: nowrap;
}

@keyframes smash-egg-pop {
  0% {
    transform: scale(0.92);
  }

  55% {
    transform: scale(1.03);
  }

  100% {
    transform: scale(1);
  }
}
</style>
