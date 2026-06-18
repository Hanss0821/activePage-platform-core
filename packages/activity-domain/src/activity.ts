import type { ActivityStatus } from '@activity-platform/contracts'

export interface ActivityDraft {
  activityId: string
  schema: unknown
  skin: Record<string, string>
  lang: Record<string, Record<string, string>>
  businessConfig: unknown
  updatedAt: Date
  updatedBy: string
}

export interface Activity {
  id: string
  activityKey: string
  title: string
  status: ActivityStatus
  startTime: Date
  endTime: Date
  createdAt: Date
  updatedAt: Date
}

export interface ActivityEntity {
  id: string
  activity_key: string
  title: string
  status: ActivityStatus
  start_time: string
  end_time: string
  created_at: string
  updated_at: string
}

export function canPublish(activity: Activity): boolean {
  return activity.status === 'draft'
}

export function canOffline(activity: Activity): boolean {
  return activity.status === 'published'
}

export function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${JSON.stringify(value)}`)
}
