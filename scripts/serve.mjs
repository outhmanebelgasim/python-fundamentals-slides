import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(process.env.PRESENTATION_DIST_DIR ?? 'dist')
const isolationHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.zip': 'application/zip',
}

const server = http.createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  const file = path.resolve(root, `.${pathname}`)

  if (!file.startsWith(`${root}${path.sep}`) && file !== root) {
    response.writeHead(403, isolationHeaders)
    response.end()
    return
  }

  let target = file

  try {
    if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html')
    await stat(target)
  } catch {
    target = path.join(root, 'index.html')
  }

  try {
    const content = await readFile(target)
    const contentType = mimeTypes[path.extname(target)] ?? 'application/octet-stream'
    response.writeHead(200, { ...isolationHeaders, 'Content-Type': contentType })
    response.end(content)
  } catch {
    response.writeHead(404, isolationHeaders)
    response.end()
  }
})

server.listen(4173, '0.0.0.0', () => {
  process.stdout.write('Présentation hors ligne : http://localhost:4173\n')
})
