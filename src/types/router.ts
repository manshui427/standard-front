import type { RouteObject } from 'react-router';

export interface RouteConfig extends Omit<RouteObject, 'children'> {
  meta?: {
    requiresAuth?: boolean;
    permission?: string | string[];
  };
  children?: RouteConfig[];
}
