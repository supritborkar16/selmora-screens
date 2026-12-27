// Drives real Chrome for the tests.
import{spawn}from'node:child_process';import fs from'node:fs';import os from'node:os';import path from'node:path';
export async function chrome(run){
const base=process.env.SITE||'http://127.0.0.1:'+(process.env.PORT||4175),pics=process.argv[2],bin=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome'].find(f=>f&&fs.existsSync(f));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'selmora-')),c=spawn(bin,['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','about:blank'],{stdio:['ignore','ignore','pipe']}),sleep=t=>new Promise(r=>setTimeout(r,t));let bad=0;
const ok=(n,v,x='')=>{console.log((v?'ok   ':'FAIL ')+n,v?'':x);if(!v)bad++};
try{
  const port=await new Promise((r,x)=>{let s='';c.stderr.on('data',d=>{s+=d;const m=s.match(/ws:\/\/[^:]+:(\d+)/);if(m)r(m[1])});setTimeout(()=>x(Error('Chrome did not start')),15000)});
  const t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page'),ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let n=0;const wait={},logs=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')logs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Log.entryAdded')logs.push(m.params.entry.text);wait[m.id]?.(m.result||m.error);delete wait[m.id]};
  const cmd=(method,params={})=>new Promise(r=>{wait[++n]=r;ws.send(JSON.stringify({id:n,method,params}))}),js=async x=>{const r=await cmd('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});return r.exceptionDetails?'ERROR '+r.exceptionDetails.exception?.description:r.result?.value};
  const size=(width,height,mobile=false)=>cmd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile}),pic=async f=>pics&&fs.writeFileSync(path.join(pics,f+'.png'),Buffer.from((await cmd('Page.captureScreenshot',{format:'png'})).data,'base64'));
  const click=async q=>{const p=JSON.parse(await js(`(()=>{const r=document.querySelector(${JSON.stringify(q)}).getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()`));for(const type of['mousePressed','mouseReleased'])await cmd('Input.dispatchMouseEvent',{type,x:p[0],y:p[1],button:'left',clickCount:1})};
  const key=async(k,code,vk)=>{await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:k,code,windowsVirtualKeyCode:vk,text:k.length===1?k:undefined});await cmd('Input.dispatchKeyEvent',{type:'keyUp',key:k,code,windowsVirtualKeyCode:vk})};
  const until=async(x,ms=9000)=>{for(let i=0;i<ms/100;i++){if(await js(x))return true;await sleep(100)}return false};
  const open=async u=>{logs.length=0;await cmd('Page.navigate',{url:base+u});await sleep(400)};
  await cmd('Runtime.enable');await cmd('Log.enable');await cmd('Page.enable');await size(1440,900);
  await run({js,click,key,until,open,pic,size,cmd,sleep,ok,logs});ws.close();
}finally{c.kill();await sleep(400);try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
process.exit(bad?1:0)}
