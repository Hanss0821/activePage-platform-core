<!--
  TOP1-3 奖台（幸运砸蛋定制）
  左2 / 中1 / 右3；复合框 + 昵称底图 + 分数
  skin key：rankTop1/2/3Frame、rankTop1/2/3NameBg、rankCoinIcon
-->
<template>
  <div class="top-rank">
    <div v-for="item in podiumItems" :key="item.podiumPos" class="top-rank__seat"
      :class="`top-rank__seat--${item.podiumPos}`">
      <div class="top-rank__frame" :class="`top-rank__frame--${item.podiumPos}`" />

      <div class="top-rank__avatar" :class="`top-rank__avatar--${item.podiumPos}`" @click="handleAvatarClick(item)">
        <img :src="getAvatarSrc(item)" alt="" @error="(e) => onAvatarError(e, item)" />
      </div>

      <div class="top-rank__name-wrap" :class="`top-rank__name-wrap--${item.podiumPos}`">
        <span class="top-rank__name">{{ item.name || '' }}</span>
      </div>

      <img v-if="getVipUrl(item)" :src="getVipUrl(item)" class="top-rank__vip"
        :class="`top-rank__vip--${item.podiumPos}`" alt="" />

      <div class="top-rank__score" :class="`top-rank__score--${item.podiumPos}`">
        <i class="top-rank__coin-icon" aria-hidden="true" />
        <span class="top-rank__coin-text">{{ formatCoin(item.score || 0) }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'
import { VIP_LEVEL_MAP, getTopRankAvatarPlaceholder } from '../../static/data.js'

const PODIUM_ORDER = [
  { rank: 2, podiumPos: 'second' },
  { rank: 1, podiumPos: 'first' },
  { rank: 3, podiumPos: 'third' },
]

export default {
  name: 'TopRank',

  props: {
    items: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    podiumItems() {
      const dataMap = Object.fromEntries(this.items.map((item) => [item.rank, item]))
      return PODIUM_ORDER.map(({ rank, podiumPos }) => ({
        podiumPos,
        rank,
        ...(dataMap[rank] || { rank, name: '', head: '', score: 0, vip_level: 0 }),
      }))
    },
  },

  methods: {
    formatCoin,

    getAvatarSrc(item) {
      return item.head || getTopRankAvatarPlaceholder(item.rank)
    },

    onAvatarError(e, item) {
      e.target.src = getTopRankAvatarPlaceholder(item.rank)
    },

    getVipUrl(item) {
      return VIP_LEVEL_MAP[String(item.vip_level)] || ''
    },

    handleAvatarClick(item) {
      if (!item.name) return
      const { tat_id: tatId, uid } = item
      if (tatId) {
        this.$utils && this.$utils.jumpToTat(tatId)
      } else if (uid) {
        this.$utils && this.$utils.jumpToSelfInfo(uid)
      }
      this.$emit('click', item)
    },
  },
}
</script>

<style lang="scss" scoped>
$canvas-w: 375px;
$canvas-h: 480px;

$seat-first-w: 375px;
$seat-first-h: 339px;
$seat-second-w: 183px;
$seat-second-h: 212px;
$seat-third-w: 182px;
$seat-third-h: 209px;

$avatar-first: 113px;
$avatar-other: 88px;

$name-first-w: 188px;
$name-first-h: 31px;
$name-second-w: 149px;
$name-second-h: 29px;
$name-third-w: 150px;
$name-third-h: 29px;

$name-size: 16px;
$score-size: 18px;
$coin-size: 17px;

.top-rank {
  position: relative;
  top: 70px;
  width: $canvas-w;
  height: $canvas-h;
  margin: 0 auto;
}

.top-rank__seat {
  position: absolute;
}

.top-rank__seat--first {
  top: 0;
  left: 0;
  z-index: 1;
  width: $seat-first-w;
  height: $seat-first-h;
}

.top-rank__seat--second {
  left: 0;
  bottom: -32px;
  z-index: 2;
  width: $seat-second-w;
  height: $seat-second-h;
}

.top-rank__seat--third {
  right: 0;
  bottom: -32px;
  z-index: 2;
  width: $seat-third-w;
  height: $seat-third-h;
}

.top-rank__frame {
  position: absolute;
  inset: 0;
  z-index: 2;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  pointer-events: none;

  &--first {
    background-image: var(--rank-top1-frame);
  }

  &--second {
    background-image: var(--rank-top2-frame);
  }

  &--third {
    background-image: var(--rank-top3-frame);
  }
}

.top-rank__avatar {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &--first {
    top: 110px;
    width: $avatar-first;
    height: $avatar-first;
  }

  &--second {
    top: 28px;
    width: $avatar-other;
    height: $avatar-other;
  }

  &--third {
    top: 28px;
    width: $avatar-other;
    height: $avatar-other;
  }
}

.top-rank__name-wrap {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  box-sizing: border-box;
  padding: 0 8px;

  &--first {
    top: 200px;
    width: $name-first-w;
    height: $name-first-h;
    background-image: var(--rank-top1-name-bg);
  }

  &--second {
    top: 92px;
    width: $name-second-w;
    height: $name-second-h;
    background-image: var(--rank-top2-name-bg);
  }

  &--third {
    top: 92px;
    width: $name-third-w;
    height: $name-third-h;
    background-image: var(--rank-top3-name-bg);
  }
}

.top-rank__name {
  max-width: 100%;
  font-family: var(--rank-top-name-font-family, 'PingFang SC', sans-serif);
  font-size: $name-size;
  font-weight: 500;
  color: var(--rank-top-name-color);
  line-height: 1.2;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.top-rank__vip {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  width: 49px;
  height: 16px;
  object-fit: contain;

  &--first {
    top: 275px;
  }

  &--second {
    top: 155px;
  }

  &--third {
    top: 152px;
  }
}

.top-rank__score {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 4px;

  &--first {
    top: 294px;
  }

  &--second {
    top: 171px;
  }

  &--third {
    top: 168px;
  }
}

.top-rank__coin-icon {
  display: block;
  width: $coin-size;
  height: $coin-size;
  flex-shrink: 0;
  background-image: var(--rank-coin-icon);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.top-rank__coin-text {
  font-family: var(--rank-top-score-font-family, 'D-DIN-PRO-Bold', sans-serif);
  font-size: $score-size;
  font-weight: bold;
  color: #FFFFFF;
  line-height: 1;
}
</style>
