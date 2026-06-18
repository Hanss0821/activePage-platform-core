import type { ActivityErrorCode } from '@activity-platform/contracts'

export class ActivityAppError extends Error {
  constructor(
    readonly code: ActivityErrorCode,
    message: string
  ) {
    super(message)
    this.name = 'ActivityAppError'
  }
}
