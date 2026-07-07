import { Result, Button } from 'antd';
import { NavBar, Button as MobileButton } from 'antd-mobile';
import { useNavigate } from 'react-router-dom';
import { useIsPc } from '@/utils/device';

function NotFound() {
  const isPc = useIsPc();
  const navigate = useNavigate();

  if (isPc) {
    return (
      <Result
        status="404"
        title="404"
        subTitle="抱歉，您访问的页面不存在。"
        extra={
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        }
      />
    );
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar>404</NavBar>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          padding: 24,
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 600, color: '#999' }}>404</div>
        <div style={{ color: '#999', textAlign: 'center' }}>抱歉，您访问的页面不存在。</div>
        <MobileButton color="primary" onClick={() => navigate('/')}>
          返回首页
        </MobileButton>
      </div>
    </div>
  );
}

export default NotFound;
