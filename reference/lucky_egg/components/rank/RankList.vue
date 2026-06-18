<!--
  榜单列表：4 名起 + 父级滚动触底 + 吸底「我的」行
-->
<template>
  <div class="rank-list">
    <div class="rank-list__body">
      <div v-if="!listItems.length && !loading" class="rank-list__empty">
        <slot name="empty">
          <span class="rank-list__empty-text">{{ $t('rankListEmpty') }}</span>
        </slot>
      </div>

      <ParentInfiniteList :loading="loading" :finished="finished" :error="error" :offset="offset" :root="root"
        :disabled="disabled" :immediate="immediate" :loading-text="$t('loading')" @load="$emit('load')"
        @retry="$emit('retry')">
        <RankItem v-for="item in listItems" :key="item.rank" :item="item" variant="list"
          @click="$emit('item-click', $event)" />

        <template #finished>
          <span v-if="showTop99Tip" class="rank-list__finished-text">
            {{ $t('rankListTop99') }}
          </span>
        </template>
      </ParentInfiniteList>
    </div>

    <div class="rank-list__self">
      <RankItem :item="selfItem" variant="self" @click="$emit('self-click', selfItem)" />
    </div>
  </div>
</template>

<script>
import RankItem from './RankItem.vue'
import ParentInfiniteList from '../ParentInfiniteList.vue'
import { AVATAR_PLACEHOLDER } from '../../static/data.js'
import { RANK_LIST_ROW_MAX } from '../../../comm/utils/rankDisplay.js'

const LIST_MAX = RANK_LIST_ROW_MAX

export default {
  name: 'RankList',

  components: { RankItem, ParentInfiniteList },

  props: {
    list: {
      type: Array,
      default: () => [],
    },
    selfInfo: {
      type: Object,
      default: () => ({}),
    },
    loading: {
      type: Boolean,
      default: false,
    },
    finished: {
      type: Boolean,
      default: false,
    },
    error: {
      type: Boolean,
      default: false,
    },
    offset: {
      type: Number,
      default: 300,
    },
    root: {
      type: [String, Object],
      default: null,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    immediate: {
      type: Boolean,
      default: true,
    },
  },

  computed: {
    listItems() {
      return this.list
        .filter((item) => item.rank > 3 && item.rank <= 99)
        .slice(0, LIST_MAX)
    },
    showTop99Tip() {
      return this.listItems.length >= LIST_MAX
    },
    selfItem() {
      return {
        rank: 0,
        name: '',
        head: AVATAR_PLACEHOLDER,
        score: 0,
        vip_level: 0,
        ...this.selfInfo,
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.rank-list {
  box-sizing: border-box;

  &__body {
    width: 375px;
    margin: 0 auto;
    // padding: 0 16px;
    box-sizing: border-box;
  }

  &__empty {
    text-align: center;
    padding: 40px 0;
  }

  &__empty-text,
  &__finished-text {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
  }

  &__self {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
  }
}
</style>
