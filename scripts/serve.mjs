import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
const mime = {'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.wasm':'application/wasm','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.zip':'application/zip'};
http.createServer(async (req,res) => {
  const file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if (!file.startsWith(root + path.sep) && file !== root) {res.writeHead(403);res.end();return}
  let target=file;
  try {if ((await stat(target)).isDirectory()) target=path.join(target,'index.html'); await stat(target)} catch {target=path.join(root,'index.html')}
  try {const content=await readFile(target);res.writeHead(200,{'Content-Type':mime[path.extname(target)] || 'application/octet-stream','Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'});res.end(content)} catch {res.writeHead(404);res.end()}
}).listen(4173,'0.0.0.0',()=>console.log('Présentation hors ligne : http://localhost:4173'));
