<!--
  奖励条目
  md / sm —— 砸蛋奖池 BannerList 等；type=1 展示 reward_value 金币价值，type=7 展示 reward_num
  rank —— 榜单奖励弹窗：框内仅图标+角标；框外 type=1 金币价值，其余展示名称或数量
-->
<template>
  <div class="reward-item" :class="`reward-item--${size}`" @click="handleClick">
    <template v-if="size === 'rank'">
      <div class="reward-item__card">
        <span v-if="rankBadge" class="reward-item__badge">{{ rankBadge }}</span>
        <div class="reward-item__icon-wrap">
          <img v-if="iconSrc" :key="iconSrc" :src="iconSrc" class="reward-item__icon" alt="" />
        </div>
      </div>
      <div class="reward-item__label reward-item__label--rank">
        <div v-if="showRankPrice" class="reward-item__score">
          <i class="reward-item__coin-icon" aria-hidden="true" />
          <span class="reward-item__score-text">{{ rankPriceText }}</span>
        </div>
        <span v-else-if="showRankQuantity" class="reward-item__name reward-item__name--quantity">
          {{ rankQuantityText }}
        </span>
        <span v-else-if="rankDisplayName" class="reward-item__name">{{ rankDisplayName }}</span>
      </div>
    </template>

    <template v-else>
      <div class="reward-item__icon-wrap">
        <span v-if="badge" class="reward-item__badge">{{ badge }}</span>
        <img v-if="iconSrc" :key="iconSrc" :src="iconSrc" class="reward-item__icon" alt="" />
      </div>
      <div class="reward-item__label">
        <div v-if="showGiftPrice" class="reward-item__score">
          <i class="reward-item__coin-icon" aria-hidden="true" />
          <span class="reward-item__amount">{{ giftPriceText }}</span>
        </div>
        <span v-else-if="isCoin" class="reward-item__amount">{{ formatCoin(reward.reward_num) }}</span>
        <span v-else class="reward-item__name">{{ displayName }}</span>
        <span v-if="reward.reward_desc" class="reward-item__desc">{{ reward.reward_desc }}</span>
      </div>
    </template>
  </div>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'
import rankDataMixin from '@resource/components/list/rankingList/mixin.js'

/** 纯金币类（银豆等），展示 reward_num */
const COIN_TYPES = new Set([7])

export default {
  name: 'RewardItem',

  mixins: [rankDataMixin],

  inject: {
    root: { default: null },
  },

  props: {
    reward: {
      type: Object,
      required: true,
    },
    size: {
      type: String,
      default: 'md',
      validator: (v) => ['md', 'sm', 'rank'].includes(v),
    },
  },

  computed: {
    isCoin() {
      return COIN_TYPES.has(Number(this.reward.reward_type))
    },

    /** 背包礼物（type=1）：展示礼物金币价值 reward_value */
    giftPriceText() {
      const value = Number(this.reward.reward_value) || 0
      return value ? formatCoin(value) : ''
    },

    showGiftPrice() {
      return Number(this.reward.reward_type) === 1 && !!this.giftPriceText
    },

    iconSrc() {
      if (Number(this.reward.reward_type) === 6) {
        return this.getNobleIcon(this.reward.reward_level)
      }
      return this.reward.reward_icon || ''
    },

    badge() {
      const type = Number(this.reward.reward_type)
      const lang = this.commonData && this.commonData.lang
      const langMap = this.getLangMap(lang)

      if (type === 7) return ''

      if (this.isQuantityConfig(type)) {
        const num = Number(this.reward.reward_num)
        return num > 1 ? `×${this.formatCoin(num)}` : ''
      }
      if (this.isValidityConfig(type)) {
        const days = Number(this.reward.reward_valid)
        if (days === 9999) return langMap.text3
        if (days === 1) return `1 ${langMap.text1}`
        return `${days} ${langMap.text2}`
      }
      return this.reward.label || ''
    },

    displayName() {
      if (this.reward.reward_name) return this.reward.reward_name
      const type = Number(this.reward.reward_type)
      if (type === 6) {
        const lang = this.commonData && this.commonData.lang
        return this.getNobleLevelText(lang, this.reward.reward_level)
      }
      const typeMap = (this.root && this.root.rewardTypeMap) || {}
      return typeMap[type] || ''
    },

    /** 榜单弹窗角标：与 badge 规则一致，永久不展示 */
    rankBadge() {
      const type = Number(this.reward.reward_type)
      const lang = this.commonData && this.commonData.lang
      const langMap = this.getLangMap(lang)

      if (type === 7) return ''

      if (this.isQuantityConfig(type)) {
        const num = Number(this.reward.reward_num)
        return num > 1 ? `×${this.formatCoin(num)}` : ''
      }
      if (this.isValidityConfig(type)) {
        const days = Number(this.reward.reward_valid)
        if (!days || days === 9999) return ''
        if (days === 1) return `1 ${langMap.text1}`
        return `${days} ${langMap.text2}`
      }
      return ''
    },

    rankDisplayName() {
      if (this.reward.label) return this.reward.label
      if (this.reward.reward_name) return this.reward.reward_name
      return this.displayName || ''
    },

    /** 背包礼物（type=1）：框外展示礼物金币价值 */
    rankPriceText() {
      return this.giftPriceText
    },

    showRankPrice() {
      return this.showGiftPrice
    },

    /** 金币/银豆/数量类：框外仅展示数量，无金币图标 */
    rankQuantityText() {
      const num = Number(this.reward.reward_num) || 0
      return num ? formatCoin(num) : ''
    },

    showRankQuantity() {
      const type = Number(this.reward.reward_type)
      if (!this.rankQuantityText) return false
      if (type === 7 || type === 8) return true
      return this.isQuantityConfig(type) && type !== 1
    },
  },

  methods: {
    formatCoin,

    handleClick() {
      const previewItem = {
        ...this.reward,
        reward_icon: this.iconSrc,
        label: this.size === 'rank' ? this.rankDisplayName : this.displayName,
        reward_animate: this.reward.reward_type === 6
          ? this.getNobleDynamicIcon(this.reward.reward_level)
          : (this.reward.reward_animate || ''),
      }
      this.$emit('preview', previewItem)
    },
  },
}
</script>

