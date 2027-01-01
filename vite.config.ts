import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function autoRecordRoutePlugin() {
  return {
    name: 'auto-record-route',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return
      const raw = fs.readFileSync(indexHtmlPath, 'utf-8')
      const autoHtml = raw.replace(
        '<head>',
        '<head>\n    <base href="../" />\n    <script>window.__AUTO_RECORD__ = true;</script>'
      )
      const autoDir = path.join(distDir, 'auto')
      fs.mkdirSync(autoDir, { recursive: true })
      fs.writeFileSync(path.join(autoDir, 'index.html'), autoHtml, 'utf-8')
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), autoRecordRoutePlugin()],
})
