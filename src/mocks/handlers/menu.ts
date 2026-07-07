import { http, HttpResponse, delay } from 'msw';

export default [
  http.post('/api/menu/list', async () => {
    await delay(300);
    return HttpResponse.json({
      code: 1,
      result: [
        {
          id: 'data',
          name: '数据统计',
          icon: 'BarChartOutlined',
          children: [
            { id: 'dashboard', name: '概览', path: '/pc/home/dashboard' },
            { id: 'analytics', name: '分析报告', path: '/pc/home/analytics' },
            { id: 'realtime', name: '实时监控', path: '/pc/home/realtime' },
          ],
        },
        {
          id: 'users',
          name: '用户管理',
          icon: 'UserOutlined',
          children: [
            { id: 'userList', name: '用户列表', path: '/pc/home/users' },
            { id: 'userRoles', name: '角色权限', path: '/pc/home/roles' },
            { id: 'userLogs', name: '操作日志', path: '/pc/home/userLogs' },
          ],
        },
        {
          id: 'finance',
          name: '财务管理',
          icon: 'BarChartOutlined',
          children: [
            { id: 'articles', name: '文章管理', path: '/pc/home/articles' },
            { id: 'categories', name: '分类管理', path: '/pc/home/categories' },
            { id: 'comments', name: '评论管理', path: '/pc/home/comments' },
            { id: 'tags', name: '标签管理', path: '/pc/home/tags' },
            { id: 'daily', name: '日报', path: '/pc/home/daily' },
            { id: 'weekly', name: '周报', path: '/pc/home/weekly' },
            { id: 'monthly', name: '月报', path: '/pc/home/monthly' },
            { id: 'members', name: '成员管理', path: '/pc/home/members' },
            { id: 'tasks', name: '任务分配', path: '/pc/home/tasks' },
            { id: 'projects', name: '项目管理', path: '/pc/home/projects' },
            { id: 'income', name: '收入统计', path: '/pc/home/income' },
            { id: 'expense', name: '支出统计', path: '/pc/home/expense' },
            { id: 'invoices', name: '发票管理', path: '/pc/home/invoices' },
            { id: 'budget', name: '预算管理', path: '/pc/home/budget' },
            { id: 'general', name: '通用设置', path: '/pc/home/general' },
            { id: 'security', name: '安全设置', path: '/pc/home/security' },
            { id: 'notification', name: '通知设置', path: '/pc/home/notification' },
            { id: 'about', name: '关于系统', path: '/pc/home/about' },
            { id: 'inbox', name: '收件箱', path: '/pc/home/inbox' },
            { id: 'sent', name: '已发送', path: '/pc/home/sent' },
            { id: 'drafts', name: '草稿箱', path: '/pc/home/drafts' },
          ],
        },
      ],
    });
  }),
];
