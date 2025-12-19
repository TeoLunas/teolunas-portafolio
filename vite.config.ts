import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  // Basename para gh-pages: usar el nombre del repositorio en producción
  // En desarrollo, usar '/' para que funcione localmente
  base: mode === 'production' ? '/teolunas-portafolio/' : '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  }
}))
