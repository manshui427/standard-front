import type { RouteObject } from 'react-router';
import type { RouteConfig } from '@/types/router';
import { routes as msh } from '@/router/msh';
import { checkDuplicateRoutes, processMeta, filterRoutesByDevice } from '@/utils/router-util';
import RootRedirect from '@/components/RootRedirect';
import Login from '@/pages/login';
import Forbidden from '@/pages/error/403';
import NotFound from '@/pages/error/404';

const routes: RouteConfig[] = [
  { path: '/', element: <RootRedirect />, meta: { requiresAuth: false } },
  { path: '/login', element: <Login />, meta: { requiresAuth: false } },
  { path: '/403', element: <Forbidden />, meta: { requiresAuth: false } },
  { path: '*', element: <NotFound />, meta: { requiresAuth: false } },
];

routes.push(...filterRoutesByDevice(msh));

checkDuplicateRoutes(routes as RouteObject[]);

export default processMeta(routes);
