import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  token: string | null;
  permissions: string[];
  nickname: string | null;
}

const initialState: UserState = {
  token: null,
  permissions: [],
  nickname: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<{ token: string; permissions?: string[]; nickname?: string }>) {
      state.token = action.payload.token;
      if (action.payload.permissions) {
        state.permissions = action.payload.permissions;
      }
      if (action.payload.nickname) {
        state.nickname = action.payload.nickname;
      }
    },
    setPermissions(state, action: PayloadAction<string[]>) {
      state.permissions = action.payload;
    },
    clearToken(state) {
      state.token = null;
      state.permissions = [];
      state.nickname = null;
    },
  },
});

export const { setToken, setPermissions, clearToken } = userSlice.actions;
export default userSlice.reducer;
