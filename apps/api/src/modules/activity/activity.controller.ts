import type { PublishActivityRequest, PublishActivityResponse } from '@activity-platform/contracts'
import type { ActivityService } from './activity.service.js'

export class ActivityController {
  constructor(private readonly service: ActivityService) {}

  async publishActivity(input: PublishActivityRequest): Promise<PublishActivityResponse> {
    return this.service.publishActivity({
      activityId: input.activityId,
      operatorId: input.operatorId,
    })
  }
}
