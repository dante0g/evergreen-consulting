import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves from https://dante0g.github.io/evergreen-consulting/
  base: '/evergreen-consulting/',
})
