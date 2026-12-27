// Pastes, loads, tries, keeps and shares setups in the desktop like a person would.  node test/paste.mjs [folder for pictures]
// It serves desktop/ by itself, and plays the setups site too: there, every picture but w98 exists.
import http from'node:http';import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';import{chrome}from'./chrome.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../desktop'),T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{let p=new URL(q.url,'http://x').pathname;if(/^\/walls\/w\d+\.jpg$/.test(p)&&p!=='/walls/w98.jpg')p=fs.existsSync(path.join(root,'walls/01.jpg'))?'/walls/01.jpg':'/walls/w1.jpg';const f=path.join(root,path.normalize(p));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(p==='/favicon.ico'?204:404);return r.end()}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'text/plain','Access-Control-Allow-Origin':'*'});fs.createReadStream(f).pipe(r)});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;process.env.SITE='http://127.0.0.1:'+port;
await chrome(async({js,click,key,until,open,pic,cmd,sleep,ok,logs})=>{
  const start=async()=>{await open('/desktop.html');return until(`typeof S==='object'&&pal&&!document.body.classList.contains('locked')`)};
  const layouts=async()=>{await js(`openSet('layouts')`);await sleep(500);await js(`document.querySelector('.code').scrollIntoView({block:'center'})`)};
  const paste=async c=>{await js(`{const t=document.querySelector('.code');t.focus();t.select()}`);if(c)await cmd('Input.insertText',{text:c});else await key('Delete','Delete',46);await sleep(400)};
  const code=(k,o='{}',extra='')=>js(`(async()=>{const s=pre('${k}');Object.assign(s,${o});${extra};return pack(s,{name:'${k}',by:'Ann',open:LAYOUTS['${k}'].open})})()`);
  const look=()=>js('JSON.stringify(S)'),shown=()=>js(`!document.querySelector('#trial').hidden`),status=()=>js(`document.querySelector('.set [role=status]').textContent`);
  const tryIt=async()=>{await js(`document.querySelector('.seen .btn').scrollIntoView({block:'center'})`);await click('.seen .btn');const v=await until(`!document.querySelector('#trial').hidden`,5000);await sleep(700);return v};
  ok('the desktop starts',await start(),logs.join(' | '));
  await js(`set({name:'Sam',css:'.zz{color:red}',pins:['term'],keys:{...S.keys,edit:'j'},widgets:[...S.widgets,w('note','plain',2,18,8,6,'surface',{text:'My secret note'})]})`);const mine0=await look();
  await layouts();
  await paste('hello');ok('text that is not a code says so',await status()==='That is not a setup code.'&&await js(`!document.querySelector('.seen')`));
  await paste((await code('zen')).slice(0,-15));ok('a damaged code says so',/damaged/.test(await status()));ok('and nothing has changed',await look()===mine0);
  await paste(await code('terminal'));ok('a preview shows the name and maker',await js(`document.querySelector('.seen b')?.textContent+'|'+document.querySelector('.seen .dm').textContent`)==='terminal|by Ann');
  ok('its shortcuts are off at first',await js(`document.querySelector('.seen+.opt .sw')?.getAttribute('aria-checked')`)==='false');ok('looking changes nothing',await look()===mine0);await pic('paste');
  ok('Try it changes the desktop and asks',await tryIt()&&await js(`S.barStyle`)==='full');await pic('trying');
  ok('your name, CSS, dock and shortcuts stay',await js(`S.name==='Sam'&&S.css==='.zz{color:red}'&&S.pins.join()==='term'&&S.keys.edit==='j'`)===true);ok('its windows open',await until(`desks[0].w.filter(w=>w.auto).length===3`,2000));
  await click('#trial [data-k=back]');await sleep(400);ok('Put mine back brings everything back',await look()===mine0&&!await shown());ok('and closes its windows',await js(`desks[0].w.filter(w=>w.auto).length`)===0);
  // After a restart.
  await js(`openSet('layouts')`);await paste(await code('mist'));await tryIt();await js(`set({radius:3})`);await start();ok('after a restart it still asks',await shown()&&await js('S.radius')===3);await pic('restart');
  // The lock screen fades out over the button at first.
  await until(`(()=>{const b=document.querySelector('#trial [data-k=back]'),r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b})()`);
  await click('#trial [data-k=back]');await sleep(400);ok('and still brings yours back',await look()===mine0);await start();ok('for good',await look()===mine0&&!await shown());
  // Two setups in a row, with shortcuts on.
  await layouts();await paste(await code('zen'));await tryIt();await paste(await code('angular',`{keys:{...BASE.keys,lock:'z'}}`));await click('.seen+.opt .sw');await tryIt();
  ok('the switch takes its shortcuts too',await js(`S.keys.lock==='z'&&S.keys.edit==='e'&&S.barStyle==='slant'`)===true);
  await paste(await code('zen'));await tryIt();ok('and off again gives yours back',await js(`S.keys.edit`)==='j');
  await click('#trial [data-k=back]');await sleep(400);ok('trying two still goes back to your own',await look()===mine0);
  await paste(await code('zen'));await tryIt();await js(`document.activeElement.blur()`);await key('z','KeyZ',90);await js('undo()');await sleep(300);ok('Undo ends the try as well',await look()===mine0&&!await shown());
  await paste(await js(`pack(S,{name:'me'})`));await click('.seen .btn');await sleep(500);
  ok('a code of your own desktop does no harm',await js(`S.name==='Sam'&&S.widgets.find(o=>o.t==='note').text==='My secret note'`)===true&&!await shown(),await js(`JSON.stringify([S.widgets,trial&&trial.s.widgets])`));
  // Keeping.
  await paste(await code('mist'));await tryIt();await click('#trial [data-k=keep]');await sleep(400);
  ok('Keep saves it under Yours',await js(`mine().mist?.wall==='w13'&&S.wall==='w13'`)===true&&!await shown());ok('and no note is lost',await js(`mine()['My old desktop'].widgets.some(o=>o.text==='My secret note')`)===true);ok('the list shows it',await js(`[...document.querySelectorAll('.set .card')].some(c=>c.textContent.includes('My old desktop'))`)===true);
  await js(`use('My old desktop',true)`);await paste(await code('mist'));await tryIt();await click('#trial [data-k=keep]');await sleep(300);ok('a second one gets its own name',await js(`Object.keys(mine()).includes('mist 2')`)===true,await js('Object.keys(mine()).join()'));
  ok('and the notes are not saved twice',await js(`!('My old desktop 2' in mine())`)===true);
  await js(`use('My old desktop',true)`);await paste(await code('paper'));await tryIt();ok('your note moves into the note of a setup',await js(`S.widgets.find(o=>o.t==='note').text`)==='My secret note');await click('#trial [data-k=back]');await sleep(300);
  await js(`use('My old desktop',true);set({widgets:[w('text','plain',2,2,9,4,'clear',{text:'My own words'})]})`);await paste(await code('zen',`{widgets:[w('text','script',2,2,9,4,'clear',{text:'Their words'})]}`));await tryIt();ok('words in a text widget move over too',await js(`S.widgets[0].v+'|'+S.widgets[0].text`)==='script|My own words');await click('#trial [data-k=back]');await sleep(300);
  await paste(await code('mist'));await tryIt();await click('#trial [data-k=keep]');await sleep(300);ok('or are kept with your old desktop',await js(`mine()['My old desktop 2']?.widgets[0].text`)==='My own words');
  // Files.
  const c=await code('island');await js(`{const d=new DataTransfer();d.items.add(new File([${JSON.stringify(c)}],'a.selmora'));const i=document.querySelector('input[accept^=".selmora"]');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))}`);ok('a file works the same',await until(`document.querySelector('.seen b')?.textContent==='island'`,2000));
  await js(`{const d=new DataTransfer();d.items.add(new File(['x'.repeat(3e6)],'big.selmora'));const i=document.querySelector('input[accept^=".selmora"]');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))}`);await sleep(300);ok('a huge file is refused',/too long/.test(await status()));
  // Wallpapers this PC does not have.
  const raw=(k,id)=>js(`(async()=>pack({...pre('${k}'),wall:'${id}'},{name:'${k}'}))()`),wall=await js('S.wall'),n=await js('WALLS.length');
  await paste(await raw('zen','w99'));ok('a missing wallpaper is said before trying',/not on this PC/.test(await js(`document.querySelector('.seen [data-w]').textContent`)));await tryIt();ok('and yours stays',await js('S.wall')===wall);await click('#trial [data-k=back]');await sleep(300);
  await js(`SITE='http://localhost:${port}/'`);await paste(await raw('zen','w99'));ok('looking downloads nothing',await js(`performance.getEntriesByType('resource').some(r=>r.name.includes('w99'))`)===false);
  await tryIt();ok('trying downloads the wallpaper',await js(`WALL(S.wall)?.site==='w99'&&/^data:image/.test(WALL(S.wall).src)`)===true);ok('a shared code names it as the site does',await js(`(async()=>{let c='';navigator.clipboard.writeText=async t=>{c=t};document.querySelector('[data-copy]').click();for(let i=0;i<40&&!c;i++)await wait(50);return(await unpack(c)).wall})()`)==='w99');
  await click('#trial [data-k=back]');await sleep(400);ok('putting yours back removes it again',await js('WALLS.length')===n&&await js('S.wall')===wall);
  await paste(await raw('zen','w99'));await tryIt();await click('#trial [data-k=keep]');await sleep(300);await start();ok('a kept one is there after a restart',await js(`WALL(S.wall)?.site`)==='w99');
  const real=logs.length;ok('no errors',!real,logs.slice(0,5).join(' | '));
  await js(`SITE='http://localhost:${port}/'`);await layouts();const keepW=await js('S.wall');await paste(await raw('mist','w98'));await tryIt();ok('a failed download keeps your wallpaper and says so',await js('S.wall')===keepW&&await js(`document.body.textContent.includes('could not be downloaded')`)===true);
  await cmd('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await sleep(600);ok('the question fits a narrow screen',await js(`(()=>{const r=document.querySelector('#trial').getBoundingClientRect();const n=document.querySelector('#trial p');return r.left>=0&&r.right<=innerWidth&&n.scrollWidth<=n.clientWidth})()`)===true);await pic('narrow');
});
