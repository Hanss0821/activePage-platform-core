/**
 * Mock 数据
 * 本地开发和边界测试时使用，api.js 中 USE_MOCK = true 时生效
 */

const CDN = 'https://scdn.aoda.live/source/web_resource'
const AVATAR_DEFAULT = `${CDN}/web_resource_1763632033006_8c8187c0.png`

function makeReward(overrides = {}) {
  return {
    reward_id: 'mock_1',
    reward_icon: `${CDN}/web_resource_1764753108505_c51d2ca1.png`,
    reward_type: 5,
    reward_value: 0,
    reward_num: 1,
    reward_valid: 3,
    reward_level: 0,
    reward_animate: '',
    label: 'Frame*3D',
    reward_name: 'Frame*3D',
    ...overrides,
  }
}

// ─── 活动配置 ────────────────────────────────────────────────────────────────

const _mockStart = Math.floor(Date.now() / 1000) - 2 * 24 * 3600
const _mockEnd = Math.floor(Date.now() / 1000) + 5 * 24 * 3600
// 活动进行中；验收状态弹窗可改为 _mockStart - 1（未开始）或 _mockEnd + 1（已结束）
const _mockNow = Math.floor(Date.now() / 1000)

export const MOCK_ACTIVITY_CONFIG = {
  start_time: _mockStart,
  end_time: _mockEnd,
  now_time: _mockNow,
  reward_type_mapping: { 2: 'Diamond', 5: 'Avatar Frame', 6: 'Noble', 23: 'Kettle' },
  rank_reward_config: [
    {
      start_rank: 1,
      end_rank: 1,
      reward_list: [
        makeReward({ reward_id: 'rank_top1_1', reward_type: 1, reward_value: 99990000, reward_num: 99990000 }),
        makeReward({ reward_id: 'rank_top1_2', reward_type: 5, reward_valid: 7, label: 'Frame*7D' }),
        makeReward({ reward_id: 'rank_top1_3', reward_type: 1, reward_value: 99990000, reward_num: 99990000 }),
        makeReward({ reward_id: 'rank_top1_4', reward_type: 1, reward_value: 99990000, reward_num: 99990000 }),
        makeReward({ reward_id: 'rank_top1_5', reward_type: 1, reward_value: 99990000, reward_num: 99990000 }),
      ],
    },
    {
      start_rank: 2,
      end_rank: 3,
      reward_list: [
        makeReward({ reward_id: 'rank_top2_1', reward_type: 1, reward_value: 5000000 }),
        makeReward({ reward_id: 'rank_top2_2', reward_type: 5, reward_valid: 7 }),
      ],
    },
    {
      start_rank: 4,
      end_rank: 10,
      reward_list: [makeReward({ reward_id: 'rank_top4_1', reward_type: 1, reward_value: 1000000 })],
    },
  ],
}

// ─── 砸蛋首页 ────────────────────────────────────────────────────────────────

export const MOCK_SMASH_HOME = {
  user_info: {
    uid: 'mock_uid',
    name: 'Mock User',
    head: AVATAR_DEFAULT,
  },
  recharge_amount: 2800000,
  total_consume: 3500000,
  next_milestone_gap: 1500000,
  golden_hammer: 10,
  rainbow_hammer: 1,
  selected_egg_type: 1,
  milestone_list: [
    { threshold: 1000000, golden_hammer: 1, rainbow_hammer: 0, status: 2 },
    { threshold: 5000000, golden_hammer: 5, rainbow_hammer: 1, status: 1 },
    { threshold: 10000000, golden_hammer: 8, rainbow_hammer: 2, status: 0 },
    { threshold: 50000000, golden_hammer: 15, rainbow_hammer: 5, status: 0 },
    { threshold: 100000000, golden_hammer: 30, rainbow_hammer: 10, status: 0 },
  ],
}

// ─── Tips 对照表 ─────────────────────────────────────────────────────────────

export const MOCK_HAMMER_TIPS = {
  tips_list: [
    { consume_amount: 1000000, golden_hammer: 1, rainbow_hammer: 0 },
    { consume_amount: 5000000, golden_hammer: 5, rainbow_hammer: 1 },
    { consume_amount: 10000000, golden_hammer: 8, rainbow_hammer: 2 },
    { consume_amount: 50000000, golden_hammer: 15, rainbow_hammer: 5 },
    { consume_amount: 100000000, golden_hammer: 30, rainbow_hammer: 10 },
  ],
}

// ─── 砸蛋结果 ────────────────────────────────────────────────────────────────

export const MOCK_SMASH_RESULT = {
  reward_list: [
    {
      reward_id: 1,
      reward_type: 7,
      reward_num: 100000,
      reward_valid: 0,
      reward_level: 0,
      reward_animate: `${CDN}/web_resource_1764753108505_c51d2ca1.png`,
      reward_pic: '',
    },
  ],
  golden_egg_left: 9,
  color_egg_left: 0,
}

// ─── 砸蛋记录 ────────────────────────────────────────────────────────────────

export const MOCK_SMASH_RECORD_ALL = Array.from({ length: 18 }, (_, i) => ({
  ctime: Math.floor(Date.now() / 1000) - i * 3600,
  egg_type: i % 3 === 0 ? 1002 : 1001,
  lottery_type: 1,
  reward_list: [
    {
      reward_type: i % 2 === 0 ? 2 : 7,
      reward_id: 1,
      reward_num: 1,
      reward_valid: 7,
      reward_level: 0,
      reward_animate: `${CDN}/web_resource_1764753108505_c51d2ca1.png`,
      reward_pic: '',
    },
  ],
}))

// ─── 榜单数据 ────────────────────────────────────────────────────────────────

function makeRankItem(rank, overrides = {}) {
  return {
    rank,
    name: rank <= 3 ? 'sjksskjoijj' : 'sjksskj',
    head: AVATAR_DEFAULT,
    score: rank === 4 ? 600000000 : Math.max(60000 - (rank - 1) * 500, 1000),
    vip_level: 8,
    need_score_to_prev: 0,
    uid: `uid_${rank}`,
    tat_id: '',
    ...overrides,
  }
}

/** 全量 99 名，用于 page-api 分页与 99+ 展示验收 */
export const MOCK_RANK_LIST_ALL = Array.from({ length: 99 }, (_, i) => makeRankItem(i + 1))

export const MOCK_SELF_INFO = {
  self_rank: 105,
  self_score: 60000,
  name: 'sjksskj',
  head: AVATAR_DEFAULT,
  vip_level: 8,
  uid: 'mock_uid',
  tat_id: '',
}
