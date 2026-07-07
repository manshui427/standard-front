# Standard Front

基于 React 19 + Vite 8 构建的企业级中后台前端脚手架，同时支持 PC 端（Ant Design 6）和移动端（Ant Design Mobile 5），通过环境变量按需启用，共享统一的认证、路由与状态管理体系。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 |
| 构建工具 | Vite 8 |
| 路由 | react-router-dom 7（HashRouter） |
| PC UI | Ant Design 6 + @ant-design/icons 6 |
| 移动端 UI | Ant Design Mobile 5 |
| 状态管理 | Redux Toolkit 2 + redux-persist（sessionStorage） |
| 数据请求 | Axios + @tanstack/react-query 5 |
| Mock | MSW 2（仅开发环境） |
| 样式 | SCSS + CSS Modules |
| 代码规范 | ESLint 10 + Prettier 3 |
| 语言 | TypeScript 6 |

## 项目结构

```
src/
├── api/                  # API 请求层
│   ├── client.ts         # Axios 实例，拦截器（自动附加 token、错误处理、会话过期提示）
│   ├── public.ts         # 通用响应类型 ReturnVal<T>
│   └── modules/          # 按业务模块拆分的 API（user、menu ...）
├── components/           # 公共组件
│   ├── AuthGuard/        # 路由权限守卫（token 校验 + 权限校验）
│   └── RootRedirect/     # 根路径分发（按设备和登录态跳转）
├── mocks/                # MSW Mock 数据（仅 dev 模式生效）
│   ├── browser.ts        # Service Worker 注册入口
│   └── handlers/         # 按模块拆分的 Mock Handler（user、menu ...）
├── pages/                # 页面组件
│   ├── index.tsx         # 应用入口，渲染 RouterProvider
│   ├── login/            # 登录入口（根据设备分发到 PC / Mobile 登录页）
│   ├── pc/               # PC 端页面（home 布局、workbench、dashboard、users、roles ...）
│   ├── mobile/           # 移动端页面（home、login ...）
│   └── error/            # 错误页（403、404）
├── router/               # 路由配置
│   ├── index.tsx         # 顶层路由注册 + processMeta 权限包装
│   └── msh/              # PC / Mobile 业务路由定义
├── store/                # Redux 状态管理
│   ├── index.ts          # Store 配置 + redux-persist（sessionStorage）
│   ├── hooks.ts          # 类型安全的 useAppSelector / useAppDispatch
│   └── slices/           # 按业务拆分的 Slice（user、tabs ...）
├── types/                # 全局类型定义（RouteConfig 等）
└── utils/
    ├── device/           # 设备检测（useIsPc / matchPc，断点 768px）
    └── router-util/      # 路由工具（processMeta 权限包装、重复路由检测、设备过滤）
```

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn
```

### 启动开发服务器

```bash
# 使用 mock 数据
npm run dev

# 连接后端服务（通过 proxy 转发到 localhost:3000）
npm run dev-ser
```

### 构建

```bash
npm run build        # 生产环境构建
npm run build-test   # 测试环境构建
```

## 环境配置

项目通过 `env/` 目录下的 `.env.{mode}` 文件管理多环境配置：

| 文件 | 用途 |
|------|------|
| `.env.dev` | 本地开发（Mock 模式） |
| `.env.ser` | 连接后端服务 |
| `.env.test` | 测试环境构建 |
| `.env.prod` | 生产环境构建 |

关键环境变量：

```ini
VITE_APP_TITLE=应用标题            # 显示在 Header / NavBar
VITE_APP_API_BASE_URL=/            # API 请求基础路径
VITE_APP_ENABLE_PC=true            # 是否启用 PC 端路由
VITE_APP_ENABLE_MOBILE=true        # 是否启用移动端路由
```

构建时 Vite 插件会校验 `VITE_APP_ENABLE_PC` 和 `VITE_APP_ENABLE_MOBILE`，至少需要开启一个，否则构建报错。

## 核心架构

### 路由与权限

路由采用声明式配置，通过 `RouteConfig` 扩展 `meta` 字段：

```tsx
{ path: '/dashboard', element: <Dashboard />, meta: { requiresAuth: true, permission: 'user:read' } }
```

`processMeta` 函数遍历路由树，对 `requiresAuth` 默认为 `true` 的路由自动包裹 `AuthGuard`。公开页面（`/`、`/login`、`/403`、`*`、`/pc`、`/mobile`）需显式声明 `requiresAuth: false`。

`AuthGuard` 执行两层校验：无 token 时重定向到登录页（携带 redirect 参数），有 token 但权限不足时跳转 403。

### 设备适配

通过 `react-responsive` 的 `useIsPc`（断点 768px）在登录页和根路径分发组件：登录页渲染对应的 PC / Mobile 版本，根路径根据登录态和设备类型跳转到 `/pc/home` 或 `/mobile/home`。

### 状态持久化

使用 `redux-persist` 将 `user`（token、权限、昵称）和 `tabs`（标签页、侧边栏折叠、菜单展开状态）持久化到 sessionStorage，刷新页面后自动恢复。退出登录时调用 `clearToken` + `clearTabs` 重置状态。

### API 层

基于 Axios 封装的统一请求客户端，内置拦截器自动完成：请求体序列化（qs）、token 注入、会话过期（code=2 或 401）自动弹窗提示并跳转登录、错误信息防抖展示。开发环境通过 MSW Service Worker 拦截请求返回 Mock 数据。

### PC 端布局

PC 端采用经典三栏布局：顶部 Header（标题 + 消息通知 + 用户下拉菜单）、左侧可折叠 Sider（动态菜单）、右侧 Content（Tab 标签页 + Outlet 内容区）。Tab 和菜单选中状态由 URL 路径驱动，关闭标签页时自动切换到相邻标签。
