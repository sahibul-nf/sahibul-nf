import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        nourdaily: resolve(import.meta.dirname, 'nourdaily/index.html'),
        pukatflow: resolve(import.meta.dirname, 'pukatflow/index.html'),
        hiquran: resolve(import.meta.dirname, 'hiquran/index.html'),
        otonom: resolve(import.meta.dirname, 'otonom-agents-media/index.html'),
      },
    },
  },
})
