import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/the-forge/',
  server: {
    port: 3020,
    host: true
  }
})
