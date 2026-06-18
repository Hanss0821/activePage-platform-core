export interface AppErrorShape<TCode extends string = string> {
  code: TCode
  message: string
}