<style lang="scss" scoped>
$box-w: 46px;
$box-h: 49px;
$icon-size: 36px;
$badge-w: 28px;
$badge-h: 12px;
$label-gap: -2px;
$label-font-md: 10px;
$label-font-sm: 10px;
$banner-label-size: 10px;
$banner-coin-size: 10px;

$rank-card-w: 107px;
$rank-card-h: 90px;
$rank-icon-size: 57px;
$rank-badge-w: 40px;
$rank-badge-h: 16px;
$rank-name-size: 16px;
$rank-score-size: 16px;

.reward-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  cursor: pointer;

  &--md {
    .reward-item__icon-wrap {
      background-image: var(--reward-item-bg);
    }

    .reward-item__amount,
    .reward-item__name {
      font-size: $label-font-md;
    }
  }

  &--sm {
    .reward-item__icon-wrap {
      background-image: var(--reward-item-sm-bg);
    }

    .reward-item__amount,
    .reward-item__name {
      font-size: $label-font-sm;
    }

    /* BannerList 透传 banner-list__item 到根节点，样式须写在本组件内（Vue2 :deep 不可靠） */
    &.banner-list__item {
      .reward-item__score {
        gap: 2px;
        max-width: 72px;
        top: 0;
      }

      .reward-item__coin-icon {
        width: $banner-coin-size;
        height: $banner-coin-size;
      }

      .reward-item__amount,
      .reward-item__name {
        font-family: var(--reward-label-font-family);
        font-size: $banner-label-size;
        font-weight: 500;
        color: var(--reward-label-color);
        max-width: 56px;
        top: 0;
      }

      .reward-item__score .reward-item__amount {
        max-width: none;
        line-height: 1;
      }
    }
  }

  &--rank {
    flex-shrink: 0;
    width: $rank-card-w;
    min-width: $rank-card-w;
    height: auto;

    .reward-item__card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: $rank-card-w;
      height: $rank-card-h;
      box-sizing: border-box;
      padding: 8px 6px 6px;
      background-image: var(--rank-reward-item-bg, var(--reward-item-sm-bg));
      background-size: 100% 100%;
      background-repeat: no-repeat;
    }

    .reward-item__icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      width: $rank-icon-size;
      height: $rank-icon-size;
      background-image: none;
    }

    .reward-item__icon {
      width: $rank-icon-size;
      height: $rank-icon-size;
      object-fit: contain;
    }

    .reward-item__badge {
      right: 4px;
      top: 4px;
      height: $rank-badge-h;
      padding: 3px 7px;
      font-family: 'D-DIN-PRO-SemiBold', sans-serif;
      font-size: 12px;
      color: var(--rank-reward-badge-text-color, #7e4801);
      line-height: $rank-badge-h;
    }

    .reward-item__label--rank {
      margin-top: 6px;
      width: 100%;
      min-height: $rank-score-size;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .reward-item__name {
      font-family: 'PingFang SC', sans-serif;
      font-size: $rank-name-size;
      font-weight: 400;
      color: var(--rank-reward-reward-name-color, #fff);
      line-height: 1.2;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: $rank-card-w;
      top: 0;

      &--quantity {
        font-family: 'D-DIN-PRO-Bold', sans-serif;
        font-weight: bold;
      }
    }

    .reward-item__score {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      margin-top: 0;
    }

    .reward-item__coin-icon {
      flex-shrink: 0;
      width: 17px;
      height: 17px;
      background-image: var(--rank-reward-coin-icon);
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }

    .reward-item__score-text {
      font-family: 'D-DIN-PRO-Bold', sans-serif;
      font-size: $rank-score-size;
      color: var(--rank-reward-reward-name-color, #fff);
      line-height: 1;
      white-space: nowrap;
    }
  }

  &__icon-wrap {
    position: relative;
    flex-shrink: 0;
    width: $box-w;
    height: $box-h;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon {
    display: block;
    width: $icon-size;
    height: $icon-size;
    object-fit: contain;
  }

  &__badge {
    position: absolute;
    top: 0;
    right: -10px;
    min-width: $badge-w;
    min-height: $badge-h;
    padding: 1px 4px;
    box-sizing: border-box;
    background-image: var(--reward-tag-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    font-size: 10px;
    color: #780102;
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    overflow: hidden;
    z-index: 1;
  }

  &__label {
    margin-top: $label-gap;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: 100%;
  }

  &__score {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    max-width: 88px;
    position: relative;
    top: -5px;
  }

  &__coin-icon {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    background-image: var(--rank-coin-icon);
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  &__amount,
  &__name {
    font-family: 'D-DIN-PRO-Bold', sans-serif;
    font-weight: bold;
    color: #fff;
    max-width: 88px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: center;
    position: relative;
    top: -5px;
  }

  &__desc {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.7);
    max-width: 88px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: center;
  }
}
</style>
