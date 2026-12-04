import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: el build se puede abrir desde cualquier carpeta o subir como sitio estático
export default defineConfig({
  base: './',
  plugins: [react()],
})
