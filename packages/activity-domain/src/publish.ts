import type { ActivityErrorCode, PublishValidationIssue } from '@activity-platform/contracts'
import type { Activity, ActivityDraft } from './activity.js'
import { canPublish } from './activity.js'

export interface PublishActivityCommand {
  activityId: string
  operatorId: string
}

export interface PublishVersion {
  activityId: string
  version: number
  runtimeConfig: unknown
  publishedAt: Date
  publishedBy: string
}

export type PublishActivityFailure =
  | {
      ok: false
      code: Extract<ActivityErrorCode, 'ACTIVITY_NOT_FOUND' | 'INVALID_ACTIVITY_STATUS'>
      message: string
    }
  | {
      ok: false
      code: 'INVALID_ACTIVITY_SCHEMA'
      message: string
      issues: PublishValidationIssue[]
    }

export interface PublishActivitySuccess {
  ok: true
  activity: Activity
  version: PublishVersion
}

export type PublishActivityResult = PublishActivitySuccess | PublishActivityFailure

export function validatePublishReady(draft: ActivityDraft): PublishValidationIssue[] {
  const issues: PublishValidationIssue[] = []

  if (!draft.schema) {
    issues.push({
      code: 'INVALID_ACTIVITY_SCHEMA',
      path: 'schema',
      message: 'Activity schema is required before publish.',
    })
  }

  if (!draft.skin.heroBg) {
    issues.push({
      code: 'MISSING_REQUIRED_ASSET',
      path: 'skin.heroBg',
      message: 'Hero background asset is required before publish.',
    })
  }

  if (!draft.lang.en || Object.keys(draft.lang.en).length === 0) {
    issues.push({
      code: 'MISSING_LANG_KEY',
      path: 'lang.en',
      message: 'English language entries are required before publish.',
    })
  }

  return issues
}

export function publishActivityDomain(
  activity: Activity,
  draft: ActivityDraft,
  command: PublishActivityCommand,
  nextVersion: number,
  now: Date
): PublishActivityResult {
  if (!canPublish(activity)) {
    return {
      ok: false,
      code: 'INVALID_ACTIVITY_STATUS',
      message: `Activity cannot be published from status ${activity.status}.`,
    }
  }

  const issues = validatePublishReady(draft)
  if (issues.length > 0) {
    return {
      ok: false,
      code: 'INVALID_ACTIVITY_SCHEMA',
      message: 'Activity draft is not ready to publish.',
      issues,
    }
  }

  return {
    ok: true,
    activity: {
      ...activity,
      status: 'published',
      updatedAt: now,
    },
    version: {
      activityId: activity.id,
      version: nextVersion,
      runtimeConfig: {
        activityKey: activity.activityKey,
        schema: draft.schema,
        skin: draft.skin,
        lang: draft.lang,
        businessConfig: draft.businessConfig,
      },
      publishedAt: now,
      publishedBy: command.operatorId,
    },
  }
}
