<!--
  父级滚动触底加载（通用）
  使用 IntersectionObserver + 底部 sentinel，不产生内部滚动
  数据请求由父级 @load / @retry 处理
-->
<template>
  <div class="parent-infinite-list">
    <slot />

    <!-- <div v-if="showError" class="parent-infinite-list__status">
      <slot name="error" :retry="handleRetry">
        <button type="button" class="parent-infinite-list__retry" @click="handleRetry">
          {{ retryText }}
        </button>
      </slot>
    </div> -->

    <div v-if="loading" class="parent-infinite-list__status">
      <slot name="loading">{{ loadingText }}</slot>
    </div>

    <div v-else-if="finished" class="parent-infinite-list__status">
      <slot name="finished">{{ finishedText }}</slot>
    </div>

    <div ref="sentinel" class="parent-infinite-list__sentinel" aria-hidden="true" />
  </div>
</template>

<script>
export default {
  name: 'ParentInfiniteList',

  props: {
    /** 是否处于加载中（由父级控制） */
    loading: {
      type: Boolean,
      default: false,
    },
    /** 是否已全部加载完成 */
    finished: {
      type: Boolean,
      default: false,
    },
    /** 是否加载失败 */
    error: {
      type: Boolean,
      default: false,
    },
    /** 触底提前量（px），对应 rootMargin 底部扩展 */
    offset: {
      type: Number,
      default: 300,
    },
    /**
     * 滚动根节点：null/undefined 表示 viewport
     * 字符串为选择器，也可传 DOM 元素
     */
    root: {
      type: [String, Object],
      default: null,
    },
    /** 禁用观察（不触发 load） */
    disabled: {
      type: Boolean,
      default: false,
    },
    /** 挂载后若 sentinel 已在可视区，立即尝试触发 load */
    immediate: {
      type: Boolean,
      default: true,
    },
    loadingText: {
      type: String,
      default: '',
    },
    finishedText: {
      type: String,
      default: '',
    },
    retryText: {
      type: String,
      default: '',
    },
  },

  computed: {
    showError() {
      return this.error && !this.loading
    },
  },

  watch: {
    root() {
      this.initObserver()
    },
    disabled(val) {
      if (val) {
        this.destroyObserver()
      } else {
        this.initObserver()
      }
    },
    loading(val, oldVal) {
      if (oldVal && !val) {
        this.scheduleTryLoad()
      }
    },
    finished(val, oldVal) {
      if (val && !oldVal) {
        this.destroyObserver()
      } else if (!val && oldVal) {
        this.initObserver()
      }
    },
    error(val, oldVal) {
      if (val && !oldVal) {
        this.destroyObserver()
      } else if (!val && oldVal && !this.finished) {
        this.initObserver()
      }
    },
  },

  mounted() {
    this.initObserver()
  },

  beforeDestroy() {
    this.destroyObserver()
  },

  methods: {
    getRootElement() {
      const { root } = this
      if (!root) return null
      if (typeof root === 'string') {
        return document.querySelector(root) || null
      }
      if (root.nodeType === 1) {
        return root
      }
      return null
    },

    initObserver() {
      this.destroyObserver()
      if (this.disabled || this.finished || this.error) return
      if (typeof IntersectionObserver === 'undefined') return

      const rootEl = this.getRootElement()
      this._observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (entry && entry.isIntersecting) {
            this.tryLoad()
          }
        },
        {
          root: rootEl,
          rootMargin: `0px 0px ${this.offset}px 0px`,
          threshold: 0,
        }
      )

      const sentinel = this.$refs.sentinel
      if (sentinel) {
        this._observer.observe(sentinel)
      }

      if (this.immediate) {
        this.scheduleTryLoad()
      }
    },

    scheduleTryLoad() {
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          if (this.isSentinelVisible()) {
            this.tryLoad()
          }
        })
      })
    },

    isSentinelVisible() {
      const el = this.$refs.sentinel
      if (!el) return false
      const rect = el.getBoundingClientRect()
      const rootEl = this.getRootElement()
      if (rootEl) {
        const rootRect = rootEl.getBoundingClientRect()
        return rect.top <= rootRect.bottom + this.offset
      }
      return rect.top <= window.innerHeight + this.offset
    },

    destroyObserver() {
      if (this._observer) {
        this._observer.disconnect()
        this._observer = null
      }
    },

    tryLoad() {
      if (this.disabled || this.loading || this.finished || this.error) return
      this.$emit('load')
    },

    handleRetry() {
      this.$emit('retry')
    },
  },
}
</script>

<style lang="scss" scoped>
.parent-infinite-list {
  &__status {
    text-align: center;
    padding: 12px 16px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.6);
  }

  &__retry {
    border: none;
    background: transparent;
    color: #ffec47;
    font-size: 14px;
    padding: 4px 8px;
    cursor: pointer;
  }

  &__sentinel {
    width: 100%;
    height: 1px;
    pointer-events: none;
    visibility: hidden;
  }
}
</style>
