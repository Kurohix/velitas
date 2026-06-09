import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En build (GitHub Pages) sirve bajo /velitas/; en dev local queda en /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/velitas/' : '/',
  plugins: [react()],
  server: { host: true, port: 5183 },
}))
