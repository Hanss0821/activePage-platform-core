<!--
  描边渐变文字
  用途：Tab 激活文字、模块标题等需要双层描边+渐变填充效果的场景
  原理：SVG text + linearGradient，兼容 WebView 渐变失效时自动降级为纯色描边
-->
<template>
  <span class="stroke-text" :style="wrapStyle">
    <svg
      :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
      xmlns="http://www.w3.org/2000/svg"
      :aria-label="text"
      role="img"
      style="overflow: visible; display: block; height: 100%; width: auto;"
    >
      <defs>
        <linearGradient v-if="!useSolidFill" :id="fillGradientId" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop v-for="(s, i) in fillStops" :key="'f' + i" :offset="s.offset" :stop-color="s.color" />
        </linearGradient>
        <linearGradient v-if="!useStrokeFallback" :id="strokeGradientId" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop v-for="(s, i) in strokeStops" :key="'s' + i" :offset="s.offset" :stop-color="s.color" />
        </linearGradient>
      </defs>

      <!-- 双层纯色描边（降级时用，防止字心发灰） -->
      <text
        v-if="useStrokeFallback && hasDualStroke"
        v-bind="textProps"
        :x="textX" :y="textY"
        fill="none"
        :stroke="innerStrokeColor"
        :stroke-width="innerStrokeWidth"
        stroke-linejoin="round"
      >{{ text }}</text>

      <!-- 主描边层 -->
      <text
        ref="strokeEl"
        v-bind="textProps"
        :x="textX" :y="textY"
        fill="none"
        :stroke="strokePaint"
        :stroke-width="strokeWidth"
        stroke-linejoin="round"
      >{{ text }}</text>

      <!-- 填充层（在描边之上，避免描边盖住字心） -->
      <text v-bind="textProps" :x="textX" :y="textY" :fill="fillPaint" fill-opacity="1">{{ text }}</text>
    </svg>
  </span>
</template>

<script>
const REM = 37.5

// 已知对 SVG text stroke 渐变支持较差的 WebView UA
const WEAK_UA = /MicroMessenger|MQQBrowser|UCBrowser|Quark|HuaweiBrowser|baiduboxapp|MiuiBrowser|AlipayClient|DingTalk|aweme|Bytedance|musical_ly|Instagram|Line\/|FBAN|FBAV/i

let uid = 0
let strokeGradientSupport = null  // null=未检测，true=支持，false=不支持

function px2rem(px) {
  return `${(px / REM).toFixed(4)}rem`
}

/** 将颜色数组标准化为 { color, offset } 的 stop 数组 */
function toStops(colors) {
  if (!Array.isArray(colors) || !colors.length) return []
  return colors.map((item, i, arr) => {
    if (typeof item === 'string') {
      const pct = arr.length === 1 ? 0 : Math.round((i / (arr.length - 1)) * 100)
      return { color: item, offset: `${pct}%` }
    }
    return item
  })
}

function sameColor(a, b) {
  return String(a).toLowerCase() === String(b).toLowerCase()
}

function isWeakUA() {
  return typeof navigator !== 'undefined' && WEAK_UA.test(navigator.userAgent || '')
}

