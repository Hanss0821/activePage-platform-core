import { request } from './config.js'
import {
  MOCK_ACTIVITY_CONFIG,
  MOCK_SMASH_HOME,
  MOCK_HAMMER_TIPS,
  MOCK_SMASH_RESULT,
  MOCK_SMASH_RECORD_ALL,
  MOCK_RANK_LIST_ALL,
  MOCK_SELF_INFO,
} from './mockData.js'
import { globalLoadingShow, globalLoadingHide } from './loading.js'

/** 本地开发使用 Mock，联调时改为 false */
const USE_MOCK = false

/**
 * 联调接口前缀（4 个 H5 接口）
 * - activity_info  活动信息（含砸蛋首页、Tips、蛋奖池分页）
 * - ranking        榜单
 * - smash_record   砸蛋记录
 * - smash          砸蛋
 */
const API_PREFIX = '/api/recharge_lucky_egg'

function withLoading(promise, skipLoading = false) {
  if (!skipLoading) globalLoadingShow()
  return promise.finally(() => {
    if (!skipLoading) globalLoadingHide()
  })
}

function mockResponse(data) {
  return Promise.resolve({ code: 0, data })
}

/** Mock：蛋奖池预览分页（按 egg_type 区分） */
const MOCK_EGG_REWARD_POOL = {
  1: Array.from({ length: 12 }, (_, i) => ({
    reward_id: `golden_pool_${i + 1}`,
    reward_icon: 'https://scdn.aoda.live/source/web_resource/web_resource_1764753108505_c51d2ca1.png',
    reward_type: 5,
    reward_value: 0,
    reward_num: 1,
    reward_valid: 3,
    reward_level: 0,
    reward_animate: '',
    label: 'Frame*3D',
    reward_name: 'Frame*3D',
  })),
  2: Array.from({ length: 15 }, (_, i) => ({
    reward_id: `rainbow_pool_${i + 1}`,
    reward_icon: 'https://scdn.aoda.live/source/web_resource/web_resource_1764753108505_c51d2ca1.png',
    reward_type: 5,
    reward_value: 0,
    reward_num: 1,
    reward_valid: 7,
    reward_level: 0,
    reward_animate: '',
    label: 'Frame*7D',
    reward_name: 'Frame*7D',
  })),
}

function buildMockEggRewardPage(eggType = 1, page = 1, pageSize = 5) {
  const pool = MOCK_EGG_REWARD_POOL[eggType] || MOCK_EGG_REWARD_POOL[1]
  const safePage = Math.max(1, Number(page) || 1)
  const safeSize = Math.max(1, Number(pageSize) || 5)
  const start = (safePage - 1) * safeSize
  const slice = pool.slice(start, start + safeSize)
  return {
    reward_list: slice,
    has_more: start + safeSize < pool.length,
  }
}

/** Mock：砸蛋记录分页 */
function buildMockSmashRecordPage(page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1)
  const safeSize = Math.max(1, Number(pageSize) || 20)
  const start = (safePage - 1) * safeSize
  const slice = MOCK_SMASH_RECORD_ALL.slice(start, start + safeSize)
  return {
    page_size: safeSize,
    record_list: slice,
    has_more: start + safeSize < MOCK_SMASH_RECORD_ALL.length,
  }
}

/** Mock：一次性返回全量榜单（slice-full） */
function buildMockRankListFull() {
  return {
    ranking_list: MOCK_RANK_LIST_ALL,
    my_rank: MOCK_SELF_INFO.self_rank,
    my_score: MOCK_SELF_INFO.self_score,
    my_name: MOCK_SELF_INFO.name,
    my_head: MOCK_SELF_INFO.head,
    my_uid: MOCK_SELF_INFO.uid,
    my_tat_id: MOCK_SELF_INFO.tat_id,
    my_vip_level: MOCK_SELF_INFO.vip_level,
  }
}

/** Mock：榜单分页（page-api） */
function buildMockRankListPage(page = 1, pageSize = 10) {
  const top3 = MOCK_RANK_LIST_ALL.filter((item) => item.rank <= 3)
  const rest = MOCK_RANK_LIST_ALL.filter((item) => item.rank > 3)
  const safePage = Math.max(1, Number(page) || 1)
  const safeSize = Math.max(1, Number(pageSize) || 10)

  if (safePage === 1) {
    const slice = rest.slice(0, safeSize)
    return {
      ranking_list: [...top3, ...slice],
      has_more: safeSize < rest.length,
      ...MOCK_SELF_INFO,
    }
  }

  const start = (safePage - 1) * safeSize
  const slice = rest.slice(start, start + safeSize)
  return {
    ranking_list: slice,
    has_more: start + safeSize < rest.length,
  }
}

