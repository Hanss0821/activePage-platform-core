import type { PublishActivityCommand } from '@activity-platform/activity-domain'
import { publishActivityDomain } from '@activity-platform/activity-domain'
import type { PublishActivityResponse } from '@activity-platform/contracts'
import type { ActivityRepository } from './activity.repository.js'
import { ActivityAppError } from './activity.errors.js'

export class ActivityService {
  constructor(private readonly repository: ActivityRepository) {}

  async publishActivity(command: PublishActivityCommand): Promise<PublishActivityResponse> {
    const activity = await this.repository.findById(command.activityId)
    if (!activity) {
      throw new ActivityAppError('ACTIVITY_NOT_FOUND', 'Activity was not found.')
    }

    const draft = await this.repository.findDraftByActivityId(command.activityId)
    if (!draft) {
      throw new ActivityAppError('INVALID_ACTIVITY_SCHEMA', 'Activity draft was not found.')
    }

    const now = new Date()
    const result = publishActivityDomain(activity, draft, command, 1, now)

    if (!result.ok) {
      throw new ActivityAppError(result.code, result.message)
    }

    await this.repository.save(result.activity)

    return {
      activity: {
        id: result.activity.id,
        activityKey: result.activity.activityKey,
        title: result.activity.title,
        status: result.activity.status,
        startTime: result.activity.startTime.toISOString(),
        endTime: result.activity.endTime.toISOString(),
        createdAt: result.activity.createdAt.toISOString(),
        updatedAt: result.activity.updatedAt.toISOString(),
      },
      version: result.version.version,
      publishedAt: result.version.publishedAt.toISOString(),
    }
  }
}
