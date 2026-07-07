import { useIsPc } from '@/utils/device';
import PcLogin from '@/pages/pc/login';
import MobileLogin from '@/pages/mobile/login';

function Login() {
  const isPc = useIsPc();
  return isPc ? <PcLogin /> : <MobileLogin />;
}

export default Login;
