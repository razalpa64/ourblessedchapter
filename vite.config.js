import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Injects the deployed site URL into index.html so Open Graph / WhatsApp
 * previews can use absolute image URLs. Set VITE_SITE_URL at build time
 * (e.g. https://sifna-fazil.netlify.app). Falls back to relative URLs.
 */
const siteUrlPlugin = () => ({
  name: 'inject-site-url',
  transformIndexHtml(html) {
    const url = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')
    return html.replaceAll('__SITE_URL__', url)
  },
})

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    // the preview proxy serves the app from a *.e2b.app host
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
  },
})
