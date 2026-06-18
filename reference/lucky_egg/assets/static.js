/** skin key 转 CSS 变量名（pageBg → page-bg） */
export function toSkinCssVarName(key) {
  return key
    .replace(/_/g, "-")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

/** 图片 URL 转 url(...)；颜色/字体名等原样返回 */
export function toSkinCssValue(value) {
  if (typeof value === "string" && /^https?:\/\//.test(value)) {
    return `url(${value})`;
  }
  return value;
}

export const source = {
  // ─── 页面 / 头图 ───────────────────────────────────────────────────────────
  pageBg: "#8A0802",
  heroBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000678996_7adf381c.png",
  heroBg_id: "",
  heroDateBarBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000685880_7137db13.png",
  heroDateColor: "#FFFFFF",
  heroDateFontFamily: "PingFang SC",

  countdownNumBgDay:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000678088_7707bb11.png",
  countdownNumBgHour:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000676191_a5bcc757.png",
  countdownNumBgMinute:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000686824_664906a0.png",
  countdownNumBgSecond:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000673548_b8599970.png",
  countdownNumColor: "#FFFFFF",
  countdownNumStrokeColor: "#8C551B",
  countdownNumFontFamily: "D-DIN-PRO-SemiBold",
  countdownSepColor: "#FFFFFF",
  countdownSepStrokeColor: "#8C551B",

  heroRuleBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000683298_a45a4459.png",
  heroRuleBtnTextColor: "#FFFFFF",
  heroRuleBtnFontFamily: "PingFang SC",

  tabBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000680253_5d7bbe97.png",
  tabBtnActive:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000681326_83ed4198.png",
  tabTextColor: "#FFFFFF",
  tabTextColorActive: "#821C00",
  tabTextFontFamily: "PingFang SC",

  // ─── UserInfo 用户信息区 ─────────────────────────────────────────────────
  userInfoSectionBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002163406_4f386bbc.png",
  userInfoCardBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002831458_bab9dce2.png",
  userAvatarBorderColor: "#FFF09A",
  rechargeBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000684110_2130a460.png",
  userInfoNameColor: "#FFFFFF",
  userInfoNameFontFamily: "PingFang SC",
  userInfoRechargeColor: "#FFFFFF",
  userInfoRechargeFontFamily: "PingFang SC",
  rechargeBtnTextColor: "#FFFFFF",
  rechargeBtnFontFamily: "PingFang SC",
  progressTipColor: "#FFFFFF",
  progressTipFontFamily: "PingFang SC",
  progressTrackColor: "#A40D0B",
  progressTrackBorderColor: "#D65100",
  progressFillColor: "#FFE760",
  milestoneNodeColor: "#680001",
  milestoneNodeActiveColor: "#FCF08D",
  milestoneNodeActiveBorderColor: "#FFFFFF",
  milestoneLabelColor: "#FFFFFF",
  milestoneGoldenEgg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781057818850_ebee2042.png",
  milestoneRainbowEgg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781057819770_73f96d7c.png",
  progressTipsBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002670054_1b35693f.png",

  // ─── SmashEggSection 砸蛋主玩法 ─────────────────────────────────────────
  smashSectionBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781062035451_6040e883.png",
  bannerListBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000672698_b1e7b095.png",
  bannerListBorderColor: "#D65100",
  rewardItemSmBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000674430_b13377a8.png",
  rewardTagBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000670676_a4359919.png",
  rewardLabelColor: "#FFFFFF",
  rewardLabelFontFamily: "PingFang SC",
  smashRecordBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000683298_a45a4459.png",
  smashRecordTextColor: "#FFFFFF",
  smashRecordTextFontFamily: "PingFang SC",
  smashGoldenEgg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002702311_95a0dbf7.png",
  smashGoldenEggSelected:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002700853_6559172d.png",
  smashRainbowEgg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002700016_a9974d27.png",
  smashRainbowEggSelected:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781002699155_aece3ce0.png",
  smashEggCountBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000685880_7137db13.png",
  smashEggCountColor: "#FFFFFF",
  smashEggCountFontFamily: "PingFang SC",
  smashMainBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000682260_6a72dfd3.png",
  smashMainBtnDisabled:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781160000525_f2330c7d.png",
  smashBtnTextColor: "#FFFFFF",
  smashBtnTextFontFamily: "PingFang SC",
  smashHammerBgColorStart: "#B91316",
  smashHammerBgColorEnd: "#F8A958",
  smashHammerBgBorderColor: "#FFF27B",
  smashHammerIcon:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000685071_8cf73a12.png",
  smashHammerCountBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000675312_9d28e11e.png",
  smashHammerCountColor: "#FFFFFF",
  smashHammerCountFontFamily: "D-DIN-PRO-SemiBold",

  // ─── 榜单 ─────────────────────────────────────────────────────────────────
  rankSectionBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085654967_98b1bd4d.png",
  rankRewardEntryBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781000683298_a45a4459.png",
  rankRewardEntryTextColor: "#FFFFFF",
  rankRewardEntryFontFamily: "PingFang SC",
  rankTop1Frame:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085653081_fcfb8794.png",
  rankTop2Frame:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781087866709_328ad02b.png",
  rankTop3Frame:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781087867672_6672ca84.png",
  rankTop1NameBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085658790_32cd24a6.png",
  rankTop2NameBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085659759_1b9f0828.png",
  rankTop3NameBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085660782_e04aac02.png",
  rankTopNameColor: "#FFFFFF",
  rankTopScoreColor: "#FFFFFF",
  rankTopNameFontFamily: "PingFang SC",
  rankTopScoreFontFamily: "D-DIN-PRO-Bold",
  rankItemBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085656271_66f52522.png",
  rankSelfBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781085657548_5d90ddb6.png",
  rankCoinIcon:
    "https://scdn.aoda.live/source/web_resource/web_resource_1762481357284_9ef23907.png",
  rankListNameColor: "#FFFFFF",
  rankListScoreColor: "#FFFFFF",
  rankListNameFontFamily: "PingFang SC",
  rankListScoreFontFamily: "D-DIN-PRO-Bold",
  rankAvatarBorderColor: "#FFFC81",

  // ─── 榜单奖励弹窗 ─────────────────────────────────────────────────────────
  rankRewardDialogMaskColor: "rgba(0, 0, 0, 0.65)",
  rankRewardSubTitleBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781090542436_c2f536ea.png",
  rankRewardDialogBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089614304_19885e82.png",
  rankRewardDialogTitleBg: "",
  rankRewardDialogTitleColor: "#FFFFFF",
  rankRewardDialogTitleFontFamily: "PingFang SC",
  rankRewardTierTextColor: "#FFFFFF",
  rankRewardArrowBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089612870_138c27d4.png",
  rankRewardArrowBtnActive:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089611799_8c36f13e.png",
  rankRewardItemBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089615285_b8c76975.png",
  rankRewardCoinIcon:
    "https://scdn.aoda.live/source/web_resource/web_resource_1762481357284_9ef23907.png",
  rankRewardRewardNameColor: "#FFFFFF",
  rankRewardBadgeTextColor: "#7E4801",

  // ─── Tips 对照表弹窗 ─────────────────────────────────────────────────────
  tipsDialogMaskColor: "rgba(0, 0, 0, 0.65)",
  tipsDialogBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089614304_19885e82.png",
  tipsDialogTableHeaderBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781090167446_1ce3704e.png",
  tipsDialogTitleColor: "#FFFFFF",
  tipsDialogTitleFontFamily: "PingFang SC",
  tipsDialogHeaderColor: "#FFFFFF",
  tipsDialogTextColor: "#FFFFFF",
  tipsDialogRowBorderColor: "rgba(255, 255, 255, 0.3)",
  tipsDialogFontFamily: "PingFang SC",

  // ─── 砸蛋中奖弹窗 ─────────────────────────────────────────────────────────
  smashWinDialogMaskColor: "rgba(0, 0, 0, 0.65)",
  smashWinDialogBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781089614304_19885e82.png",
  smashWinDialogBadgeBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781090542436_c2f536ea.png",
  smashWinDialogTitleColor: "#FFFFFF",
  smashWinDialogTitleFontFamily: "PingFang SC",
  smashWinDialogBadgeColor: "#FFFFFF",
  smashWinDialogBadgeFontFamily: "D-DIN-PRO-Bold",
  smashWinDialogSummaryColor: "#FFFFFF",
  smashWinDialogSummaryFontFamily: "PingFang SC",

  // ─── 活动规则弹窗 ─────────────────────────────────────────────────────────
  ruleDialogMaskColor: "rgba(0, 0, 0, 0.65)",
  ruleDialogBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781091371668_44757710.png",
  ruleDialogTitleColor: "#FFFFFF",
  ruleDialogTitleFontFamily: "PingFang SC",
  ruleDialogSectionTitleColor: "#FFFFFF",
  ruleDialogTextColor: "#FFFFFF",
  ruleDialogFontFamily: "PingFang SC",

  // ─── 状态弹窗（关闭/emoji 为公共资源）────────────────────────────────────
  dialogBg:
    "https://scdn.aoda.live/source/web_resource/web_resource_1781093833320_08751b23.png",
  dialogCloseBtn:
    "https://scdn.aoda.live/source/web_resource/web_resource_1762481366811_9ff53982.png",
  moodStart:
    "https://scdn.aoda.live/source/web_resource/web_resource_1762481369356_5f468c6a.png",
  moodEnd:
    "https://scdn.aoda.live/source/web_resource/web_resource_1762481370176_caa02b3c.png",
};

export function preloadSourceImages() {
  const urls = Object.values(source).filter(
    (v) => typeof v === "string" && /^https?:\/\//.test(v)
  );
  return Promise.all(
    urls.map(
      (url) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = () => resolve();
          img.src = url;
        })
    )
  );
}
