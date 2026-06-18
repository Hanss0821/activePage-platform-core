import type { ActivityRuntimeConfigResponse, ApiResponse, ActivityErrorCode } from '@activity-platform/contracts'

export interface ActivityRuntimeClient {
  getRuntimeConfig(activityKey: string): Promise<ApiResponse<ActivityRuntimeConfigResponse, ActivityErrorCode>>
}
