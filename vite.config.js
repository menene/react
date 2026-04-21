import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,   // escucha en 0.0.0.0 para ser accesible desde fuera del contenedor
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
})
