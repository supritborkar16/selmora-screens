// Moves the mouse over the dock on every edge, and tries the new layouts and Surprise me.  node test/dock.mjs [folder for pictures]   Needs serve.mjs running.
// Add dock or rest after the folder to run one half.
import{chrome}from'./chrome.mjs';
chrome(async({js,until,open,pic,sleep,cmd,ok,logs})=>{
  await open('/try.html#'+encodeURIComponent('{}'));ok('the desktop starts',await until(`document.documentElement.dataset.ready`),logs.join(' | '));
  const half=process.argv[3];await cmd('Emulation.setFocusEmulationEnabled',{enabled:true});
  if(half!=='rest'){
  const move=(x,y)=>cmd('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});
  // Every picture frame: do two icons touch, is the biggest one under the mouse, and how far did one move at once?
  const watch=`(()=>{const W=window.W={touch:0,step:0,big:1,out:0,n:0,on:true},v=document.querySelector('.dock').closest('.blk').vert;let was=null;const f=()=>{if(!W.on)return;const L=[...document.querySelectorAll('.dock button')].map(b=>b.getBoundingClientRect()).map(r=>v?[r.top,r.bottom]:[r.left,r.right]);W.n++;L.forEach((r,i)=>{if(i)W.touch=Math.max(W.touch,L[i-1][1]-r[0]);W.big=Math.max(W.big,r[1]-r[0]);if(was)W.step=Math.max(W.step,Math.abs((r[0]+r[1]-was[i][0]-was[i][1])/2))});
    const near=[...document.querySelectorAll('.dock')][0].closest('.zone').children;for(let i=1;i<near.length;i++){const a=near[i-1].getBoundingClientRect(),b=near[i].getBoundingClientRect();W.out=Math.max(W.out,v?a.bottom-b.top:a.right-b.left)}was=L;requestAnimationFrame(f)};f()})()`;
  for(const[edge,zone]of[['bottom',1],['bottom',0],['bottom',2],['top',1],['left',1],['right',2]])for(const fx of['wave','swell']){
    await js(`{const b={top:E(),bottom:E(),left:E(),right:E()};b.${edge}[${zone}]=['launch','dock','clock'];set({bars:b,dockFx:'${fx}',dockZoom:80,barSize:56,ease:'none'})}`);await sleep(250);
    const[x,y,w,h]=JSON.parse(await js(`(()=>{const r=document.querySelector('.dock').getBoundingClientRect();return JSON.stringify([r.x,r.y,r.width,r.height])})()`)),v=h>w,size=Math.min(w,h);
    const at=k=>v?[x+w/2,y+h*k]:[x+w*k,y+h/2];await js(watch);
    for(let i=0;i<=24;i++){await move(...at(.02+.96*i/24));await sleep(12)}await sleep(250);const under=await js(`document.elementsFromPoint(${at(.98)}).some(e=>e.closest?.('.dock button:last-child'))`);
    for(const k of[.1,.9,.3])await move(...at(k)),await sleep(60);await sleep(350);if(edge==='bottom'&&zone===1)await pic('dock-'+fx);
    await move(700,400);await sleep(700);const r=JSON.parse(await js(`W.on=false;JSON.stringify({...W,rest:[...document.querySelectorAll('.dock button')].every(b=>!b.style.transform)})`));
    ok(`${edge} ${zone} ${fx}: icons grow, never touch, stay under the mouse and settle`,r.big>size*1.5&&r.touch<=0&&r.out<=9&&under&&r.rest,JSON.stringify({...r,size,under}))}
  }
  if(half!=='dock'){for(const k of await js(`Object.keys(LAYOUTS)`)){await js(`use('${k}')`);await sleep(260);const bad=await js(`(()=>{const z=[...document.querySelectorAll('.bar:not(.none)')].flatMap(b=>{const r=[...b.children].filter(c=>c.children.length).map(c=>c.getBoundingClientRect()),v=b.matches('.left,.right');return r.slice(1).map((q,i)=>v?r[i].bottom-q.top:r[i].right-q.left)});return Math.max(0,...z)})()`);ok('the bar groups of '+k+' do not cover each other',bad<=1,bad)}
  let bad=0,same=0,was='';for(let i=0;i<30;i++){await js(`shuffle()`);await sleep(60);const now=await js('JSON.stringify(S)');if(now===was)same++;was=now;if(!await js(`JSON.stringify(clean(S))===JSON.stringify(S)&&EDGES.some(g=>S.bars[g].flat().length)`))bad++}ok('Surprise me always makes a new, valid desktop',!bad&&!same,[bad,same].join());
  await js('undo()');ok('Undo works after it',await js('JSON.stringify(S)')!==was);
  // The keyboard on the screen writes in a text box, and works as shortcuts.
  await js(`use('control')`);await sleep(500);await js(`toggle('launch',true);document.querySelector('[data-c=KeyM]').click()`);ok('the screen keyboard types in the search box',await js(`$('q').value`)==='m',await js(`$('q').value+'|'+document.activeElement.id`));await js(`toggle('launch',false);document.querySelector('[data-c=KeyL]').click()`);ok('and its keys are shortcuts',await js(`document.body.classList.contains('locked')`)===true);await sleep(600);await pic('lock-control');await js(`lock(false);set({lock:'toolbar'});lock(true)`);await sleep(900);await pic('lock-toolbar');await js('lock(false)');
  await js(`toggle('strip',true)`);await sleep(900);await pic('strip');await js(`toggle('strip',false)`);
  await js(`openSet('bars')`);await sleep(700);await pic('settings-bars');await js(`openSet('layouts')`);await sleep(700);await pic('settings-layouts');
  }
  // This page has no icon of its own, and Chrome has a remark about the equalizer.
  const real=logs.filter(l=>!/404|slider-vertical/.test(l));ok('no errors',!real.length,real.slice(0,5).join(' | '))});
