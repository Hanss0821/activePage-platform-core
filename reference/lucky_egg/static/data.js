/**
 * 页面级静态数据
 * 与接口无关的常量，如 VIP 图标映射、固定图标 URL 等
 */

const CDN = "https://scdn.aoda.live/source/web_resource";

/** VIP 等级对应角标图片（1~8 级） */
export const VIP_LEVEL_MAP = {
  1: `${CDN}/web_resource_1776827352871_4550781b.png`,
  2: `${CDN}/web_resource_1776827353754_530fc7c6.png`,
  3: `${CDN}/web_resource_1776827354808_29181cc6.png`,
  4: `${CDN}/web_resource_1776827355791_2dffefd3.png`,
  5: `${CDN}/web_resource_1776827356760_521878fc.png`,
  6: `${CDN}/web_resource_1776827357579_f53502c0.png`,
  7: `${CDN}/web_resource_1776827358571_9febeb33.png`,
  8: `${CDN}/web_resource_1776827351869_45c0fb71.png`,
};

/** 默认头像（接口未返回头像时的占位图） */
export const AVATAR_PLACEHOLDER = `${CDN}/web_resource_1763632033006_8c8187c0.png`;

/** TOP1-3 奖台缺省头像（按名次区分） */
export const TOP_RANK_AVATAR_PLACEHOLDER = {
  1: `${CDN}/web_resource_1781159997472_9c9fe7cf.png`,
  2: `${CDN}/web_resource_1781159998537_7b34b08a.png`,
  3: `${CDN}/web_resource_1781159999519_21b2718c.png`,
};

/** 获取 TOP 奖台头像占位图 */
export function getTopRankAvatarPlaceholder(rank) {
  return TOP_RANK_AVATAR_PLACEHOLDER[rank] || AVATAR_PLACEHOLDER;
}

/** 金币图标 */
export const COIN_ICON_URL = `${CDN}/web_resource_1764753108505_c51d2ca1.png`;

/** 砸蛋记录 egg_type 枚举（与接口一致） */
export const SMASH_RECORD_EGG_TYPE = {
  1001: "Egg",
  1002: "Color Egg",
};

/** smash_record 默认每页条数（与接口 page_size 对齐） */
export const SMASH_RECORD_PAGE_SIZE = 20;

/** 砸蛋 egg_type（/smash 请求参数） */
export const SMASH_EGG_TYPE = {
  GOLDEN: 1,
  COLOR: 2,
};

/** 砸蛋中奖弹窗标题（egg_type → 文案） */
export const SMASH_EGG_TYPE_LABEL = {
  [SMASH_EGG_TYPE.GOLDEN]: "Egg",
  [SMASH_EGG_TYPE.COLOR]: "Color Egg",
};

/** 砸蛋 lottery_type */
export const SMASH_LOTTERY_TYPE = {
  SINGLE: 1,
};

/** 里程碑达成奖励弹窗固定图标（task_*_egg_add） */
export const MILESTONE_HAMMER_REWARD_ICON =
  "https://scdn.aoda.live/source/web_resource/web_resource_1781164450197_10b86114.png";
