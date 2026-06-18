<!--
  用户信息区：展示框 + 用户卡 + 累计进度
-->
<template>
  <section class="user-info-section">
    <UserInfoBar
      :name="userName"
      :avatar="userAvatar"
      :recharge-amount="rechargeAmount"
      :uid="userUid"
    />
    <ConsumptionProgressSection
      :total-consume="totalConsume"
      :milestone-list="milestoneList"
      :gap-to-next="gapToNext"
      @open-tips="$emit('open-tips')"
    />
  </section>
</template>

<script>
import UserInfoBar from './UserInfoBar.vue'
import ConsumptionProgressSection from './ConsumptionProgressSection.vue'

export default {
  name: 'UserInfoSection',

  components: {
    UserInfoBar,
    ConsumptionProgressSection,
  },

  props: {
    userInfo: {
      type: Object,
      default: () => ({}),
    },
    totalConsume: {
      type: Number,
      default: 0,
    },
    rechargeAmount: {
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
    userName() {
      return (this.userInfo && this.userInfo.name) || ''
    },
    userAvatar() {
      return (this.userInfo && this.userInfo.head) || ''
    },
    userUid() {
      return (this.userInfo && this.userInfo.uid) || ''
    },
  },
}
</script>

<style lang="scss" scoped>
$section-w: 375px;
$section-min-h: 311px;
$section-pad-top: 44px;
$section-pad-x: 6px;
$section-pad-bottom: 10px;

.user-info-section {
  width: $section-w;
  max-width: 100%;
  min-height: $section-min-h;
  margin: 0 auto;
  padding: $section-pad-top $section-pad-x $section-pad-bottom;
  box-sizing: border-box;
  background-image: var(--user-info-section-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
}
</style>
