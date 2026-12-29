import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url'; import puppeteer from 'puppeteer-core';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
// Set CHROME_PATH to a headless Chrome/Chromium binary. The v3 baseline used Remotion's chrome-headless-shell.
const CHROME=process.env.CHROME_PATH||'/home/hatch/workspace/research/video-editing-tools/remotion-proof/node_modules/.remotion/chrome-headless-shell/159.0.8154.112/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const DURATION=Number(process.env.DURATION||18.4); // v3 baseline duration; set per video
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.pbf':'application/x-protobuf','.pmtiles':'application/octet-stream','.map':'application/json','.mp3':'audio/mpeg'};
const server=http.createServer((req,res)=>{
  const urlPath=decodeURIComponent(new URL(req.url,'http://x').pathname);
  const file=path.join(ROOT,urlPath==='/'?'index.html':urlPath);
  if(!file.startsWith(ROOT)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end('nf')}
  const size=fs.statSync(file).size,type=MIME[path.extname(file)]||'application/octet-stream',range=req.headers.range;
  if(range){const m=/bytes=(\d+)-(\d*)/.exec(range),start=+m[1],end=m[2]?+m[2]:size-1;
    res.writeHead(206,{'Content-Type':type,'Content-Range':`bytes ${start}-${end}/${size}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});
    fs.createReadStream(file,{start,end}).pipe(res);
  }else{res.writeHead(200,{'Content-Type':type,'Accept-Ranges':'bytes','Content-Length':size});fs.createReadStream(file).pipe(res)}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars','--mute-audio']});
const page=await browser.newPage();
page.on('pageerror',e=>console.log('[pageerror]',String(e).slice(0,400)));
await page.setViewport({width:1080,height:1920,deviceScaleFactor:1});
await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:'load',timeout:60000});
await page.waitForFunction('window.__loaded===true',{timeout:60000});
const idle=()=>page.evaluate(()=>new Promise(r=>{const m=window.__map;let done=false;const f=()=>{if(!done){done=true;r()}};m.once('idle',f);setTimeout(f,3000)}));
const frame=async(t)=>{await page.evaluate(tt=>window.__setFrame(tt),t);
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));};
// pre-warm camera path
console.log('prewarming...');
for(let t=0;t<=DURATION;t+=1.15){await frame(t);await idle();}
console.log('prewarm done, errors',JSON.stringify(await page.evaluate(()=>window.__errors)));
const mode=process.argv[2]||'stills';
if(mode==='stills'){
  fs.mkdirSync(path.join(ROOT,'stills'),{recursive:true});
  const times=(process.argv[3]||'0.9,2.9,4.4,6.2,8.1,9.1,10.8,12.6,14.1,15.6,17.4,18.2').split(',').map(Number);
  for(const t of times){await frame(t);await idle();await frame(t);
    const buf=await page.screenshot({type:'jpeg',quality:90});
    fs.writeFileSync(path.join(ROOT,'stills',`t${t.toFixed(1)}.jpg`),buf);console.log('still',t,buf.length);}
}else{
  const FPS=30,N=Math.round(DURATION*FPS),dir=path.join(ROOT,'frames');
  fs.mkdirSync(dir,{recursive:true});
  const t0=Date.now();
  for(let i=0;i<N;i++){const t=i/FPS;await frame(t);
    const buf=await page.screenshot({type:'jpeg',quality:88});
    fs.writeFileSync(path.join(dir,`f${String(i).padStart(4,'0')}.jpg`),buf);
    if(i%60===0)console.log(i,'/',N,((Date.now()-t0)/1000).toFixed(0),'s');}
  console.log('captured',N,'frames in',((Date.now()-t0)/1000).toFixed(0),'s');
}
await browser.close();server.close();
