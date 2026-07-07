import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import userReducer from '@/store/slices/user';
import tabsReducer from '@/store/slices/tabs';

const storage = {
  getItem(key: string) {
    return Promise.resolve(sessionStorage.getItem(key));
  },
  setItem(key: string, value: string) {
    return Promise.resolve(sessionStorage.setItem(key, value));
  },
  removeItem(key: string) {
    return Promise.resolve(sessionStorage.removeItem(key));
  },
};

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'tabs'],
};

const rootReducer = combineReducers({
  user: userReducer,
  tabs: tabsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
