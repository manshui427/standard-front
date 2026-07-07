import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Tab {
  key: string;
  label: string;
  path: string;
}

const WORKBENCH_TAB: Tab = { key: 'workbench', label: '工作台', path: '/pc/home/workbench' };

interface TabsState {
  tabs: Tab[];
  collapsed: boolean;
  openKeys: string[];
}

const initialState: TabsState = {
  tabs: [WORKBENCH_TAB],
  collapsed: false,
  openKeys: [],
};

const tabsSlice = createSlice({
  name: 'tabs',
  initialState,
  reducers: {
    setTabs(state, action: PayloadAction<Tab[]>) {
      state.tabs = action.payload;
    },
    addTab(state, action: PayloadAction<Tab>) {
      if (!state.tabs.some((t) => t.key === action.payload.key)) {
        state.tabs.push(action.payload);
      }
    },
    removeTab(state, action: PayloadAction<string>) {
      if (action.payload === WORKBENCH_TAB.key) return;
      state.tabs = state.tabs.filter((t) => t.key !== action.payload);
    },
    setCollapsed(state, action: PayloadAction<boolean>) {
      state.collapsed = action.payload;
    },
    setOpenKeys(state, action: PayloadAction<string[]>) {
      state.openKeys = action.payload;
    },
    clearTabs(state) {
      state.tabs = [WORKBENCH_TAB];
      state.collapsed = false;
      state.openKeys = [];
    },
  },
});

export const { setTabs, addTab, removeTab, setCollapsed, setOpenKeys, clearTabs } = tabsSlice.actions;
export default tabsSlice.reducer;
