import { Navigate, Outlet } from 'react-router-dom';
import type { RouteConfig } from '@/types/router';
import PcHome from '@/pages/pc/home';
import Workbench from '@/pages/pc/workbench';
import Dashboard from '@/pages/pc/dashboard';
import Users from '@/pages/pc/users';
import Roles from '@/pages/pc/roles';
import MobileHome from '@/pages/mobile/home';

const routes: RouteConfig[] = [
  {
    path: '/pc',
    element: <Outlet />,
    children: [
      { index: true, element: <Navigate to="/pc/home/workbench" replace /> },
      {
        path: 'home',
        element: <PcHome />,
        children: [
          { index: true, element: <Navigate to="/pc/home/workbench" replace /> },
          { path: 'workbench', element: <Workbench /> },
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'users', element: <Users /> },
          { path: 'roles', element: <Roles /> },
        ],
      },
    ],
  },

  {
    path: '/mobile',
    element: <Outlet />,
    children: [
      { index: true, element: <Navigate to="/mobile/home" replace /> },
      {
        path: 'home',
        element: <MobileHome />,
      },
    ],
  },
];

export { routes };