function buildMockActivityInfo(data = {}) {
  const eggType = Number(data.egg_type) || 0
  const page = data.page
  const pageSize = data.page_size

  if (eggType && page !== undefined && page !== null && page !== '') {
    return buildMockEggRewardPage(eggType, page, pageSize)
  }

  return {
    ...MOCK_ACTIVITY_CONFIG,
    ...MOCK_SMASH_HOME,
    tips_list: MOCK_HAMMER_TIPS.tips_list,
  }
}

/**
 * 活动信息（H5）
 * 默认返回活动时间、榜单奖励、用户信息、锤次数、里程碑、Tips 对照表等；
 * 传 egg_type + page + page_size 时分页返回对应蛋奖池。
 */
export function getActivityInfo(data = {}, options = {}) {
  const { skipLoading = false } = options
  const promise = USE_MOCK
    ? mockResponse(buildMockActivityInfo(data))
    : request.post(`${API_PREFIX}/activity_info`, data)
  return withLoading(promise, skipLoading)
}

/** @deprecated 与 getActivityInfo 同源，保留兼容旧调用 */
export function getSmashHome(data = {}, options = {}) {
  return getActivityInfo(data, options)
}

/** @deprecated 与 getActivityInfo 同源，保留兼容旧调用 */
export function getHammerTipsConfig(data = {}, options = {}) {
  return getActivityInfo(data, options)
}

/**
 * 蛋奖池预览（activity_info 传 egg_type / page / page_size）
 */
export function getEggRewardList(data = {}, options = {}) {
  const { skipLoading = false } = options
  const eggType = Number(data.egg_type) || 1
  const promise = USE_MOCK
    ? mockResponse(buildMockEggRewardPage(eggType, data.page, data.page_size))
    : getActivityInfo(
        {
          egg_type: eggType,
          page: data.page,
          page_size: data.page_size,
        },
        { skipLoading: true }
      )
  return withLoading(promise, skipLoading)
}

/**
 * 砸蛋（H5）
 * @param {Object} data
 * @param {number} data.egg_type - 1 金蛋 / 2 彩蛋
 * @param {number} data.lottery_type - 1 单抽
 */
export function doSmash(data = {}) {
  const eggType = Number(data.egg_type) || 1
  const lotteryType = Number(data.lottery_type) || 1
  const promise = USE_MOCK
    ? mockResponse(MOCK_SMASH_RESULT)
    : request.post(`${API_PREFIX}/smash`, {
        egg_type: eggType,
        lottery_type: lotteryType,
      })
  return withLoading(promise)
}

/**
 * 砸蛋记录（H5，传 page 分页）
 * @param {Object} data
 * @param {number} data.page
 * @param {Object} [options]
 * @param {boolean} [options.skipLoading]
 */
export function getSmashRecord(data = {}, options = {}) {
  const { skipLoading = false } = options
  const page = Number(data.page) || 1
  const pageSize = Number(data.page_size) || 20
  const promise = USE_MOCK
    ? mockResponse(buildMockSmashRecordPage(page, pageSize))
    : request.post(`${API_PREFIX}/smash_record`, { page })
  return withLoading(promise, skipLoading)
}

/**
 * 排行榜（H5）
 * @param {Object} data
 * @param {number} [data.page] - 传 page 时为真分页；不传则一次返回全量（slice-full）
 * @param {number} [data.page_size]
 * @param {Object} [options]
 * @param {boolean} [options.skipLoading]
 */
export function getRankList(data = {}, options = {}) {
  const { skipLoading = false } = options
  const isPaged = data.page !== undefined && data.page !== null && data.page !== ''
  const promise = USE_MOCK
    ? mockResponse(
        isPaged
          ? buildMockRankListPage(data.page, data.page_size)
          : buildMockRankListFull()
      )
    : request.post(
        `${API_PREFIX}/ranking`,
        isPaged ? { page: Number(data.page), page_size: Number(data.page_size) || 10 } : {}
      )
  return withLoading(promise, skipLoading)
}
