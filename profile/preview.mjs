import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.md':'text/markdown; charset=utf-8','.svg':'image/svg+xml; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json'};
http.createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const relative=pathname==='/'?'profile/preview.html':pathname.replace(/^\//,'');
  const target=resolve(root,relative);
  if(target!==root&&!target.startsWith(root+sep)){res.writeHead(403);res.end('Forbidden');return;}
  const info=await stat(target);if(!info.isFile())throw new Error('Not a file');
  const body=await readFile(target);res.writeHead(200,{'content-type':types[extname(target)]||'application/octet-stream','cache-control':'no-store'});res.end(body);
 }catch{res.writeHead(404,{'content-type':'text/plain'});res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`Profile preview ready at http://127.0.0.1:${port}`));
