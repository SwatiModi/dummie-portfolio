const http = require('http');
const fs = require('fs');
const path = require('path');
const port = Number(process.env.PORT) || 3000;
const routes = new Set(['/', '/about', '/engineering', '/notes', '/books', '/wellbeing', '/wellbeing/workouts', '/wellbeing/recipes', '/wellbeing/dead-taste-buds', '/random/a-love-letter-in-blood']);
fs.readdirSync(path.join(__dirname,'posts'),{withFileTypes:true}).filter(entry => entry.isDirectory()).forEach(entry => routes.add(`/posts/${entry.name}`));
fs.readdirSync(path.join(__dirname,'wellbeing/recipes'),{withFileTypes:true}).filter(entry => entry.isDirectory()).forEach(entry => routes.add(`/wellbeing/recipes/${entry.name}`));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.json': 'application/json; charset=utf-8', '.wasm': 'application/wasm', '.blood': 'text/plain; charset=utf-8', '.wgsl': 'text/plain; charset=utf-8' };
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); res.end('Bad request'); return; }
  const route = pathname.replace(/\/$/, '') || '/';
  if (route === '/posts') { res.writeHead(301, {Location:'/notes#writing'}); res.end(); return; }
  if (route === '/random/a-love-letter-in-blood' && !pathname.endsWith('/')) { res.writeHead(301, {Location:route + '/'}); res.end(); return; }
  const relative = routes.has(route) ? path.join(route, 'index.html') : pathname;
  const file = path.resolve(__dirname, '.' + (relative.startsWith('/') ? relative : '/' + relative));
  if (!file.startsWith(__dirname + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Page not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, '0.0.0.0', () => console.log(`Swati’s digital home is ready at http://localhost:${port}`));
