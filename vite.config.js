import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // El SDK de Firebase pesa bastante; subimos el límite del aviso
    chunkSizeWarningLimit: 1000,
  },
})
