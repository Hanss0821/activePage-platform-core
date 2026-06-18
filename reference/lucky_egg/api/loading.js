/**
 * 全局请求 Loading
 * 采用引用计数：多个并发请求只展示一个遮罩，全部请求结束后才关闭
 */
import { showLoading, hideLoading } from '@resource/js/loading.js'
import i18n from '@/lang/index.js'

let refCount = 0

export function globalLoadingShow() {
  refCount += 1
  if (refCount === 1) {
    // 不加 forbidClick，避免 body 挂 van-toast--unclickable 导致弹窗无法点击
    showLoading(i18n.t('loading'), { duration: 0, forbidClick: false })
  }
}

export function globalLoadingHide() {
  if (refCount > 0) refCount -= 1
  if (refCount === 0) hideLoading()
}
