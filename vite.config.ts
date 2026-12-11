import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages: the site is served from
// https://<user>.github.io/sincerely-sovereign-tour/
// so all asset paths are relative to that repo name.
export default defineConfig({
  plugins: [react()],
  base: '/sincerely-sovereign-tour/',
})
