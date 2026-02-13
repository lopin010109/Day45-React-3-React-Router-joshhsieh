import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/Day45-React-3-React-Router-joshhsieh/' : '/',
  plugins: [react()],
})
