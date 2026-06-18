<!--
  用户信息行：头像 + 昵称 + 已充值 + 去充值
  skin key：userInfoCardBg / rechargeBtn
-->
<template>
  <div class="user-info-bar">
    <div class="user-info-bar__avatar-wrap" @click="handleAvatarClick">
      <img
        :src="avatarSrc"
        class="user-info-bar__avatar"
        alt=""
        @error="onAvatarError"
      />
    </div>

    <div class="user-info-bar__text">
      <p class="user-info-bar__name">{{ name || $t('myNickname') }}</p>
      <p class="user-info-bar__recharge">{{ $t('rechargedAmount', [rechargeText]) }}</p>
    </div>

    <button type="button" class="user-info-bar__btn" @click="handleRecharge">
      <span class="user-info-bar__btn-text">{{ $t('goRecharge') }}</span>
    </button>
  </div>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'

const DEFAULT_AVATAR = 'https://scdn.aoda.live/source/web_resource/web_resource_1763632033006_8c8187c0.png'

export default {
  name: 'UserInfoBar',

  props: {
    name: {
      type: String,
      default: '',
    },
    avatar: {
      type: String,
      default: '',
    },
    rechargeAmount: {
      type: Number,
      default: 0,
    },
    uid: {
      type: String,
      default: '',
    },
  },

  data() {
    return {
      avatarError: false,
    }
  },

  computed: {
    avatarSrc() {
      if (this.avatarError) return DEFAULT_AVATAR
      return this.avatar || DEFAULT_AVATAR
    },
    rechargeText() {
      return formatCoin(this.rechargeAmount || 0)
    },
  },

  methods: {
    onAvatarError() {
      this.avatarError = true
    },

    handleAvatarClick() {
      if (this.uid && this.$utils) {
        this.$utils.jumpToSelfInfo(this.uid)
      }
    },

    handleRecharge() {
      if (this.$utils && this.$utils.topUp) {
        this.$utils.topUp()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
$card-h: 72px;
$card-pad-x: 12px;
$avatar-size: 62px;
$avatar-margin-right: 8px;
$avatar-border-w: 2px;
$name-size: 13px;
$recharge-size: 13px;
$text-gap: 4px;
$btn-w: 117px;
$btn-h: 42px;
$btn-text-size: 13px;

.user-info-bar {
  display: flex;
  align-items: center;
  width: 100%;
  height: $card-h;
  padding: 0 $card-pad-x;
  box-sizing: border-box;
  background-image: var(--user-info-card-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.user-info-bar__avatar-wrap {
  flex-shrink: 0;
  width: $avatar-size;
  height: $avatar-size;
  margin-right: $avatar-margin-right;
  border: $avatar-border-w solid var(--user-avatar-border-color);
  border-radius: 50%;
  overflow: hidden;
  box-sizing: border-box;
  cursor: pointer;
}

.user-info-bar__avatar {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-info-bar__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: $text-gap;
}

.user-info-bar__name {
  margin: 0;
  font-family: var(--user-info-name-font-family);
  font-size: $name-size;
  font-weight: 500;
  color: var(--user-info-name-color);
  line-height: 1.2;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.user-info-bar__recharge {
  margin: 0;
  font-family: var(--user-info-recharge-font-family);
  font-size: $recharge-size;
  font-weight: 500;
  color: var(--user-info-recharge-color);
  line-height: 1.2;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.user-info-bar__btn {
  flex-shrink: 0;
  width: $btn-w;
  height: $btn-h;
  padding: 0;
  border: none;
  cursor: pointer;
  background-color: transparent;
  background-image: var(--recharge-btn);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-info-bar__btn-text {
  font-family: var(--recharge-btn-font-family);
  font-size: $btn-text-size;
  font-weight: 500;
  color: var(--recharge-btn-text-color);
  line-height: 1;
  white-space: nowrap;
}
</style>
