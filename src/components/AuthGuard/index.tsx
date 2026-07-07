import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAppSelector } from '@/store/hooks';

interface AuthGuardProps {
  children: ReactNode;
  permission?: string | string[];
}

function hasPermission(userPerms: string[], required?: string | string[]): boolean {
  if (!required) return true;
  const requiredList = Array.isArray(required) ? required : [required];
  return requiredList.some((p) => userPerms.includes(p));
}

function AuthGuard({ children, permission }: AuthGuardProps) {
  const location = useLocation();
  const { token, permissions } = useAppSelector((s) => s.user);

  if (!token) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/?redirect=${redirect}`} replace />;
  }

  if (!hasPermission(permissions, permission)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}

export default AuthGuard;
