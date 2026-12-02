import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const files=new Map([['/','index.html'],['/index.html','index.html'],['/styles.css','styles.css'],['/data.js','data.js'],['/domain.js','domain.js'],['/app.js','app.js'],['/theme.js','theme.js'],['/map.js','map.js'],['/config.js','config.js'],['/live.js','live.js'],['/live-ui.js','live-ui.js'],['/game.js','game.js'],['/jump.js','jump.js'],['/arcade.js','arcade.js'],['/arcade-art.js','arcade-art.js'],['/arcade-action.js','arcade-action.js'],['/arcade-action-ui.js','arcade-action-ui.js']]);
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8'};
export async function handleRequest(req,res){
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
  let path;try{path=new URL(req.url,'http://127.0.0.1').pathname;}catch{res.writeHead(400);res.end();return;}
  const file=files.get(path);if(!file){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Nicht gefunden');return;}
  try{const content=await readFile(new URL(file,import.meta.url));res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:content);}catch{res.writeHead(500);res.end('Datei konnte nicht geladen werden.');}
}
export const createServer=()=>http.createServer(handleRequest);
const runtime=globalThis.process;
if(runtime?.argv?.[1]&&pathToFileURL(runtime.argv[1]).href===import.meta.url){
  const server=createServer();
  server.on('error',error=>{console.error(error.code==='EADDRINUSE'?'Port 4173 ist bereits belegt. Öffne http://127.0.0.1:4173 oder beende den vorhandenen Server.':error.message);runtime.exitCode=1;});
  server.listen(4173,'127.0.0.1',()=>console.log('SPE Lunchfinder\nLocal: http://127.0.0.1:4173\nBeenden: Strg+C'));
}
