import type { ActivityErrorCode } from './error.contract.js'

export type ActivityStatus = 'draft' | 'published' | 'offline'

export type ActivityRuntimeStatus = 'not_started' | 'active' | 'ended' | 'offline'

export interface CreateActivityRequest {
  activityKey: string
  title: string
  startTime: string
  endTime: string
  operatorId: string
}

export interface UpdateActivityDraftRequest {
  activityId: string
  operatorId: string
  schema: unknown
  skin: Record<string, string>
  lang: Record<string, Record<string, string>>
  businessConfig: unknown
}

export interface PublishActivityRequest {
  activityId: string
  operatorId: string
}

export interface OfflineActivityRequest {
  activityId: string
  operatorId: string
}

export interface ActivityResponse {
  id: string
  activityKey: string
  title: string
  status: ActivityStatus
  startTime: string
  endTime: string
  createdAt: string
  updatedAt: string
}

export interface PublishActivityResponse {
  activity: ActivityResponse
  version: number
  publishedAt: string
}

export interface ActivityRuntimeConfigResponse {
  activityKey: string
  status: ActivityRuntimeStatus
  startTime: string
  endTime: string
  nowTime: string
  version: number
  skin: Record<string, string>
  lang: Record<string, string>
  components: unknown[]
  businessConfig: unknown
}

export interface PublishValidationIssue {
  code: Extract<
    ActivityErrorCode,
    'INVALID_ACTIVITY_SCHEMA' | 'MISSING_REQUIRED_ASSET' | 'MISSING_LANG_KEY'
  >
  path: string
  message: string
}
