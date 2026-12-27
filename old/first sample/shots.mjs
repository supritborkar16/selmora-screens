// Takes the gallery pictures and reads each setup's colours, from the real desktop. Needs site/serve.mjs running and Chrome.
import{spawn}from'node:child_process';import fs from'node:fs';import os from'node:os';import path from'node:path';import{fileURLToPath}from'node:url';
const out=path.join(path.dirname(fileURLToPath(import.meta.url)),'out'),base=process.env.SITE||'http://127.0.0.1:4173';
const bin=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome'].find(f=>f&&fs.existsSync(f));if(!bin)throw Error('Chrome was not found. Set CHROME to its path.');
const list=JSON.parse(fs.readFileSync(path.join(out,'setups.js'),'utf8').replace(/^const SETUPS=/,'').replace(/;\s*$/,'')),dir=fs.mkdtempSync(path.join(os.tmpdir(),'selmora-'));
const c=spawn(bin,['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--window-size=1600,900','--hide-scrollbars','--no-first-run','about:blank'],{stdio:['ignore','ignore','pipe']});
const sleep=t=>new Promise(r=>setTimeout(r,t));
try{
  const port=await new Promise((r,x)=>{let s='';c.stderr.on('data',d=>{s+=d;const m=s.match(/ws:\/\/[^:]+:(\d+)/);if(m)r(m[1])});setTimeout(()=>x(Error('Chrome did not start')),15000)});
  const file=path.join(out,'looks.json'),looks=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{},only=process.argv.slice(2),todo=list.filter(s=>!only.length||only.includes(s.id));
  fs.mkdirSync(path.join(out,'shots'),{recursive:true});
  // Three tabs at a time: quicker than one, and light enough for a small PC.
  const tab=async()=>{
    const t=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json(),ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
    let n=0;const wait={};ws.onmessage=e=>{const m=JSON.parse(e.data);wait[m.id]?.(m.result||{});delete wait[m.id]};
    const cmd=(method,params={})=>new Promise(r=>{wait[++n]=r;ws.send(JSON.stringify({id:n,method,params}))}),js=async x=>(await cmd('Runtime.evaluate',{expression:x,returnByValue:true})).result?.value;
    await cmd('Emulation.setDeviceMetricsOverride',{width:1600,height:900,deviceScaleFactor:1,mobile:false});
    await cmd('Emulation.setFocusEmulationEnabled',{enabled:true});
    for(let s;s=todo.shift();){
      await cmd('Page.navigate',{url:'about:blank'});await cmd('Page.navigate',{url:base+'/try.html#'+encodeURIComponent(JSON.stringify({s:s.s,open:s.open}))});
      for(let i=0;i<100&&!await js('document.documentElement.dataset.ready');i++)await sleep(100);
      await sleep(1800);if(!await js('document.documentElement.dataset.ready')){if(s.again)throw Error(s.id+' did not start');s.again=1;todo.push(s);continue}const p=await js('JSON.stringify(pal)');looks[s.id]=JSON.parse(p);
      fs.writeFileSync(path.join(out,'shots',s.id+'.webp'),Buffer.from((await cmd('Page.captureScreenshot',{format:'webp',quality:84})).data,'base64'));console.log(s.id)}
    ws.close()};
  await Promise.all([tab(),tab(),tab()]);fs.writeFileSync(file,JSON.stringify(looks));
}finally{c.kill();await sleep(500);try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
