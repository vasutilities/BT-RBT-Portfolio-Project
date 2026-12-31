import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: process.cwd(),
  server: {
    fs: {
      strict: false,
      allow: [process.cwd()],
    },
  },
})
