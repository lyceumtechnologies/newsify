import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import type { ProxyOptions } from 'vite'

// Entry points:
//   index.html     → the responsive newsify app (the site users land on:
//                    desktop/laptop renders the "Web" layout, phones the "App"
//                    layout — one codebase switching at the 1080px breakpoint).
//   app.html       → the same app, kept as a clean embed target (?theme override).
//   showcase.html  → the Web + App design gallery (both device frames side by side).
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
          main: resolve(__dirname, 'index.html'),
          app: resolve(__dirname, 'app.html'),
          showcase: resolve(__dirname, 'showcase.html'),
        },
      },
    },
  }
})
