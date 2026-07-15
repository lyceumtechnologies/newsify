import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import type { ProxyOptions } from 'vite'

// Two entry points: the showcase (index.html) and the standalone app (app.html).
// The showcase iframes the app twice (?theme=light and ?theme=dark), mirroring
// the original Claude Design prototype.
//
// In dev, /api (MySQL persistence) and /newsapi (NewsAPI, key injected) are
// proxied to the Express API server (server/index.mjs) so the browser only ever
// talks same-origin and no secrets reach the client bundle.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = `http://localhost:${env.API_PORT || 8787}`
  const toApi: ProxyOptions = { target: apiTarget, changeOrigin: true }
  const proxy: Record<string, ProxyOptions> = { '/api': toApi, '/newsapi': toApi }

  return {
    plugins: [react()],
    base: './',
    server: { proxy },
    preview: { proxy },
    build: {
      rollupOptions: {
        input: {
          showcase: resolve(__dirname, 'index.html'),
          app: resolve(__dirname, 'app.html'),
        },
      },
    },
  }
})
