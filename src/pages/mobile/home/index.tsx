import { useState, Fragment } from 'react';
import type { ReactNode } from 'react';
import { NavBar, List, ActionSheet, Toast, SpinLoading } from 'antd-mobile';
import { UserOutlined, RightOutlined, DownOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { clearToken } from '@/store/slices/user';
import { getMenu, type MenuItem } from '@/api/modules/menu';
import { logout } from '@/api/modules/user';

function MobileHome() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const nickname = useAppSelector((s) => s.user.nickname);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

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
    mutationFn: () => logout().then((res) => res.data),
    onSuccess(data) {
      if (data.code === 1) {
        dispatch(clearToken());
        navigate('/?redirect=' + encodeURIComponent(location.pathname + location.search), { replace: true });
      }
    },
  });

  const showUserActions = () => {
    const handler = ActionSheet.show({
      actions: [{ text: '退出登录', key: 'logout', danger: true }],
      cancelText: '取消',
      onAction: (action) => {
        if (action.key === 'logout') logoutMutate();
        handler.close();
      },
    });
  };

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderMenu = (items: MenuItem[], level = 0): ReactNode[] => {
    return items.map((item) => {
      const hasChildren = !!item.children && item.children.length > 0;
      const isExpanded = expanded.has(item.id);
      const pad = 12 + level * 16;

      const arrow = hasChildren ? (
        isExpanded ? (
          <DownOutlined style={{ color: '#999' }} />
        ) : (
          <RightOutlined style={{ color: '#999' }} />
        )
      ) : (
        <RightOutlined style={{ color: '#ccc' }} />
      );

      if (hasChildren) {
        return (
          <Fragment key={item.id}>
            <List.Item onClick={() => toggleExpand(item.id)} extra={arrow} style={{ paddingLeft: pad }}>
              {item.name}
            </List.Item>
            {isExpanded && renderMenu(item.children!, level + 1)}
          </Fragment>
        );
      }

      return (
        <List.Item key={item.id} onClick={() => Toast.show({ content: `「${item.name}」功能开发中` })} extra={arrow} style={{ paddingLeft: pad }}>
          {item.name}
        </List.Item>
      );
    });
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#f6f8fa' }}>
      <NavBar
        style={{ background: '#fff', borderBottom: '1px solid #eaecef' }}
        right={
          <div onClick={showUserActions} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: '#0969da',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <UserOutlined style={{ color: '#fff', fontSize: 16 }} />
            </div>
            <span style={{ fontSize: 14, color: '#1f2328' }}>{nickname ?? '用户'}</span>
          </div>
        }
      >
        {import.meta.env.VITE_APP_TITLE}
      </NavBar>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {menuLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 48 }}>
            <SpinLoading />
          </div>
        ) : menuData && menuData.length > 0 ? (
          <List header="功能菜单">{renderMenu(menuData)}</List>
        ) : (
          <div style={{ textAlign: 'center', color: '#999', paddingTop: 48 }}>暂无菜单</div>
        )}
      </div>
    </div>
  );
}

export default MobileHome;
