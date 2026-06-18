<!--
  累计消耗进度：提示文案 + 进度条 + 节点刻度 + 蛋图标
  进度轨道/节点用 CSS 色；5M+ 节点金蛋+彩蛋两张拼接
-->
<template>
  <div class="consumption-progress">
    <p v-if="gapTipText" class="consumption-progress__tip">{{ gapTipText }}</p>

    <div class="consumption-progress__body">
      <div class="consumption-progress__track-side">
        <div class="consumption-progress__labels">
          <span v-for="(item, index) in displayMilestones" :key="`label-${item.threshold}`"
            class="consumption-progress__label" :style="{ left: `${nodePositions[index]}%` }">
            {{ item.label }}
          </span>
        </div>

        <div class="consumption-progress__track-wrap">
          <div class="consumption-progress__track">
            <div class="consumption-progress__fill" :style="{ width: fillWidth }" />
          </div>

          <div v-for="(item, index) in displayMilestones" :key="item.threshold" class="consumption-progress__node"
            :class="{ 'consumption-progress__node--done': item.isReached }"
            :style="{ left: `${nodePositions[index]}%` }" />
        </div>

        <div class="consumption-progress__eggs">
          <div v-for="(item, index) in displayMilestones" :key="`egg-${item.threshold}`"
            class="consumption-progress__egg-group" :style="{ left: `${nodePositions[index]}%` }">
            <i v-if="item.showGoldenEgg" class="consumption-progress__egg consumption-progress__egg--golden"
              aria-hidden="true" />
            <i v-if="item.showRainbowEgg" class="consumption-progress__egg consumption-progress__egg--rainbow"
              aria-hidden="true" />
          </div>
        </div>
      </div>

      <button type="button" class="consumption-progress__tips-btn" @click="$emit('open-tips')" />
    </div>
  </div>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'

/** 里程碑阈值（兜底用，接口有数据时优先用接口值） */
const DEFAULT_THRESHOLDS = []

/** 节点/奖励蛋水平位置（%），与设计稿一致 */
const NODE_POSITIONS = [5, 25, 50, 75, 100]

/** 进度轨道右端超出末节点的延伸量（px），与 SCSS $track-tail 一致 */
const TRACK_TAIL_PX = 16
/** 轨道内容区宽度（px），与 SCSS $track-inner-w 一致 */
const TRACK_INNER_W = 338

function getNodePositions(count) {
  if (count <= 0) return []
  if (count === 1) return [NODE_POSITIONS[NODE_POSITIONS.length - 1]]
  return NODE_POSITIONS.slice(0, count)
}

/**
 * 把数值格式化为进度条里程碑标签
 * 1000000 → "1M"，25000000 → "25M"，500000 → "500K"
 */
function formatThresholdLabel(val) {
  const n = Number(val) || 0
  if (n >= 1000000) return `${Math.round(n / 1000000)}M`
  if (n >= 1000) return `${Math.round(n / 1000)}K`
  return String(n)
}

export default {
  name: 'ConsumptionProgressSection',

  props: {
    totalConsume: {
      type: Number,
      default: 0,
    },
    milestoneList: {
      type: Array,
      default: () => [],
    },
    gapToNext: {
      type: Number,
      default: 0,
    },
  },

  computed: {
    displayMilestones() {
      const consume = Math.max(0, Number(this.totalConsume) || 0)
      const list = this.milestoneList.length
        ? this.milestoneList
        : DEFAULT_THRESHOLDS.map((threshold, index) => ({
          threshold,
          status: 0,
          golden_hammer: 0,
          rainbow_hammer: 0,
        }))

      return list.map((item, index) => {
        const threshold = Number(item.threshold) || DEFAULT_THRESHOLDS[index] || 0
        return {
          threshold,
          // 节点高亮仅看累计消耗是否达档，不依赖接口 status
          isReached: threshold > 0 && consume >= threshold,
          // 标签取实际档位数值动态格式化
          label: formatThresholdLabel(threshold),
          // 金蛋：有 golden_hammer 字段时按数据，否则兜底始终显示
          showGoldenEgg: item.golden_hammer !== undefined ? Number(item.golden_hammer) > 0 : true,
          // 彩蛋：有 rainbow_hammer 字段时按数据，否则按旧逻辑（index > 0）
          showRainbowEgg: item.rainbow_hammer !== undefined ? Number(item.rainbow_hammer) > 0 : index > 0,
        }
      })
    },

    nodePositions() {
      return getNodePositions(this.displayMilestones.length)
    },

    progressPercent() {
      return this.calcProgressPercent(this.totalConsume, this.displayMilestones)
    },

    /** 填充宽度：节点坐标系不变，轨道右端延伸后按比例换算 */
    fillWidth() {
      const p = this.progressPercent
      if (p >= 100) return '100%'
      const tailPercent = (TRACK_TAIL_PX / TRACK_INNER_W) * 100
      return `${p * (100 / (100 + tailPercent))}%`
    },

    gapTipText() {
      const gap = Number(this.gapToNext)
      if (gap > 0) {
        return this.$t('progressGapTip', [formatCoin(gap)])
      }
      const consume = Math.max(0, Number(this.totalConsume) || 0)
      const next = this.displayMilestones.find((item) => consume < item.threshold)
      if (next) {
        const remain = Math.max(0, next.threshold - consume)
        if (remain > 0) {
          return this.$t('progressGapTip', [formatCoin(remain)])
        }
      }
      return ''
    },
  },

  methods: {
    /**
     * 节点位置见 NODE_POSITIONS，填充按阈值在相邻节点间线性插值。
     * 未达第一档时：0 → 第一节点位置；达最后一档时 100%。
     */
    calcProgressPercent(consume, milestones) {
      const amount = Math.max(0, Number(consume) || 0)
      const list = milestones || []
      if (!list.length) return 0

      const count = list.length
      const positions = getNodePositions(count)
      const maxThreshold = list[count - 1].threshold
      if (amount >= maxThreshold) return 100
      if (amount <= 0) return 0

      // 未达第一档：轨道起点 0% 向第一节点位置填充
      if (amount < list[0].threshold) {
        const ratio = amount / (list[0].threshold || 1)
        return positions[0] * ratio
      }

      // 在相邻节点之间线性插值
      for (let i = 0; i < count - 1; i += 1) {
        const t0 = list[i].threshold
        const t1 = list[i + 1].threshold
        if (amount >= t0 && amount < t1) {
          const pos0 = positions[i]
          const pos1 = positions[i + 1]
          const ratio = (amount - t0) / ((t1 - t0) || 1)
          return pos0 + (pos1 - pos0) * ratio
        }
      }
      return 100
    },
  },
}
</script>

