import { http, HttpResponse, delay } from 'msw';

export default [
  http.post('/api/user/login', async ({ request }) => {
    await delay(500);
    const body = new URLSearchParams(await request.text());
    const username = body.get('username');

    if (username === 'admin') {
      return HttpResponse.json({
        code: 1,
        result: { token: 'mock-token-admin', permissions: ['user:read', 'user:write'], nickname: '管理员' },
      });
    }

    return HttpResponse.json({
      code: 0,
      msg: '用户名或密码错误',
    });
  }),

  http.post('/api/user/logout', async () => {
    await delay(200);
    return HttpResponse.json({ code: 1 });
  }),
];