export default {
  name: 'StrokeText',

  props: {
    /** 显示文字 */
    text: { type: String, default: '' },
    /** 字号（px） */
    fontSize: { type: Number, default: 32 },
    fontWeight: { type: [Number, String], default: 'bold' },
    fontFamily: { type: String, default: "'PingFangSC-Semibold', sans-serif" },
    letterSpacing: { type: Number, default: 0 },
    /** 描边宽度（px） */
    strokeWidth: { type: Number, default: 4 },
    /** 填充渐变色数组，从上到下，如 ['#fff', '#FFE55B'] */
    fillColors: { type: Array, default: () => ['#FFFFFF', '#FFE55B', '#FF9D27'] },
    /** 描边渐变色数组，如 ['#790000', '#F62B00'] */
    strokeColors: { type: Array, default: () => ['#790000', '#F62B00'] },
    /** 强制降级为纯色描边（调试用） */
    forceStrokeFallback: { type: Boolean, default: false },
  },

  data() {
    const id = ++uid
    return {
      fillGradientId: `sf-fill-${id}`,
      strokeGradientId: `sf-stroke-${id}`,
      measuredWidth: 0,
      useStrokeFallback: this.forceStrokeFallback || isWeakUA() || strokeGradientSupport === false,
    }
  },

  computed: {
    svgHeight() { return Math.round(this.fontSize + this.strokeWidth) },
    svgWidth() { return this.measuredWidth || this.text.length * this.fontSize * 0.7 + this.strokeWidth },
    textX() { return this.strokeWidth / 2 },
    textY() { return this.svgHeight / 2 },

    fillStops() { return toStops(this.fillColors) },
    strokeStops() { return toStops(this.strokeColors) },

    useSolidFill() {
      const s = this.fillStops
      return s.length > 0 && s.every(stop => sameColor(stop.color, s[0].color))
    },
    solidFillColor() { return this.fillStops[0]?.color || '#FFFFFF' },

    outerStrokeColor() { return this.strokeStops[0]?.color || '#000' },
    innerStrokeColor() {
      const s = this.strokeStops
      return s[s.length - 1]?.color || s[0]?.color || '#000'
    },
    hasDualStroke() {
      const s = this.strokeStops
      return s.length >= 2 && !sameColor(s[0].color, s[s.length - 1].color)
    },
    innerStrokeWidth() { return Math.max(1, Math.round(this.strokeWidth * 0.55)) },

    strokePaint() {
      return this.useStrokeFallback ? this.outerStrokeColor : `url(#${this.strokeGradientId})`
    },
    fillPaint() {
      return this.useSolidFill ? this.solidFillColor : `url(#${this.fillGradientId})`
    },

    textProps() {
      return {
        'dominant-baseline': 'central',
        'font-size': this.fontSize,
        'font-weight': this.fontWeight,
        'font-family': this.fontFamily,
        'letter-spacing': this.letterSpacing,
      }
    },
    wrapStyle() {
      return {
        display: 'inline-block',
        height: px2rem(this.svgHeight),
        width: this.measuredWidth ? px2rem(this.measuredWidth) : 'auto',
        verticalAlign: 'middle',
        lineHeight: 0,
        color: this.solidFillColor,
      }
    },
  },

  mounted() {
    this.measure()
    this.probeStrokeGradientSupport()
  },

  watch: {
    text() { this.$nextTick(this.measure) },
    strokeWidth() { this.$nextTick(this.measure) },
    forceStrokeFallback(val) {
      this.useStrokeFallback = val || isWeakUA() || strokeGradientSupport === false
      this.$nextTick(this.measure)
    },
  },

  methods: {
    measure() {
      const el = this.$refs.strokeEl
      if (el && typeof el.getBBox === 'function') {
        this.measuredWidth = Math.ceil(el.getBBox().width) + this.strokeWidth
      }
    },

    /** 非黑名单 UA 时异步像素检测，发现不支持渐变描边则切换降级 */
    probeStrokeGradientSupport() {
      if (this.forceStrokeFallback || isWeakUA() || strokeGradientSupport === false) return
      if (typeof document === 'undefined') return

      const NS = 'http://www.w3.org/2000/svg'
      const SIZE = 48

      const makeSvg = (stroke) => {
        const svg = document.createElementNS(NS, 'svg')
        svg.setAttribute('width', SIZE)
        svg.setAttribute('height', SIZE)
        const defs = document.createElementNS(NS, 'defs')
        const grad = document.createElementNS(NS, 'linearGradient')
        grad.setAttribute('id', 'probe-g')
        const stop = document.createElementNS(NS, 'stop')
        stop.setAttribute('offset', '0%')
        stop.setAttribute('stop-color', '#f00')
        grad.appendChild(stop)
        defs.appendChild(grad)
        const text = document.createElementNS(NS, 'text')
        Object.entries({ x: 8, y: 34, 'font-size': 28, 'font-family': 'Arial', fill: 'none', stroke, 'stroke-width': 8 })
          .forEach(([k, v]) => text.setAttribute(k, v))
        text.textContent = 'O'
        svg.appendChild(defs)
        svg.appendChild(text)
        return svg
      }

      const countPixels = (node) => new Promise((resolve) => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = SIZE
        const ctx = canvas.getContext('2d')
        const xml = new XMLSerializer().serializeToString(node)
        const img = new Image()
        const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }))
        img.onload = () => {
          ctx.drawImage(img, 0, 0)
          URL.revokeObjectURL(url)
          const data = ctx.getImageData(0, 0, SIZE, SIZE).data
          resolve(Array.from(data).filter((_, i) => i % 4 === 3 && data[i] > 10).length)
        }
        img.onerror = () => { URL.revokeObjectURL(url); resolve(0) }
        img.src = url
      })

      Promise.all([countPixels(makeSvg('#f00')), countPixels(makeSvg('url(#probe-g)'))]).then(([solid, grad]) => {
        strokeGradientSupport = solid > 20 && grad > solid * 0.5
        if (!strokeGradientSupport && !this.useStrokeFallback) {
          this.useStrokeFallback = true
          this.$nextTick(this.measure)
        }
      }).catch(() => { strokeGradientSupport = false })
    },
  },
}
</script>
