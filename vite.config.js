import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['myguinea.com', 'www.myguinea.com']
  },
  preview: {
    allowedHosts: ['myguinea.com', 'www.myguinea.com']
  }
})
