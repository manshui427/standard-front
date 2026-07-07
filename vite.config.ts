/* eslint-disable @typescript-eslint/no-explicit-any */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function checkRoutePlugin() {
  const envDir = resolve(__dirname, 'env');
  let mode = 'dev';
  return {
    name: 'check-route',
    configResolved(resolvedConfig: any) {
      mode = resolvedConfig.mode;
    },
    buildStart() {
      const envFile = resolve(envDir, `.env.${mode}`);
      const envContent = readFileSync(envFile, 'utf-8');
      const enablePc = /^VITE_APP_ENABLE_PC=(true)$/m.test(envContent);
      const enableMobile = /^VITE_APP_ENABLE_MOBILE=(true)$/m.test(envContent);
      if (!enablePc && !enableMobile) {
        throw new Error('[路由配置错误] PC端和手机端路由均已关闭，请至少开启一个');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), checkRoutePlugin()],
  envDir: 'env',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
