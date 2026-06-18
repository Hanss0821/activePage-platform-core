<!--
  活动状态弹窗
  活动未开始（status=1）或已结束（status=2）时自动展示
  皮肤通过 CSS 变量注入，skin.js 需要的 key：
    dialogBg（弹窗底板）、dialogCloseBtn（关闭按钮）
    moodStart（未开始 emoji）、moodEnd（已结束 emoji）
-->
<template>
  <transition name="fade">
    <div v-if="visible" class="status-dialog__mask" :style="skinVars" @click.self="handleClose">
      <div class="status-dialog">
        <!-- 顶部 emoji 图标，悬浮在弹窗上方 -->
        <div class="status-dialog__mood" :class="moodClass" />

        <!-- 关闭按钮 -->
        <button class="status-dialog__close" @click="handleClose" />

        <!-- 正文 -->
        <div class="status-dialog__body">
          <p class="status-dialog__title">{{ title }}</p>
          <p class="status-dialog__content">{{ content }}</p>
        </div>

        <!-- 确认按钮 -->
        <button class="status-dialog__confirm" @click="handleClose">
          {{ $t('statusDialogOk') }}
        </button>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'StatusDialog',

  inject: {
    root: { default: null },
  },

  model: {
    prop: 'visible',
    event: 'update:visible',
  },

  props: {
    /** 弹窗显隐，支持 v-model / .sync */
    visible: {
      type: Boolean,
      default: false,
    },
    /**
     * 活动状态
     * 1 = 未开始，2 = 已结束
     * 由 views/index.vue 中 actStatus watch 自动驱动，一般不需要手动传
     */
    status: {
      type: Number,
      default: 1,
    },
    /** 未开始时的标题 */
    startTitle: {
      type: String,
      default: '',
    },
    /** 已结束时的标题 */
    endTitle: {
      type: String,
      default: '',
    },
    /** 弹窗正文（未开始/已结束共用，包含活动时间） */
    content: {
      type: String,
      default: '',
    },
  },

  computed: {
    skinVars() {
      return (this.root && this.root.skinVars) || {}
    },

    title() {
      return this.status === 1 ? this.startTitle : this.endTitle
    },
    moodClass() {
      return this.status === 1 ? 'status-dialog__mood--start' : 'status-dialog__mood--end'
    },
  },

  methods: {
    handleClose() {
      this.$emit('update:visible', false)
      this.$emit('close')
    },
  },
}
</script>

<style lang="scss" scoped>
// 遮罩层
.status-dialog__mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

// 弹窗容器
.status-dialog {
  position: relative;
  width: 278px;
  height: 300px;
  background-image: var(--dialog-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border-radius: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 0 16px;

  // emoji 图标，绝对定位悬浮在弹窗顶部
  &__mood {
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    width: 131px;
    height: 131px;
    background-size: 100% 100%;
    background-repeat: no-repeat;

    &--start { background-image: var(--mood-start); }
    &--end   { background-image: var(--mood-end); }
  }

  // 关闭按钮
  &__close {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 26px;
    height: 26px;
    background-image: var(--dialog-close-btn);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-color: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
  }

  &__body {
    text-align: center;
  }

  &__title {
    margin: 0 0 12px;
    font-size: 20px;
    font-weight: 500;
    color: #fff;
  }

  &__content {
    margin: 0;
    font-size: 15px;
    color: #fff;
    white-space: pre-line;  // 支持 \n 换行
    line-height: 1.5;
  }

  // 确认按钮
  &__confirm {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    width: 178px;
    height: 41px;
    border: none;
    border-radius: 21px;
    background: linear-gradient(186deg, #fffdd2 0%, #ffd25f 100%);
    font-size: 20px;
    font-weight: bold;
    color: #ae5c15;
    cursor: pointer;
    white-space: nowrap;
  }
}

// 出入场动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
