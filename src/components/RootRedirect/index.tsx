import { Navigate, useSearchParams } from 'react-router-dom';
import { useIsPc } from '@/utils/device';
import { useAppSelector } from '@/store/hooks';

function RootRedirect() {
  const isPc = useIsPc();
  const token = useAppSelector((s) => s.user.token);
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect');

  if (token) {
    return <Navigate to={isPc ? '/pc/home' : '/mobile/home'} replace />;
  }

  const target = redirect ? `/login?redirect=${redirect}` : '/login';
  return <Navigate to={target} replace />;
}

export default RootRedirect;
