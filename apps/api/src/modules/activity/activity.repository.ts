import type { Activity, ActivityDraft } from '@activity-platform/activity-domain'

export interface ActivityRepository {
  findById(id: string): Promise<Activity | null>
  findDraftByActivityId(activityId: string): Promise<ActivityDraft | null>
  save(activity: Activity): Promise<void>
}
