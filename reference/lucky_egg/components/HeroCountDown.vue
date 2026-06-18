<!--
  D / H / M / S 倒计时（本活动专用）
  单位文字已烘焙进底图，数字与冒号用 StrokeText 描边
  skin key：countdownNumBgDay/Hour/Minute/Second、countdownNumColor、countdownNumStrokeColor
-->
<template>
  <div class="hero-countdown">
    <van-count-down :time="ms" @finish="$emit('finish')">
      <template #default="timeData">
        <div class="hero-countdown__row">
          <template v-for="(unit, index) in units">
            <div :key="unit.key" :class="['hero-countdown__unit', `hero-countdown__unit--${unit.bgKey}`]">
              <StrokeText class="hero-countdown__cell" :text="pad(timeData[unit.field])" :font-size="numTextSize"
                :font-family="numFontFamily" :font-weight="600" :fill-colors="numFillColors"
                :stroke-colors="numStrokeColors" :stroke-width="2" />
            </div>
            <StrokeText v-if="index < units.length - 1" :key="`${unit.key}-sep`" class="hero-countdown__sep" text=":"
              :font-size="sepTextSize" :font-family="numFontFamily" :font-weight="600" :fill-colors="sepFillColors"
              :stroke-colors="sepStrokeColors" :stroke-width="1" />
          </template>
        </div>
      </template>
    </van-count-down>
  </div>
</template>

<script>
import StrokeText from '@/components/StrokeText.vue'
import { source } from '@/assets/static.js'

const NUM_TEXT_SIZE = 19
const SEP_TEXT_SIZE = 13

export default {
  name: 'HeroCountDown',

  components: {
    StrokeText,
  },

  props: {
    ms: {
      type: Number,
      default: 0,
    },
  },

  data() {
    return {
      numTextSize: NUM_TEXT_SIZE,
      sepTextSize: SEP_TEXT_SIZE,
      units: [
        { key: 'd', field: 'days', bgKey: 'day' },
        { key: 'h', field: 'hours', bgKey: 'hour' },
        { key: 'm', field: 'minutes', bgKey: 'minute' },
        { key: 's', field: 'seconds', bgKey: 'second' },
      ],
    }
  },

  computed: {
    numFontFamily() {
      const family = source.countdownNumFontFamily || 'D-DIN-PRO-SemiBold'
      return `'${family}', sans-serif`
    },
    numFillColors() {
      return [source.countdownNumColor || '#FFFFFF']
    },
    numStrokeColors() {
      return [source.countdownNumStrokeColor || '#8C551B']
    },
    sepFillColors() {
      return [source.countdownSepColor || '#FFFFFF']
    },
    sepStrokeColors() {
      return [source.countdownSepStrokeColor || '#8C551B']
    },
  },

  methods: {
    pad(n) {
      return String(n || 0).padStart(2, '0')
    },
  },
}
</script>

<style lang="scss" scoped>
$unit-day-w: 38px;
$unit-hour-w: 36px;
$unit-minute-w: 36px;
$unit-second-w: 38px;
$unit-h: 45px;
$num-pad-top: 8px;
$sep-margin-x: 8px;

.hero-countdown {
  display: flex;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;

  &__row {
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 219px;
  }

  &__unit {
    flex: none;
    height: $unit-h;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    box-sizing: border-box;
    padding-top: $num-pad-top;
    display: flex;
    align-items: flex-start;
    justify-content: center;

    &--day {
      width: $unit-day-w;
      background-image: var(--countdown-num-bg-day);
      padding-right: 3px;
    }

    &--hour {
      width: $unit-hour-w;
      background-image: var(--countdown-num-bg-hour);
    }

    &--minute {
      width: $unit-minute-w;
      background-image: var(--countdown-num-bg-minute);
    }

    &--second {
      width: $unit-second-w;
      background-image: var(--countdown-num-bg-second);
      padding-left: 3px;
    }
  }

  &__cell {
    flex: none;
  }

  &__sep {
    flex: none;
    margin: 0 $sep-margin-x;
    position: relative;
    top: -2px;
  }
}
</style>
