<!--
  累计消耗 ↔ 金锤/彩锤对照表弹窗
  skin key：tipsDialogBg / tipsDialogTableHeaderBg / tipsDialog*Color
-->
<template>
  <transition name="hammer-tips-dialog-fade">
    <div v-if="visible" class="hammer-tips-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="hammer-tips-dialog">
        <header class="hammer-tips-dialog__header">
          <h2 class="hammer-tips-dialog__title">{{ $t('tipsTitle') }}</h2>
        </header>

        <div class="hammer-tips-dialog__table">
          <div class="hammer-tips-dialog__table-head">
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--consume">{{ $t('tipsColConsumption') }}</span>
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--golden">{{ $t('tipsColGoldenHammer') }}</span>
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--rainbow">{{ $t('tipsColRainbowHammer')
            }}</span>
          </div>

          <div v-for="(row, index) in displayList" :key="`${row.consume_amount}-${index}`"
            class="hammer-tips-dialog__row">
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--consume">{{ row.consumeLabel }}</span>
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--golden">{{ row.goldenLabel }}</span>
            <span class="hammer-tips-dialog__col hammer-tips-dialog__col--rainbow">{{ row.rainbowLabel }}</span>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { formatCoin } from '@resource/js/utils.js'

export default {
  name: 'HammerTipsDialog',

  inject: {
    root: { default: null },
  },

  model: {
    prop: 'visible',
    event: 'update:visible',
  },

  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    list: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      originParent: null,
      originNextSibling: null,
    }
  },

  computed: {
    skinVars() {
      return (this.root && this.root.skinVars) || {}
    },

    displayList() {
      return (this.list || []).map((item) => {
        const golden = Number(item.golden_hammer) || 0
        const rainbow = Number(item.rainbow_hammer) || 0
        return {
          consume_amount: Number(item.consume_amount) || 0,
          consumeLabel: formatCoin(Number(item.consume_amount) || 0),
          goldenLabel: String(golden),
          rainbowLabel: rainbow > 0 ? String(rainbow) : '-',
        }
      })
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.$nextTick(this.appendToBody)
      }
    },
  },

  mounted() {
    if (this.visible) {
      this.appendToBody()
    }
  },

  beforeDestroy() {
    this.restoreContainer()
  },

  methods: {
    appendToBody() {
      const el = this.$el
      if (!el || el.parentNode === document.body) return
      this.originParent = el.parentNode
      this.originNextSibling = el.nextSibling
      document.body.appendChild(el)
    },

    restoreContainer() {
      const el = this.$el
      if (!el || !this.originParent || el.parentNode !== document.body) return
      this.originParent.insertBefore(el, this.originNextSibling)
    },

    handleClose() {
      this.$emit('update:visible', false)
      this.$emit('close')
    },
  },
}
</script>

<style lang="scss" scoped>
$dialog-w: 375px;
$dialog-h: 432px;
$header-h: 56px;
$title-size: 17px;
$table-pad-x: 20px;
$table-margin-top: 30px;
$table-head-h: 33px;
$row-h: 50px;
$header-size: 12px;
$cell-size: 12px;
.hammer-tips-dialog {
  position: relative;
  z-index: 10002;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: $dialog-w;
  height: $dialog-h;
  padding: 0 0 40px;
  background-image: var(--tips-dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--tips-dialog-mask-color);
  }

  &__header {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    height: $header-h;
    box-sizing: border-box;
    position: relative;
    top: 7px;
  }

  &__title {
    margin: 0;
    font-family: var(--tips-dialog-title-font-family);
    font-size: $title-size;
    font-weight: 500;
    color: var(--tips-dialog-title-color);
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }

  &__table {
    flex: 1;
    min-height: 0;
    margin-top: $table-margin-top;
    box-sizing: border-box;
  }

  &__table-head,
  &__row {
    display: flex;
    align-items: center;
    box-sizing: border-box;
  }

  &__table-head {
    height: $table-head-h;
    padding: 0 12px;
    background-image: var(--tips-dialog-table-header-bg);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    font-family: var(--tips-dialog-font-family);
    font-size: $header-size;
    font-weight: 500;
    color: var(--tips-dialog-header-color);
    line-height: 1.2;
  }

  &__row {
    height: $row-h;
    padding: 0 12px;
    border-bottom: 1px solid var(--tips-dialog-row-border-color);
    font-family: var(--tips-dialog-font-family);
    font-size: $cell-size;
    font-weight: 400;
    color: var(--tips-dialog-text-color);
    line-height: 1;
  }

  &__col {
    flex: 1;
    min-width: 0;
    text-align: center;
  }
}

.hammer-tips-dialog-fade-enter-active,
.hammer-tips-dialog-fade-leave-active {
  transition: opacity 0.2s ease;
}

.hammer-tips-dialog-fade-enter,
.hammer-tips-dialog-fade-leave-to {
  opacity: 0;
}
</style>
