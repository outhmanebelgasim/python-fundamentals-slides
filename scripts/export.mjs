import { spawn } from 'node:child_process'
import { mkdir, stat } from 'node:fs/promises'
import { createServer } from 'node:net'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-chromium'

const projectRoot = process.cwd()
const outputPath = path.resolve(
  process.env.PRESENTATION_PDF_PATH ?? 'output/python-from-zero-to-code.pdf',
)
const slidevEntry = path.resolve(projectRoot, 'node_modules/@slidev/cli/bin/slidev.mjs')

async function findAvailablePort() {
  const server = createServer()
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })

  const address = server.address()
  if (!address || typeof address === 'string') {
    throw new Error('Impossible de réserver un port local pour Slidev.')
  }

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()))
  })
  return address.port
}

async function startSlidev(port) {
  const server = spawn(process.execPath, [slidevEntry, '--port', String(port)], {
    cwd: projectRoot,
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  let logs = ''
  server.stdout.setEncoding('utf8').on('data', (chunk) => (logs += chunk))
  server.stderr.setEncoding('utf8').on('data', (chunk) => (logs += chunk))

  const address = `http://localhost:${port}/export`
  const deadline = Date.now() + 60_000

  try {
    while (Date.now() < deadline) {
      if (server.exitCode !== null) {
        throw new Error(`Slidev s’est arrêté avant de démarrer.\n${logs}`)
      }

      try {
        const response = await fetch(address)
        if (response.ok) return { server, address }
      } catch {
        // Le serveur Vite n’accepte pas encore les connexions.
      }

      await delay(300)
    }

    throw new Error(`Délai dépassé au démarrage de Slidev.\n${logs}`)
  } catch (error) {
    server.kill('SIGTERM')
    throw error
  }
}

async function stopSlidev(server) {
  if (server.exitCode !== null || server.signalCode !== null) return
  const exited = new Promise((resolve) => server.once('exit', resolve))
  server.kill('SIGTERM')
  await Promise.race([exited, delay(3000)])
  if (server.exitCode === null && server.signalCode === null) server.kill('SIGKILL')
}

async function exportPdf() {
  await mkdir(path.dirname(outputPath), { recursive: true })
  const port = await findAvailablePort()
  const { server, address } = await startSlidev(port)
  let browser

  try {
    browser = await chromium.launch()
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 1,
    })

    await page.goto(address, { waitUntil: 'networkidle', timeout: 120_000 })
    await page.waitForFunction(
      () => document.querySelectorAll('.print-slide-container').length > 0,
      { timeout: 60_000 },
    )
    await page.waitForFunction(
      () => [...document.images].every((image) => image.complete && image.naturalWidth > 0),
      { timeout: 60_000 },
    )
    await page.evaluate(() => document.fonts.ready)

    const slideCount = await page.locator('.print-slide-container').count()
    if (slideCount === 0) throw new Error('Aucune diapositive trouvée dans l’aperçu PDF.')

    await page.pdf({
      path: outputPath,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    })

    const { size } = await stat(outputPath)
    if (size < 10_000) {
      throw new Error(`Le PDF généré semble incomplet (${size} octets).`)
    }

    process.stdout.write(`PDF exporté : ${path.relative(projectRoot, outputPath)} (${slideCount} diapositives).\n`)
  } finally {
    await browser?.close()
    await stopSlidev(server)
  }
}

exportPdf().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`)
  process.exitCode = 1
})
