import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import adminApi from './plugins/admin-api.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), adminApi({ token: env.VITE_ADMIN_TOKEN || 'dev-token' })],
    server: { port: 3257 },
    preview: { port: 3257 },
  }
})
