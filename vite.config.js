import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const SKIP = new Set(['node_modules', 'dist', '.git', 'src', 'scripts', 'research'])

/** Collect every generated .html file as a rollup input (multi-page app). */
function collectHtmlInputs(dir = root, base = '') {
  const inputs = {}
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      Object.assign(inputs, collectHtmlInputs(full, `${base}${entry.name}/`))
    } else if (entry.name.endsWith('.html')) {
      const key = base + entry.name.replace(/\.html$/, '')
      inputs[key] = path.resolve(full)
    }
  }
  return inputs
}

/**
 * Clean-URL middleware for dev & preview servers:
 *   /fa/consulting      -> /fa/consulting/index.html (or .html)
 *   /fa/consulting/     -> same
 */
function cleanUrls() {
  const resolve = (url) => {
    let p = decodeURIComponent(url.split('?')[0].split('#')[0])
    if (p.endsWith('/')) p = p.slice(0, -1)
    if (!p || p === '/favicon.ico') return null
    const candidates = [
      path.join(root, p + '.html'),
      path.join(root, p, 'index.html'),
    ]
    for (const c of candidates) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c
    return null
  }
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const file = resolve(req.url)
        if (file) req.url = '/' + path.relative(root, file).split(path.sep).join('/')
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const file = resolve(req.url)
        if (file) req.url = '/' + path.relative(root, file).split(path.sep).join('/')
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [cleanUrls()],
  appType: 'mpa',
  build: {
    rollupOptions: { input: collectHtmlInputs() },
    chunkSizeWarningLimit: 900,
  },
})
