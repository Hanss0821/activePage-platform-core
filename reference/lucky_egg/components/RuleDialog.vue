<!--
  活动规则弹窗
  skin key：ruleDialogBg / ruleDialogMaskColor / ruleDialog*Color
-->
<template>
  <transition name="rule-dialog-fade">
    <div v-if="visible" class="rule-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="rule-dialog">
        <header class="rule-dialog__header">
          <h2 class="rule-dialog__title">{{ $t('rulesTitle') }}</h2>
        </header>

        <div class="rule-dialog__scroll">
          <section v-for="section in sections" :key="section.key" class="rule-dialog__section">
            <p class="rule-dialog__section-title">{{ section.title }}</p>
            <p v-for="(line, lineIndex) in section.lines" :key="`${section.key}-${lineIndex}`"
              class="rule-dialog__section-line">
              {{ line }}
            </p>
          </section>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'RuleDialog',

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
    /** 进度条满额重置金币数文案，对应 ruleSection1Content 的 {0} */
    resetCoinLabel: {
      type: String,
      default: 'x',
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

    sections() {
      const buildSection = (key, titleKey, contentKey, contentArgs) => {
        const content = contentArgs
          ? this.$t(contentKey, contentArgs)
          : this.$t(contentKey)
        return {
          key,
          title: this.$t(titleKey),
          lines: content.split('\n').filter(Boolean),
        }
      }

      const s4 = buildSection('section4', 'ruleSection4Title', 'ruleSection4Content')
      const note = this.$t('ruleSection4Note')
      if (note) {
        s4.lines.push(...note.split('\n').filter(Boolean))
      }
      const footer = this.$t('ruleSection4Footer')
      if (footer) {
        s4.lines.push(...footer.split('\n').filter(Boolean))
      }

      return [
        buildSection('section1', 'ruleSection1Title', 'ruleSection1Content', [this.resetCoinLabel]),
        buildSection('section2', 'ruleSection2Title', 'ruleSection2Content'),
        buildSection('section3', 'ruleSection3Title', 'ruleSection3Content'),
        s4,
      ]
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
$dialog-h: 526px;
$dialog-pad-top: 0;
$header-h: 56px;
$title-size: 17px;
$scroll-margin-top: 14px;
$content-pad-x: 10px;
$scroll-pad-bottom: 60px;
$section-title-size: 12px;
$section-line-size: 12px;
$section-gap: 10px;
$line-height: 1.8;

.rule-dialog {
  position: relative;
  z-index: 10002;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: $dialog-w;
  height: $dialog-h;
  padding: $dialog-pad-top $content-pad-x $scroll-pad-bottom;
  background-image: var(--rule-dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--rule-dialog-mask-color);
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
    font-family: var(--rule-dialog-title-font-family);
    font-size: $title-size;
    font-weight: 500;
    color: var(--rule-dialog-title-color);
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }

  &__scroll {
    flex: 1;
    min-height: 0;
    margin-top: $scroll-margin-top;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
  }

  &__section {
    &+& {
      margin-top: $section-gap;
    }
  }

  &__section-title {
    margin: 0 0 5px;
    font-family: var(--rule-dialog-font-family);
    font-size: $section-title-size;
    font-weight: bold;
    line-height: 17px;
    color: var(--rule-dialog-section-title-color);
  }

  &__section-line {
    margin: 0;
    font-family: var(--rule-dialog-font-family);
    font-size: $section-line-size;
    font-weight: 400;
    line-height: $line-height;
    color: var(--rule-dialog-text-color);
    word-break: break-word;
  }
}

.rule-dialog-fade-enter-active,
.rule-dialog-fade-leave-active {
  transition: opacity 0.2s ease;
}

.rule-dialog-fade-enter,
.rule-dialog-fade-leave-to {
  opacity: 0;
}
</style>
