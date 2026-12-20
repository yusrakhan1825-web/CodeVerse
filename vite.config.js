import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/CodeVerse/', // <-- Yahan apni GitHub repository ka exact naam likhein
})
