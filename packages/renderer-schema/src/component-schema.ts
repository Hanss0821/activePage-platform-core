export type ActivityComponentSchema =
  | HeroBannerSchema
  | MainTabSchema
  | RewardListSchema
  | DrawPanelSchema
  | RankListSchema
  | RuleDialogSchema
  | StatusDialogSchema
  | ScrollNoticeSchema

export interface BaseComponentSchema<TType extends string, TProps> {
  id: string
  type: TType
  props: TProps
}

export type HeroBannerSchema = BaseComponentSchema<
  'hero_banner',
  {
    bgKey: string
    titleKey?: string
    showCountdown: boolean
    showDate: boolean
  }
>

export type MainTabSchema = BaseComponentSchema<
  'main_tab',
  {
    tabs: Array<{ key: string; labelKey: string }>
    defaultActiveKey: string
  }
>

export type RewardListSchema = BaseComponentSchema<
  'reward_list',
  {
    sourceKey: string
    itemSize: 'sm' | 'md' | 'rank'
  }
>

export type DrawPanelSchema = BaseComponentSchema<
  'draw_panel',
  {
    drawTypes: Array<1 | 10>
    costItemKey: string
    rewardPoolKey: string
    recordEnabled: boolean
  }
>

export type RankListSchema = BaseComponentSchema<
  'rank_list',
  {
    loadMode: 'slice-full' | 'page-api'
    scoreField: string
    rewardConfigKey: string
  }
>

export type RuleDialogSchema = BaseComponentSchema<
  'rule_dialog',
  {
    titleKey: string
    contentKey: string
  }
>

export type StatusDialogSchema = BaseComponentSchema<
  'status_dialog',
  {
    enabled: boolean
  }
>

export type ScrollNoticeSchema = BaseComponentSchema<
  'scroll_notice',
  {
    sourceKey: string
    intervalMs: number
  }
>
