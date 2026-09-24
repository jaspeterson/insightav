import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the built site work from any folder or static host
// (GitHub Pages, Netlify, opening dist/index.html via a local server, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
