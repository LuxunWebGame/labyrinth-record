import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/labyrinth-record/', // ⚠️ 必须带上前后的斜杠
})