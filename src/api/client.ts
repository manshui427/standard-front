import axios from 'axios';
import type { AxiosPromise, InternalAxiosRequestConfig } from 'axios';
import qs from 'qs';
import { message, Modal } from 'antd';
import { Toast, Dialog } from 'antd-mobile';
import { store } from '@/store';
import { clearToken } from '@/store/slices/user';
import { matchPc } from '@/utils/device';

let errorShowing = false;
let errorTimer: ReturnType<typeof setTimeout> | null = null;
let sessionShowing = false;

const client = axios.create({
  baseURL: import.meta.env.VITE_APP_API_BASE_URL,
  timeout: 3000,
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  withXSRFToken: false,
  transformRequest: [
    (data) => {
      if (data instanceof FormData) return data;
      return qs.stringify(data);
    },
  ],
});

function generateNonce(): string {
  return Math.random().toString(36).substring(2, 15);
}

client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = store.getState().user.token;
  const nonce = generateNonce();
  const t = Date.now();

  if (config.data instanceof FormData) {
    if (token) config.data.append('_token', token);
    config.data.append('_t', String(t));
    config.data.append('_nonce', nonce);
    return config;
  }

  if (config.method === 'get') {
    config.params = config.params ?? {};
    if (token) config.params._token = token;
    config.params._t = t;
    config.params._nonce = nonce;
    return config;
  }

  const data = config.data ?? {};
  if (token) {
    data._token = token;
  }
  data._t = t;
  data._nonce = nonce;
  config.data = data;

  return config;
});

client.interceptors.response.use(
  (res) => {
    const data = res.data as { code?: number; msg?: string } | undefined;
    if (data && data.code !== undefined && data.code !== 1) {
      if (data.code === 2) {
        store.dispatch(clearToken());
        showSessionExpired(data.msg ?? '登录已失效，请重新登录');
      } else {
        showError(data.msg ?? '未知错误');
      }
    }
    return res;
  },
  (err) => {
    if (err.response?.status === 401) {
      store.dispatch(clearToken());
    }
    showError(err.message ?? '网络错误');
    return Promise.reject(err);
  },
);

export function getRequest<T = unknown>(url: string, params?: Record<string, unknown>): AxiosPromise<T> {
  return client.get(url, { params });
}

export function postRequest<T = unknown>(url: string, params?: Record<string, unknown>): AxiosPromise<T> {
  return client.post(url, params ?? {});
}

export function putRequest<T = unknown>(url: string, params?: Record<string, unknown>): AxiosPromise<T> {
  return client.put(url, params ?? {});
}

export function deleteRequest<T = unknown>(url: string, params?: Record<string, unknown>): AxiosPromise<T> {
  return client.delete(url, { data: params ?? {} });
}

export function uploadRequest<T = unknown>(url: string, formData: FormData): AxiosPromise<T> {
  return client.post(url, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}

export function downloadRequest(url: string, params?: Record<string, unknown>): AxiosPromise<Blob> {
  return client.post(url, params ?? {}, { responseType: 'blob' });
}

export default client;

function showError(msg: string) {
  if (errorShowing) return;
  errorShowing = true;
  if (matchPc()) {
    message.error(msg);
  } else {
    Toast.show({ icon: 'fail', content: msg });
  }
  if (errorTimer) clearTimeout(errorTimer);
  errorTimer = setTimeout(() => {
    errorShowing = false;
    errorTimer = null;
  }, 1500);
}

function showSessionExpired(msg: string) {
  if (sessionShowing) return;
  sessionShowing = true;
  const redirectToRoot = () => {
    sessionShowing = false;
    const currentPath = window.location.hash.replace(/^#/, '') || '/';
    window.location.hash = `#/?redirect=${encodeURIComponent(currentPath)}`;
  };
  if (matchPc()) {
    Modal.confirm({
      title: '登录已失效',
      content: msg,
      okText: '重新登录',
      onOk: redirectToRoot,
      afterClose: () => {
        sessionShowing = false;
      },
    });
  } else {
    Dialog.confirm({
      content: msg,
      confirmText: '重新登录',
      onConfirm: redirectToRoot,
      onClose: () => {
        sessionShowing = false;
      },
    });
  }
}
