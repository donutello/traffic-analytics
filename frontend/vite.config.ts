import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // public/mock holds test data for the backend, it is not part of the site.
  publicDir: false,
  // In development Vite forwards /api to FastAPI, so the browser sees one address.
  server: { proxy: { '/api': process.env.API_URL ?? 'http://localhost:8000' } },
})
