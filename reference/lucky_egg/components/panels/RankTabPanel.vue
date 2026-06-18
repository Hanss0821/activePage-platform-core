<!--
  榜单 Tab 面板：背景 + 奖励入口 + TOP3 奖台 + 列表
-->
<template>
  <section class="rank-tab-panel">
    <RankRewardEntry @open-reward="$emit('rank-reward-click')" />

    <div class="rank-tab-panel__podium">
      <TopRank :items="top3Items" @click="$emit('item-click', $event)" />
    </div>

    <RankList class="rank-tab-panel__list" :list="rankList" :self-info="selfInfo" :loading="rankListLoading"
      :finished="rankListFinished" :error="rankListError" root="#app" @load="$emit('rank-list-load')"
      @retry="$emit('rank-list-retry')" @item-click="$emit('item-click', $event)"
      @self-click="$emit('item-click', $event)" />
  </section>
</template>

<script>
import RankRewardEntry from '@/components/rank/RankRewardEntry.vue'
import TopRank from '@/components/rank/TopRank.vue'
import RankList from '@/components/rank/RankList.vue'

export default {
  name: 'RankTabPanel',

  components: {
    RankRewardEntry,
    TopRank,
    RankList,
  },

  props: {
    rankList: {
      type: Array,
      default: () => [],
    },
    selfInfo: {
      type: Object,
      default: () => ({}),
    },
    rankListLoading: {
      type: Boolean,
      default: false,
    },
    rankListFinished: {
      type: Boolean,
      default: false,
    },
    rankListError: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    top3Items() {
      return this.rankList.filter((item) => item.rank >= 1 && item.rank <= 3)
    },
  },
}
</script>

<style lang="scss" scoped>
.rank-tab-panel {
  position: relative;
  width: 100%;
  min-height: 627px;
  margin-top: -70px;
  padding-top: 40px;
  padding-bottom: 60px;
  box-sizing: border-box;
  background-image: var(--rank-section-bg);
  background-size: 375px auto;
  background-repeat: no-repeat;
  background-position: top center;

  &__podium {
    position: relative;
    z-index: 1;
    width: 375px;
    margin: 0 auto;
  }

  &__list {
    position: relative;
    z-index: 1;
    margin-top: 110px;
  }
}
</style>
