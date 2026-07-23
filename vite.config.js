import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      jpeg: { quality: 82 },
      jpg: { quality: 82 },
      png: { quality: 85 },
      webp: { quality: 82 },
    }),
  ],
})