<style lang="scss" scoped>
$tip-size: 13px;
$tip-margin-top: 10px;
$track-inner-w: 338px;
// 轨道右端超出末节点，100% 填充时视觉上更清晰
$track-tail: 16px;
$track-h: 8px;
$fill-h: 7px;
$node-size: 12px;
$node-active-size: 15px;
$label-size: 10px;
$egg-w: 30px;
$egg-h: 36px;
$egg-gap: 2px;
// 首节点不在 0%，两侧预留蛋图标半宽避免裁切
$track-edge-pad-left: $egg-w * 0.5;
$track-edge-pad-right: (
  $egg-w * 2 + $egg-gap) * 0.5;
$track-side-w: $track-inner-w + $track-edge-pad-left + $track-edge-pad-right;
$tips-btn-size: 16px;
$tips-btn-right: 4px;
$track-side-pad-right: 40px;
$label-track-gap: 4px;
$label-area-h: 14px;
$tips-btn-top: $label-area-h + $label-track-gap + ($node-active-size - $tips-btn-size) * 0.5;

.consumption-progress {
  width: 100%;
  box-sizing: border-box;
  padding-top: $tip-margin-top;
}

.consumption-progress__tip {
  margin: 0 0 8px;
  text-align: center;
  font-family: var(--progress-tip-font-family
  );
font-size: $tip-size;
font-weight: 500;
color: var(--progress-tip-color);
line-height: 1.3;
}

.consumption-progress__body {
  position: relative;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
  overflow: visible;
}

.consumption-progress__track-side {
  width: 100%;
  max-width: $track-side-w;
  margin: 0 auto;
  padding-left: $track-edge-pad-left;
  padding-right: $track-side-pad-right;
  box-sizing: border-box;
  overflow: visible;
}

.consumption-progress__track-wrap {
  position: relative;
  height: $node-active-size;
}

.consumption-progress__track {
  position: absolute;
  left: 0;
  width: calc(100% + #{$track-tail});
  top: 50%;
  transform: translateY(-50%);
  height: $track-h;
  border-radius: $track-h;
  box-sizing: border-box;
  border: 1px solid var(--progress-track-border-color);
  background-color: var(--progress-track-color);
  overflow: hidden;
}

.consumption-progress__fill {
  height: $fill-h;
  margin-top: ($track-h - $fill-h) * 0.5;
  border-radius: $fill-h;
  background-color: var(--progress-fill-color);
  transition: width 0.2s ease;
}

.consumption-progress__node {
  position: absolute;
  top: 50%;
  width: $node-size;
  height: $node-size;
  margin-left: -$node-size * 0.5;
  transform: translateY(-50%);
  border-radius: 50%;
  background-color: var(--milestone-node-color);
  box-sizing: border-box;
  z-index: 1;

  &--done {
    width: $node-active-size;
    height: $node-active-size;
    margin-left: -$node-active-size * 0.5;
    background-color: var(--milestone-node-active-color);
    border: 1px solid var(--milestone-node-active-border-color);
  }
}

.consumption-progress__labels,
.consumption-progress__track-wrap,
.consumption-progress__eggs {
  overflow: visible;
}

.consumption-progress__labels {
  position: relative;
  height: $label-area-h;
  margin-bottom: $label-track-gap;
}

.consumption-progress__label {
  position: absolute;
  transform: translateX(-50%);
  font-family: var(--progress-tip-font-family);
  font-size: $label-size;
  font-weight: 500;
  color: var(--milestone-label-color);
  line-height: 1;
  white-space: nowrap;
}

.consumption-progress__eggs {
  position: relative;
  height: $egg-h;
  margin-top: 4px;
}

.consumption-progress__egg-group {
  position: absolute;
  bottom: 0;
  transform: translateX(-50%);
  display: flex;
  align-items: flex-end;
  gap: $egg-gap;
}

.consumption-progress__egg {
  display: block;
  width: $egg-w;
  height: $egg-h;
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &--golden {
    background-image: var(--milestone-golden-egg);
  }

  &--rainbow {
    background-image: var(--milestone-rainbow-egg);
  }
}

.consumption-progress__tips-btn {
  position: absolute;
  right: $tips-btn-right;
  top: $tips-btn-top;
  z-index: 2;
  width: $tips-btn-size;
  height: $tips-btn-size;
  padding: 0;
  border: none;
  cursor: pointer;
  background-color: transparent;
  background-image: var(--progress-tips-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
}
</style>
