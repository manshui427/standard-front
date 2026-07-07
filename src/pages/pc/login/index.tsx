import { Button, Card, Input, Form } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAppDispatch } from '@/store/hooks';
import { setToken } from '@/store/slices/user';
import { login, type LoginParams } from '@/api/modules/user';

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();

  const { isPending, mutate } = useMutation({
    mutationFn: async (params: LoginParams) => {
      const response = await login(params);
      return response.data;
    },
    onSuccess(data) {
      if (data.code === 1 && data.result) {
        dispatch(
          setToken({
            token: data.result.token,
            permissions: data.result.permissions,
            nickname: data.result.nickname,
          }),
        );
        const redirect = searchParams.get('redirect');
        navigate(redirect || '/', { replace: true });
      }
    },
  });

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f0f2f5',
      }}
    >
      <Card title="登录" style={{ width: 360 }}>
        <Form onFinish={(values) => mutate(values)} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" block htmlType="submit" loading={isPending}>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default Login;
