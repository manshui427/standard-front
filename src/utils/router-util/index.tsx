import type { RouteObject } from 'react-router';
import type { RouteConfig } from '@/types/router';
import AuthGuard from '@/components/AuthGuard';

function joinPath(parent: string, child: string): string {
  if (child.startsWith('/')) return child.replace(/\/+$/, '') || '/';
  const joined = `${parent}/${child}`.replace(/\/+/g, '/');
  return joined.replace(/\/+$/, '') || '/';
}

function collectPaths(routes: RouteObject[], parentPath = ''): string[] {
  const paths: string[] = [];
  for (const r of routes) {
    if (r.path) {
      const full = joinPath(parentPath, r.path);
      paths.push(full);
      if (r.children) paths.push(...collectPaths(r.children, full));
    } else if (r.children) {
      paths.push(...collectPaths(r.children, parentPath));
    }
  }
  return paths;
}

export function checkDuplicateRoutes(routeList: RouteObject[]) {
  const paths = collectPaths(routeList);
  const seen = new Map<string, number>();
  paths.forEach((p) => seen.set(p, (seen.get(p) ?? 0) + 1));
  const dupes = [...seen.entries()].filter(([, count]) => count > 1);

  if (dupes.length > 0) {
    const msg = `[路由重复检测] 发现重复的路由路径:\n${dupes.map(([p]) => `  - ${p}`).join('\n')}`;
    if (import.meta.env.DEV) {
      throw new Error(msg);
    }
    console.error(msg);
  }
}

export function processMeta(routes: RouteConfig[]): RouteObject[] {
  return routes.map(({ meta, children, ...rest }) => {
    const route: RouteObject = { ...rest };

    const requiresAuth = meta?.requiresAuth ?? true;

    if (requiresAuth) {
      route.element = <AuthGuard permission={meta?.permission}>{route.element}</AuthGuard>;
    }

    if (children) {
      route.children = processMeta(children);
    }

    return route;
  });
}

export function filterRoutesByDevice(routes: RouteConfig[]): RouteConfig[] {
  const enablePc = import.meta.env.VITE_APP_ENABLE_PC === 'true';
  const enableMobile = import.meta.env.VITE_APP_ENABLE_MOBILE === 'true';

  return routes.filter((route) => {
    if (route.path?.startsWith('/pc')) return enablePc;
    if (route.path?.startsWith('/mobile')) return enableMobile;
    return true;
  });
}
