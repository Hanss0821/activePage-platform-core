export type ActivityErrorCode =
  | 'ACTIVITY_NOT_FOUND'
  | 'ACTIVITY_ALREADY_PUBLISHED'
  | 'ACTIVITY_NOT_PUBLISHED'
  | 'ACTIVITY_ALREADY_OFFLINE'
  | 'INVALID_ACTIVITY_STATUS'
  | 'INVALID_ACTIVITY_SCHEMA'
  | 'MISSING_REQUIRED_ASSET'
  | 'MISSING_LANG_KEY'
  | 'PERMISSION_DENIED'

export interface ApiSuccess<T> {
  ok: true
  data: T
}

export interface ApiFailure<TCode extends string = string> {
  ok: false
  error: {
    code: TCode
    message: string
  }
}

export type ApiResponse<T, TCode extends string = string> = ApiSuccess<T> | ApiFailure<TCode>
