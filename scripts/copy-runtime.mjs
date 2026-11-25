import { mkdir, copyFile, readdir } from 'node:fs/promises';
await mkdir('public/pyodide', {recursive:true});
for (const file of await readdir('node_modules/pyodide'))
  if (/\.(mjs|js|wasm|zip|json)$/.test(file)) await copyFile(`node_modules/pyodide/${file}`, `public/pyodide/${file}`);
console.log('Moteur Pyodide copié localement. Aucun CDN requis.');
