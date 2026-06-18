import type { Activity, ActivityEntity } from '@activity-platform/activity-domain'

export function activityEntityToDomain(entity: ActivityEntity): Activity {
  return {
    id: entity.id,
    activityKey: entity.activity_key,
    title: entity.title,
    status: entity.status,
    startTime: new Date(entity.start_time),
    endTime: new Date(entity.end_time),
    createdAt: new Date(entity.created_at),
    updatedAt: new Date(entity.updated_at),
  }
}

export function activityDomainToEntity(activity: Activity): ActivityEntity {
  return {
    id: activity.id,
    activity_key: activity.activityKey,
    title: activity.title,
    status: activity.status,
    start_time: activity.startTime.toISOString(),
    end_time: activity.endTime.toISOString(),
    created_at: activity.createdAt.toISOString(),
    updated_at: activity.updatedAt.toISOString(),
  }
}
