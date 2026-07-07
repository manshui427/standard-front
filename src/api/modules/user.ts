import { postRequest } from '@/api/client';
import { type ReturnVal } from '@/api/public';
import type { AxiosPromise } from 'axios';

class urlDefine {
  static login = '/api/user/login';
  static logout = '/api/user/logout';
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  token: string;
  permissions: string[];
  nickname: string;
}

export function login(params: LoginParams): AxiosPromise<ReturnVal<LoginResult>> {
  return postRequest(urlDefine.login, params as unknown as Record<string, unknown>);
}

export function logout(): AxiosPromise<ReturnVal<null>> {
  return postRequest(urlDefine.logout);
}
