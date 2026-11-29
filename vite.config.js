import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Sub-path the site is served from. GitHub Pages serves it at /sthirlifefarms/
  // (set in .github/workflows/deploy.yml); a custom domain serves it at /.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  }
})
