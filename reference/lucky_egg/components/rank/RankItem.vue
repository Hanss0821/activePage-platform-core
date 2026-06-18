<!--
  榜单条目
  list —— 4 名起列表行
  self —— 吸底「我的」行
-->
<template>
  <div class="rank-item" :class="`rank-item--${variant}`">
    <div class="rank-item__rank">
      <span class="rank-item__rank-text">{{ displayRank }}</span>
    </div>

    <div class="rank-item__avatar" @click="handleAvatarClick">
      <img :src="avatarSrc" alt="" @error="onAvatarError" />
    </div>

    <div class="rank-item__info">
      <span class="rank-item__name">{{ item.name }}</span>
      <img v-if="vipBadgeUrl" :src="vipBadgeUrl" class="rank-item__vip" alt="" />
    </div>

    <div class="rank-item__score">
      <i class="rank-item__coin-icon" aria-hidden="true" />
      <span class="rank-item__coin-text">{{ formatCoin(item.score) }}</span>
    </div>
  </div>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'
import { formatRankDisplay } from '../../../comm/utils/rankDisplay.js'
import { VIP_LEVEL_MAP, AVATAR_PLACEHOLDER } from '../../static/data.js'

export default {
  name: 'RankItem',

  props: {
    item: {
      type: Object,
      required: true,
    },
    variant: {
      type: String,
      default: 'list',
      validator: (v) => ['list', 'self'].includes(v),
    },
  },

  data() {
    return {
      avatarError: false,
    }
  },

  computed: {
    displayRank() {
      return formatRankDisplay(this.item.rank)
    },

    avatarSrc() {
      return this.avatarError ? AVATAR_PLACEHOLDER : (this.item.head || AVATAR_PLACEHOLDER)
    },

    vipBadgeUrl() {
      return VIP_LEVEL_MAP[String(this.item.vip_level)] || ''
    },
  },

  methods: {
    formatCoin,

    onAvatarError() {
      this.avatarError = true
    },

    handleAvatarClick() {
      const { tat_id: tatId, uid } = this.item
      if (tatId) {
        this.$utils && this.$utils.jumpToTat(tatId)
      } else if (uid) {
        this.$utils && this.$utils.jumpToSelfInfo(uid)
      }
      this.$emit('click', this.item)
    },
  },
}
</script>

<style lang="scss" scoped>
$item-height: 96px;
$self-height: 110px;
$avatar-size: 52px;
$rank-width: 32px;
$rank-size: 18px;
$name-size: 16px;
$score-size: 18px;
$coin-size: 17px;

.rank-item {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  padding: 0 40px;
  color: var(--rank-list-name-color, #fff);

  &--list {
    height: $item-height;
    background-image: var(--rank-item-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    // margin-bottom: 6px;
  }

  &--self {
    width: 100%;
    height: $self-height;
    padding: 0 20px;
    background-image: var(--rank-self-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  &__rank {
    flex: 0 0 $rank-width;
    text-align: left;
  }

  &__rank-text {
    display: block;
    font-family: 'D-DIN-PRO-SemiBold', sans-serif;
    font-size: $rank-size;
    font-weight: 600;
    color: inherit;
    text-align: left;
  }

  &__avatar {
    flex: 0 0 $avatar-size;
    width: $avatar-size;
    height: $avatar-size;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--rank-avatar-border-color, #fffc81);
    margin: 0 8px;
    cursor: pointer;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    margin-right: 8px;
    overflow: hidden;
  }

  &__name {
    display: block;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    font-family: var(--rank-list-name-font-family, 'PingFang SC', sans-serif);
    font-size: $name-size;
    font-weight: 500;
    color: var(--rank-list-name-color, #fff);
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__vip {
    flex-shrink: 0;
    width: 49px;
    height: 16px;
    object-fit: contain;
  }

  &__score {
    flex: 0 0 auto;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 4px;
    min-width: 80px;
  }

  &__coin-icon {
    display: block;
    width: $coin-size;
    height: $coin-size;
    flex-shrink: 0;
    background-image: var(--rank-coin-icon);
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  &__coin-text {
    font-family: var(--rank-list-score-font-family, 'D-DIN-PRO-Bold', sans-serif);
    font-size: $score-size;
    color: #FFEE27;
    font-weight: bold;
    line-height: 1;
  }
}
</style>
