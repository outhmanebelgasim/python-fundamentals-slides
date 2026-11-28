import { copyFile, mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const distributionDirectory = path.resolve(process.env.PRESENTATION_DIST_DIR ?? 'dist')
const licensesDirectory = path.join(distributionDirectory, 'licenses')

await mkdir(licensesDirectory, { recursive: true })

for (const file of await readdir('media')) {
  if (!/\.(md|txt)$/.test(file)) continue

  await copyFile(path.join('media', file), path.join(licensesDirectory, file))
}

process.stdout.write('Sources et licences des médias incluses dans le site statique.\n')
