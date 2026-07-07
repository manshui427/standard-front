export interface ReturnVal<T = unknown> {
  code: number;
  msg?: string;
  result?: T;
  sysTime?: number;
}
