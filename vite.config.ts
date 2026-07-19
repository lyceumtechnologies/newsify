import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'

// Two entry points served by Laravel Blade views via @vite():
//   - src/showcase/main.tsx → resources/views/showcase.blade.php  ("/")
//   - src/app/main.tsx      → resources/views/app.blade.php       ("/app")
//
// The React entries import their own CSS (styles.css / showcase.css), so Vite
// handles all styling. The API (/api) and NewsAPI proxy (/newsapi) are served
// by Laravel on the same origin — no Vite dev proxy is needed.
export default defineConfig({
  plugins: [
    laravel({
      input: ['src/app/main.tsx', 'src/showcase/main.tsx'],
      refresh: true,
    }),
    react(),
  ],
})
