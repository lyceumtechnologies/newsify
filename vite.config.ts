import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import type { ProxyOptions } from 'vite'

// Two entry points: the showcase (index.html) and the standalone app (app.html).
// The showcase iframes the app twice (?theme=light and ?theme=dark), mirroring
// the original Claude Design prototype.
export default defineConfig(({ mode }) => {
  // Load ALL env vars (including non-VITE_ ones). NEWSAPI_KEY is used only here,
  // server-side, so the key is never bundled into client JavaScript.
  const env = loadEnv(mode, process.cwd(), '')
  const NEWSAPI_KEY = env.NEWSAPI_KEY || ''
  const NEWSAPI_BASE = env.NEWSAPI_BASE_URL || 'https://newsapi.org/v2'
  const base = new URL(NEWSAPI_BASE)

  // Proxy `/newsapi/*` -> `<NEWSAPI_BASE>/*`, attaching the API key as a header.
  const newsProxy: Record<string, ProxyOptions> = {
    '/newsapi': {
      target: base.origin,
      changeOrigin: true,
      secure: true,
      rewrite: (p) => p.replace(/^\/newsapi/, base.pathname.replace(/\/$/, '')),
      configure: (proxy) => {
        proxy.on('proxyReq', (proxyReq) => {
          if (NEWSAPI_KEY) proxyReq.setHeader('X-Api-Key', NEWSAPI_KEY)
        })
      },
    },
  }

  return {
    plugins: [react()],
    base: './',
    server: { proxy: newsProxy },
    preview: { proxy: newsProxy },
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
