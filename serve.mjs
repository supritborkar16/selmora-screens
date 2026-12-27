// A small local server for out/. The desktop runs in a sandboxed frame, so files need the same open header GitHub Pages sends.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'out'),T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.ttf':'font/ttf'};
http.createServer((q,r)=>{const p=path.join(root,path.normalize(decodeURIComponent(new URL(q.url,'http://x').pathname)).replace(/[\\/]$/,'/index.html'));
  if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end('Not found')}
  r.writeHead(200,{'Content-Type':T[path.extname(p)]||'application/octet-stream','Access-Control-Allow-Origin':'*','Cache-Control':'no-cache'});fs.createReadStream(p).pipe(r)}).listen(+process.env.PORT||4175,'127.0.0.1');
