import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [react(), nodePolyfills()],
  define: { 'process.env': {} },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    cors: { preflightContinue: true },
    proxy: {
      '/actions.json': 'http://127.0.0.1:8787',
      '/api/actions/': 'http://127.0.0.1:8787',
    },
  },
})