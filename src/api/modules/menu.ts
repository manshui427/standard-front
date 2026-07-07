import { postRequest } from '@/api/client';
import { type ReturnVal } from '@/api/public';
import type { AxiosPromise } from 'axios';

class urlDefine {
  static list = '/api/menu/list';
}

export interface MenuItem {
  id: string;
  name: string;
  icon?: string;
  children?: MenuItem[];
  path?: string;
}

export function getMenu(): AxiosPromise<ReturnVal<MenuItem[]>> {
  return postRequest(urlDefine.list);
}
