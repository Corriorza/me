import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite 配置文档：https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0', // 监听所有网络接口
    port: 5173, // 指定端口
    strictPort: false,
    allowedHosts: true, // 允许任意 Host 访问（容器/内网开发环境）
    proxy: {
      '/me': 'http://127.0.0.1:8787',
    },
  },
  plugins: [vue()],
  resolve: {
    alias: {
      // 让 import 里可以使用 @/ 表示 src/ 目录
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 部署到子路径时（例如 GitHub Pages 的 /用户名/仓库名/）取消注释并改为你的仓库名：
  // base: '/repo-name/',
})
