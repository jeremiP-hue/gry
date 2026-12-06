import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    fs: {
      allow: ['index.html', 'mama.jsx', 'src', 'node_modules'],
    },
    proxy: {
      '/api': `http://${process.env.HOST || '127.0.0.1'}:${process.env.PORT || 3001}`,
    },
  },
})
