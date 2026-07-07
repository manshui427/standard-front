import { logout } from '@/api/modules/user';
import { getMenu, type MenuItem } from '@/api/modules/menu';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearToken } from '@/store/slices/user';
import { addTab, removeTab, setCollapsed, setOpenKeys, clearTabs, type Tab } from '@/store/slices/tabs';
import {
  BarChartOutlined,
  BellOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MailOutlined,
  MenuFoldOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { MenuProps, TabsProps } from 'antd';
import { Col, Dropdown, Layout, Menu, Row, Space, Spin, Tabs } from 'antd';
import { Footer } from 'antd/es/layout/layout';
import { useEffect, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import styles from './index.module.scss';

const { Header, Sider, Content } = Layout;

const iconMap: Record<string, React.ReactNode> = {
  BarChartOutlined: <BarChartOutlined />,
  SettingOutlined: <SettingOutlined />,
  UserOutlined: <UserOutlined />,
  FileTextOutlined: <FileTextOutlined />,
  TeamOutlined: <TeamOutlined />,
  MailOutlined: <MailOutlined />,
};

const WORKBENCH_TAB: Tab = { key: 'workbench', label: '工作台', path: '/pc/home/workbench' };

function toAntdMenuItems(items: MenuItem[]): MenuProps['items'] {
  return items.map((item) => ({
    key: item.id,
    label: item.name,
    icon: item.icon ? iconMap[item.icon] : undefined,
    children: item.children?.map((child) => ({
      key: child.id,
      label: child.name,
    })),
  }));
}

function findMenuLeaf(items: MenuItem[], id: string): MenuItem | undefined {
  for (const item of items) {
    if (item.id === id && !item.children) return item;
    if (item.children) {
      const found = findMenuLeaf(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

function findMenuLeafByPath(items: MenuItem[], path: string): MenuItem | undefined {
  for (const item of items) {
    if (item.path === path) return item;
    if (item.children) {
      const found = findMenuLeafByPath(item.children, path);
      if (found) return found;
    }
  }
  return undefined;
}

function PcHome() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const nickname = useAppSelector((s) => s.user.nickname);
  const tabs = useAppSelector((s) => s.tabs.tabs);
  const collapsed = useAppSelector((s) => s.tabs.collapsed);
  const openKeys = useAppSelector((s) => s.tabs.openKeys);

  const { data: menuData, isPending: menuLoading } = useQuery<MenuItem[]>({
    queryKey: ['menu', 'list'],
    queryFn: async () => {
      const res = await getMenu();
      if (res.data.code === 1 && res.data.result) {
        return res.data.result;
      }
      throw new Error(res.data.msg ?? '获取菜单失败');
    },
  });

  const { mutate: logoutMutate } = useMutation({
    mutationFn: async () => {
      const res = await logout();
      return res.data;
    },
    onSuccess(data) {
      if (data.code === 1) {
        dispatch(clearToken());
        dispatch(clearTabs());
        navigate('/?redirect=' + encodeURIComponent(location.pathname + location.search), { replace: true });
      }
    },
  });

  const currentPath = location.pathname;

  useEffect(() => {
    if (!menuData || !currentPath || currentPath === '/pc/home/workbench') return;
  }, [menuData, currentPath]);

  const selectedKeys = useMemo(() => {
    if (!menuData || !currentPath || currentPath === '/pc/home/workbench') return [];
    const leaf = findMenuLeafByPath(menuData, currentPath);
    return leaf ? [leaf.id] : [];
  }, [menuData, currentPath]);

  const activeKey = useMemo(() => {
    if (!currentPath || currentPath === '/pc/home' || currentPath === '/pc/home/' || currentPath === '/pc/home/workbench') {
      return WORKBENCH_TAB.key;
    }
    if (!menuData) return WORKBENCH_TAB.key;
    const leaf = findMenuLeafByPath(menuData, currentPath);
    return leaf?.id ?? WORKBENCH_TAB.key;
  }, [menuData, currentPath]);

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    if (!menuData) return;
    const leaf = findMenuLeaf(menuData, e.key);
    if (!leaf || !leaf.path) return;

    const tab: Tab = { key: leaf.id, label: leaf.name, path: leaf.path };
    dispatch(addTab(tab));
    navigate(leaf.path);
  };

  const handleTabChange = (key: string) => {
    const tab = tabs.find((t) => t.key === key);
    if (tab) {
      navigate(tab.path);
    }
  };

  const handleTabClose = (targetKey: string) => {
    if (targetKey === WORKBENCH_TAB.key) return;
    dispatch(removeTab(targetKey));
    if (activeKey === targetKey) {
      const newTabs = tabs.filter((t) => t.key !== targetKey);
      const next = newTabs[newTabs.length - 1];
      navigate(next.path);
    }
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'logout',
      label: (
        <span>
          <LogoutOutlined />
          退出登录
        </span>
      ),
      onClick: () => logoutMutate(),
    },
  ];

  const tabItems: TabsProps['items'] = tabs.map((t) => ({
    key: t.key,
    label: t.label,
    closable: t.key !== WORKBENCH_TAB.key,
  }));

  if (menuLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Layout className={styles.container}>
      <Header className={styles.header}>
        <Row>
          <Col span={12} className={styles.headerLeft}>
            <Space size={24} align="center">
              <MenuFoldOutlined rotate={collapsed ? 180 : 0} onClick={() => dispatch(setCollapsed(!collapsed))} className={styles.menuIcon} />
              <span>{import.meta.env.VITE_APP_TITLE}</span>
            </Space>
          </Col>
          <Col span={12} className={styles.headerRight}>
            <Space size={24} align="center">
              <BellOutlined className={styles.menuIconRight} />
              <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight" arrow>
                <span className={styles.userDropdown}>{nickname ?? '用户'}</span>
              </Dropdown>
            </Space>
          </Col>
        </Row>
      </Header>
      <Layout>
        <Sider className={styles.sider} theme="light" trigger={null} collapsible={true} reverseArrow={true} collapsed={collapsed}>
          <Menu
            mode="inline"
            theme="light"
            inlineCollapsed={collapsed}
            selectedKeys={selectedKeys}
            openKeys={collapsed ? [] : openKeys}
            onOpenChange={(keys) => dispatch(setOpenKeys(keys))}
            onClick={handleMenuClick}
            items={menuData ? toAntdMenuItems(menuData) : []}
          />
        </Sider>
        <Layout>
          <Content className={styles.content}>
            <Tabs
              className={styles.tabs}
              type="editable-card"
              hideAdd
              activeKey={activeKey}
              onChange={handleTabChange}
              onEdit={(key, action) => action === 'remove' && handleTabClose(key as string)}
              items={tabItems}
              tabBarGutter={0}
            />
            <div className={styles.contentBody}>
              <Outlet />
            </div>
          </Content>
          <Footer className={styles.footer}>Ant Design © Created by Ant UED</Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}

export default PcHome;
