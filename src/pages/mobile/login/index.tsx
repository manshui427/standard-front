import { NavBar, Form, Input, Button } from 'antd-mobile';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAppDispatch } from '@/store/hooks';
import { setToken } from '@/store/slices/user';
import { login, type LoginParams } from '@/api/modules/user';

function MobileLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();

  const { isPending, mutate } = useMutation({
    mutationFn: (params: LoginParams) => login(params).then((res) => res.data),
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar>登录</NavBar>
      <Form
        layout="vertical"
        onFinish={(values) => mutate(values)}
        footer={
          <Button block color="primary" type="submit" loading={isPending}>
            登录
          </Button>
        }
        style={{ padding: 16 }}
      >
        <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input placeholder="请输入用户名" />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
          <Input type="password" placeholder="请输入密码" />
        </Form.Item>
      </Form>
    </div>
  );
}

export default MobileLogin;
