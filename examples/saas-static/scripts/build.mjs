import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDirectory = fileURLToPath(new URL('../', import.meta.url))
const outputDirectory = join(projectDirectory, 'dist')

mkdirSync(outputDirectory, { recursive: true })

for (const file of ['index.html', 'styles.css', 'script.js']) {
  copyFileSync(join(projectDirectory, file), join(outputDirectory, file))
}
