import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Two entry points: the showcase (index.html) and the standalone app (app.html).
// The showcase iframes the app twice (?theme=light and ?theme=dark), mirroring
// the original Claude Design prototype.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        showcase: resolve(__dirname, 'index.html'),
        app: resolve(__dirname, 'app.html'),
      },
    },
  },
})
