import { useAppSelector } from '@/store/hooks';
import { Card } from 'antd';

function Workbench() {
  const nickname = useAppSelector((s) => s.user.nickname);

  return (
    <Card title="用户管理" style={{ height: '100%', borderRadius: 0 }}>
      <p>这是用户管理页面{nickname}</p>
    </Card>
  );
}

export default Workbench;
