import { defineConfig } from 'vite'
const headers = {'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'}
export default defineConfig({ plugins:[{name:'document-francais',transformIndexHtml:html=>html.replace('<html lang="en">','<html lang="fr">')}], server: { headers }, preview: { headers }, worker: { format: 'es' } })
