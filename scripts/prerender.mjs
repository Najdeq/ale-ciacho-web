// Wstawia wyrenderowaną treść strony do dist/index.html,
// żeby wyszukiwarki, Facebook i boty AI widziały tekst bez uruchamiania JavaScriptu.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const distHtml = path.join(root, 'dist', 'index.html')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render } = await import(pathToFileURL(ssrEntry).href)
const appHtml = render()
const template = await readFile(distHtml, 'utf-8')

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Nie znaleziono <div id="root"></div> w dist/index.html')
}

await writeFile(distHtml, template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`))
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerender OK: ${Math.round(appHtml.length / 1024)} KB HTML wstawione do dist/index.html`)
