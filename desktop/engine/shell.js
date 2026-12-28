'use strict';
// ---------- Bars
const EDGES=['top','bottom','left','right'];
function lit(){for(const o of S.widgets)if(o.tone==='clear'&&wEl[o.id])wEl[o.id].e.classList.toggle('lit',lumAt(rectOf(o))>.68);if(S.barStyle==='bare')for(const b of document.querySelectorAll('.blk')){const r=b.getBoundingClientRect();b.classList.toggle('lit',lumAt({x:r.x,y:r.y,w:r.width,h:r.height})>.68)}}
function drawBars(){
  let n=0;
  for(const g of EDGES){const b=$('bar-'+g);b.innerHTML='';const full=S.bars[g].some(z=>z.length);b.classList.toggle('none',!full);
    S.bars[g].forEach((z,zi)=>{const h=el(`<div class="zone" data-g="${g}" data-z="${zi}"></div>`);b.append(h);
      z.forEach((k,i)=>{const e=el(`<div class="blk" data-b="${k}" data-i="${i}" title="${BL[k].n}"></div>`);e.style.setProperty('--dl',n++*28+'ms');e.vert=g==='left'||g==='right';e.edge=g;h.append(e);owned(e,()=>BL[k].mk(e));if(e.dataset.act||e.dataset.pop||e.dataset.app){e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',BL[k].n)}})})}
  pads();emit('ws')}
function pads(){const bm=['full','notch','under','hug','frame','flare','hud','tint'].includes(S.barStyle)?0:Math.min(S.gap,10);for(const[g,k]of[['top','T'],['bottom','B'],['left','L'],['right','R']]){PAD[k]=S.hide||!S.bars[g].some(z=>z.length)?(S.barStyle==='frame'?10:0):S.barSize+bm;R.style.setProperty('--pad'+k,PAD[k]+'px')}}
let popE=null;
function pop(b,k){const was=popE?.k;closePop();if(was===k)return;const p=el('<div class="pop box" style="padding:0;height:9rem"><div class="wg" style="position:absolute;inset:0"><div style="border-radius:0;animation:none"></div></div></div>');p.k=k;popE=p;B.append(p);owned(p,()=>WG[k].mk(p.firstChild.firstChild,{v:k==='music'?'wide':'graph'}));
  const r=b.getBoundingClientRect(),w0=p.offsetWidth,h0=p.offsetHeight,g=b.edge;let x=r.left+r.width/2-w0/2,y=g==='bottom'?r.top-h0-10:r.bottom+10;if(g==='left'){x=r.right+10;y=r.top}if(g==='right'){x=r.left-w0-10;y=r.top}
  p.style.left=Math.max(8,Math.min(innerWidth-w0-8,x))+'px';p.style.top=Math.max(8,Math.min(innerHeight-h0-8,y))+'px';p.style.setProperty('--oy',g==='bottom'?'100%':'0')}
function closePop(){popE?.remove();popE=null}

// ---------- Widgets on the desktop
const[COL,ROW]=GRID,wEl={};
const space=()=>{const g=S.gap;return{x:PAD.L+g,y:PAD.T+g,w:innerWidth-PAD.L-PAD.R-2*g,h:innerHeight-PAD.T-PAD.B-2*g}};
const rectOf=o=>{const a=space();return{x:a.x+o.x/COL*a.w,y:a.y+o.y/ROW*a.h,w:o.w/COL*a.w,h:o.h/ROW*a.h}};
function under(){const L=desks[cur].w.filter(w=>!w.fl||w.full||innerWidth<760).map(w=>w.r),h=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;if(B.classList.contains('side')){const w=23*rem()+S.gap*2;L.push({x:S.panel==='left'?0:innerWidth-PAD.R-w,y:0,w,h:innerHeight})}for(const o of S.widgets){const r=rectOf(o);wEl[o.id]?.e.classList.toggle('under',!B.classList.contains('edit')&&L.some(q=>h(q,r)))}}
function place(e,o){const r=rectOf(o);slide(e,r,e.classList.contains('drag'));e.style.left=r.x+'px';e.style.top=r.y+'px';e.style.width=r.w+'px';e.style.height=r.h+'px';e.classList.toggle('up',o.y<4)}
function widget(o,i=0){const e=el(`<div class="wg ${o.tone||'surface'}"><div class="${o.tone==='clear'?'':'box'}"></div></div>`);e.firstChild.style.setProperty('--dl',i*45+'ms');owned(e,()=>WG[o.t].mk(e.firstChild,o));return e}
function drawWidgets(){
  const live=new Set();S.widgets.forEach((o,i)=>{const key=[o.t,o.v,o.tone].join();let c=wEl[o.id];
    if(c&&c.key!==key){c.e.remove();c=null}
    if(!c){c=wEl[o.id]={key,e:widget(o,i)};c.e.dataset.id=o.id;$('wid').append(c.e);c.e.append(el(`<div class="tools"><button data-w="v">${WG[o.t].vs.length>1?'Style':'Refresh'}</button><button data-w="tone">Colour</button><button data-w="copy" aria-label="Copy">${ic('plus')}</button><button data-w="x" aria-label="Remove">${ic('x')}</button></div>`),el('<div class="grip"></div>'));if(o.id===sel)c.e.classList.add('sel')}
    place(c.e,o);live.add(o.id)});
  for(const id in wEl)if(!live.has(id)){const e=wEl[id].e;delete wEl[id];e.classList.add('gone');setTimeout(()=>e.remove(),320)}}
function drawSide(){const s=$('side');s.innerHTML='';S.panelW.forEach((t,i)=>{const e=widget({t,v:t==='music'?'wide':t==='battery'?'bar':WG[t].vs[0]});e.style.height=({toggles:12,sliders:7.5,music:8.5,calendar:17,missions:14,load:10,battery:5.5,backup:12,clock:15,timer:17,visual:7,weather:6,note:11,date:10}[t]||10)+'rem';e.style.transitionDelay=i*45+'ms';s.append(e)})}

// ---------- Windows and desktops
const N=5,desks=Array.from({length:N},()=>{const d=el('<div class="desk"></div>');$('desks').append(d);return{d,w:[],on:null}});let cur=0,z=10;
function area(){const a=space();if(innerWidth>900&&B.classList.contains('side')){a.w-=23*rem()+S.gap;if(S.panel==='left')a.x+=23*rem()+S.gap}return a}
const rem=()=>parseFloat(getComputedStyle(R).fontSize);
function put(w,r){w.r=r;const e=w.e,t=`translate3d(${r.x}px,${r.y}px,0)`;if(e.moved){const m=new DOMMatrix(e.style.transform);e.was={...e.was,x:m.e,y:m.f}}
  if(!w.drag){slide(e,{...r},w.desk!==cur||e.classList.contains('drag'),t);e.moved=false;e.style.transform=t}e.style.width=r.w+'px';e.style.height=r.h+'px'}
let was=null;
function tile(){
  if(was!==S.tile){const f=S.tile==='float';if(was!==null&&(f||was==='float')){const A=area();desks.forEach(D=>D.w.forEach((w,i)=>{if(f&&!w.fl)w.r={x:A.x+40+i*34,y:A.y+30+i*30,w:A.w*.45,h:A.h*.55};w.fl=f||!!w.app.float}))}was=S.tile}
  pads();S.widgets.forEach(o=>wEl[o.id]&&place(wEl[o.id].e,o));const g=S.gap,hz=S.slide==='horizontal';
  desks.forEach((D,di)=>{D.d.style[hz?'left':'top']=di*100+'%';D.d.style[hz?'top':'left']=0;let a=area();const A={...a},small=innerWidth<760;
    const L=D.w.filter(w=>!w.fl||small),n=L.length;
    for(const w of D.w){w.e.classList.toggle('float',!!w.fl&&!small);w.e.classList.toggle('full',!!w.full);if(w.fl&&!small)put(w,w.full?{...A}:fitIn(w.r,A))}
    L.forEach((w,i)=>{let r;if(w.full)r={...A};
      else if(S.tile==='stack')r={...A,x:A.x+i*18,y:A.y+i*18,w:A.w-(n-1)*18,h:A.h-(n-1)*18};
      else if(small)r={x:A.x,w:A.w,h:(A.h-g*(n-1))/n,y:A.y+i*((A.h-g*(n-1))/n+g)};
      else if(S.tile==='columns')r={y:A.y,h:A.h,w:(A.w-g*(n-1))/n,x:A.x+i*((A.w-g*(n-1))/n+g)};
      else if(S.tile==='main')r=n===1?{...A}:i===0?{...A,w:A.w*.58-g/2}:{x:A.x+A.w*.58+g/2,w:A.w*.42-g/2,h:(A.h-g*(n-2))/(n-1),y:A.y+(i-1)*((A.h-g*(n-2))/(n-1)+g)};
      else if(S.tile==='grid'||n>6){const c=Math.ceil(Math.sqrt(n)),q=Math.ceil(n/c),y=i/c|0,k=y===q-1?n-c*(q-1):c,W=(A.w-g*(k-1))/k,H=(A.h-g*(q-1))/q;r={x:A.x+(i%c)*(W+g),y:A.y+y*(H+g),w:W,h:H}}
      else if(i===n-1)r={...a};
      else if(a.w>a.h*1.05){const W=(a.w-g)/2;r={...a,w:W};a={...a,x:a.x+W+g,w:W}}else{const H=(a.h-g)/2;r={...a,h:H};a={...a,y:a.y+H+g,h:H}}
      put(w,r)})});
  B.classList.toggle('work',desks[cur].w.length>0);under();lit();$('desks').style.transform=hz?`translateX(${-cur*100}%)`:`translateY(${-cur*100}%)`}
const fitIn=(r,A)=>{const w=Math.min(r.w,A.w),h=Math.min(r.h,A.h);return{w,h,x:Math.max(A.x-w*.6,Math.min(A.x+A.w-w*.3,r.x)),y:Math.max(A.y,Math.min(A.y+A.h-50,r.y))}};
function focus(w){const D=desks[cur];D.on=w||null;D.w.forEach(x=>x.e.classList.toggle('on',x===w));if(w)w.e.style.zIndex=++z;emit('ws')}
function go(n){cur=Math.max(0,Math.min(N-1,n));tile();focus(desks[cur].on);if(S.zoom)$('wall').animate({transform:['scale(1)','scale(1.045)','scale(1)']},{duration:still?1:650,easing:'ease-in-out'})}
function openW(id,o={}){
  const app=APPS[id]||APPS.empty,n=o.desk??cur,Dk=desks[n],A=area(),w={app,id,desk:n,arg:o.arg,auto:o.auto,fl:o.fl??(app.float||S.tile==='float')};
  const W=Math.min(A.w,id==='settings'?Math.max(760,innerWidth*.5):innerWidth*.42),H=Math.min(A.h,id==='settings'?innerHeight*.74:innerHeight*.52),k=Dk.w.filter(x=>x.fl).length*26;w.r={x:A.x+(A.w-W)/2+k,y:A.y+(A.h-H)/2+k,w:W,h:H};
  w.e=el(`<div class="win"><section class="box"><header>${ic(app.i)}<span class="ell">${app.n}</span><button data-x="float" aria-label="Let it float">${ic('win')}</button><button data-x="full" aria-label="Full size">${ic('full')}</button><button data-x="close" aria-label="Close">${ic('x')}</button></header><div class="body"></div></section><div class="grip"></div></div>`);
  w.e.style.transition='none';Dk.d.append(w.e);Dk.w.forEach(x=>x.full=false);Dk.w.push(w);tile();w.e.offsetWidth;w.e.style.transition='';
  owned(w.e,()=>app.make(w.e.querySelector('.body'),w));
  w.e.addEventListener('pointerdown',()=>{if(Dk.on!==w)focus(w)});w.e.addEventListener('pointerenter',()=>{if(S.hover&&Dk.on!==w)focus(w)});
  const h=w.e.querySelector('header');h.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))drag(w,e)});h.ondblclick=e=>{if(!e.target.closest('button'))full(w)};
  h.onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x==='close')closeW(w);if(x==='full')full(w);if(x==='float')floatW(w)};
  w.e.querySelector('.grip').addEventListener('pointerdown',e=>{const r={...w.r};w.e.classList.add('drag');track(e,(dx,dy)=>put(w,{...r,w:Math.max(300,r.w+dx),h:Math.max(180,r.h+dy)}),()=>w.e.classList.remove('drag'))});
  if(n===cur)focus(w);else{Dk.on=w;emit('ws')}return w}
function closeW(w){if(!w)return;const Dk=desks[w.desk],i=Dk.w.indexOf(w);if(i<0)return;Dk.w.splice(i,1);w.e.classList.add('out');setTimeout(()=>w.e.remove(),still?0:220);tile();if(Dk.on===w){if(w.desk===cur)focus(Dk.w[Math.max(0,i-1)]);else Dk.on=null}emit('ws')}
function full(w){if(!w)return;const v=!w.full;desks[w.desk].w.forEach(x=>x.full=false);w.full=v;if(!w.fl&&v)w.e.style.zIndex=++z;if(w.fl){if(v)w.old={...w.r};else if(w.old)w.r=w.old}tile()}
function floatW(w){if(!w)return;w.fl=!w.fl;if(w.fl){const A=area();w.r={x:A.x+A.w*.25,y:A.y+A.h*.18,w:A.w*.5,h:A.h*.6}}tile();focus(w)}
function track(e,mv,up){const x=e.clientX,y=e.clientY,t=e.currentTarget;e.preventDefault();e.stopPropagation();const f=v=>mv(v.clientX-x,v.clientY-y,v),u=v=>{removeEventListener('pointermove',f);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);up?.(v)};addEventListener('pointermove',f);addEventListener('pointerup',u);addEventListener('pointercancel',u)}
function drag(w,e){focus(w);const r={...w.r},Dk=desks[w.desk];let last=0;if(w.full)return;
  track(e,(dx,dy,v)=>{if(!w.drag){if(Math.hypot(dx,dy)<6)return;w.drag=true;w.e.mv?.cancel();w.e.moved=true;w.e.classList.add('drag')}w.e.style.transform=`translate3d(${r.x+dx}px,${r.y+dy}px,0)`;if(w.fl){w.r={...w.r,x:r.x+dx,y:r.y+dy};return}
    const o=Dk.w.find(q=>q!==w&&!q.fl&&v.clientX>q.r.x&&v.clientX<q.r.x+q.r.w&&v.clientY>q.r.y&&v.clientY<q.r.y+q.r.h);if(o&&performance.now()-last>320){last=performance.now();const a=Dk.w.indexOf(w),b=Dk.w.indexOf(o);Dk.w[a]=o;Dk.w[b]=w;tile()}},
  ()=>{w.drag=false;w.e.classList.remove('drag');tile()})}
function start(k,arg){if(k==='walls'&&!arg)return toggle('strip');for(let i=0;i<N&&!arg;i++){const w=desks[i].w.find(x=>x.id===k);if(w){if(w===desks[cur].on&&i===cur&&!B.classList.contains('launch'))return closeW(w);go(i);focus(w);return w}}return openW(k,{arg})}
const ask=t=>openW('claude',{arg:t});

// ---------- Layouts
const mine=()=>store.get('mine')||{};
const openAll=L=>{desks.forEach(d=>[...d.w].forEach(w=>w.auto&&closeW(w)));L.forEach((a,i)=>setTimeout(()=>openW(a,{auto:true,desk:0}),still?0:120+i*130))};
function use(k,own0){const o=own0?clean(mine()[k]):pre(k),keep={name:S.name,keys:S.keys,pins:S.pins,css:S.css,eq:S.eq,idle:S.idle,rotate:S.rotate};if(own0)delete keep.pins;
  pt=[.5,.5];set({...o,...keep});openAll(!own0&&LAYOUTS[k]?.open||[]);toast((own0?k:LAYOUTS[k].n)+' is on.')}
function shuffle(){pt=[Math.random(),Math.random()];set(surprise())}
const nextWall=(d=1)=>set({wall:WALLS[(WALLS.findIndex(x=>x.id===S.wall)+d+WALLS.length)%WALLS.length].id});
setInterval(()=>{if(S.rotate&&Date.now()-rot>S.rotate*6e4&&!document.hidden){rot=Date.now();nextWall()}if(S.idle&&Date.now()-act>S.idle*6e4&&!B.classList.contains('locked'))lock(true)},5000);let rot=Date.now(),act=Date.now();for(const e of['pointermove','keydown','pointerdown'])addEventListener(e,()=>act=Date.now(),{passive:true});
// site is the name a picture has on the setups site. Such a picture is only stored, and its id is given back.
async function addWall(file,site){if(!file)return;try{const u=URL.createObjectURL(file),i=await load(u),mk=(W,H,q)=>{const k=Math.min(1,Math.max(W/i.naturalWidth,H/i.naturalHeight)),c=document.createElement('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};const x={id:'own'+Date.now(),n:(site?'From a setup':file.name.replace(/\.\w+$/,'')).slice(0,30),...site&&{site},src:mk(1920,1080,.88),th:mk(208,117,.7),own:1};URL.revokeObjectURL(u);WALLS.unshift(x);thumbs[x.id]=await load(x.th);await db('put',x).catch(()=>toast('Added, but only until you close this page.'));if(!site)set({wall:x.id});emit('walls');return x.id}catch{if(!site)toast('That file is not a picture I can open.')}}
function dropWall(id){const i=WALLS.findIndex(x=>x.id===id&&x.own);if(i<0)return;WALLS.splice(i,1);db('del',id).catch(()=>{});if(S.wall===id)set({wall:'w16'});emit('walls')}
const db=(op,v)=>new Promise((r,x)=>{const o=indexedDB.open('usbkit',1);o.onupgradeneeded=()=>o.result.createObjectStore('w',{keyPath:'id'});o.onerror=x;o.onsuccess=()=>{const t=o.result.transaction('w','readwrite').objectStore('w'),q=op==='put'?t.put(v):op==='del'?t.delete(v):t.getAll();q.onsuccess=()=>r(q.result);q.onerror=x}});

// ---------- Overlays
function toggle(k,v){v=B.classList.toggle(k,v);closePop();if(k==='launch'){if(v){B.classList.remove('strip','over');$('lart').style.cssText=bg(S.wall);$('q').value='';find();$('q').focus()}else $('q').blur()}
  if(k==='strip'&&v)strip();if(k==='over'&&v)overview();if(k==='edit'){sel=null;document.querySelectorAll('.wg.sel').forEach(e=>e.classList.remove('sel'));B.classList.remove('side','strip','launch','adding')}if(k==='side')tile();under()}
function lock(v){if(v){drawLock($('lock'));for(const c of['launch','strip','side','over','edit','adding'])B.classList.remove(c);closePop();document.activeElement?.blur()}B.classList.toggle('locked',v);if(!v)tile()}
function strip(){const h=$('strip').firstElementChild;h.innerHTML='';for(const x of WALLS){const b=el(`<button class="w ${x.id===S.wall?'on':''}" data-id="${x.id}"><div class="art" style="background-image:url('${x.th}')"></div><p class="ell"></p></button>`);b.lastChild.textContent=x.n;h.append(b)}h.querySelector('.on')?.scrollIntoView({inline:'center',block:'nearest'})}
function overview(){const h=$('over');h.innerHTML='';desks.forEach((D,i)=>{const b=el(`<button class="${i===cur?'on':''}" style="${bg(S.wall)}" aria-label="Desktop ${i+1}">${D.w.map(w=>`<i style="left:${w.r.x/innerWidth*100}%;top:${w.r.y/innerHeight*100}%;width:${w.r.w/innerWidth*100}%;height:${w.r.h/innerHeight*100}%">${w.app.n}</i>`).join('')}<b>${i+1}</b></button>`);b.onclick=()=>{toggle('over',false);go(i)};h.append(b)});const p=el('<button style="background:var(--s1);color:var(--tx)">Surprise me</button>');p.onclick=()=>{toggle('over',false);shuffle()};h.append(p)}

// ---------- Search
let hits=[],hi=0;
const plain=s=>s.toLowerCase();
function pool(){return[...Object.keys(APPS).filter(k=>k!=='empty').map(k=>({n:APPS[k].n,d:APPS[k].info,i:APPS[k].i,go:()=>k==='walls'?openW('walls'):start(k)})),
  ...Object.entries({edit:['Edit the desktop','Move bars and widgets','pen'],shuffle:['Surprise me','A random new look','dice'],panel:['Quick panel','Sliders and switches','gear'],over:['All desktops','See everything open','win'],lock:['Lock','Show the lock screen','lock'],mode:['Light or dark','Switch the mode','moon'],undo:['Undo','Take back the last change','undo']}).map(([k,v])=>({n:v[0],d:v[1],i:v[2],go:()=>ACT[k][1]()})),
  ...Object.keys(LAYOUTS).map(k=>({n:LAYOUTS[k].n,d:'Layout',i:'bars',x:1,go:()=>use(k)})),...Object.keys(mine()).map(k=>({n:k,d:'Your layout',i:'bars',x:1,go:()=>use(k,true)})),
  ...Object.entries(PG).flatMap(([p,g])=>(g.rows||[]).filter(r=>r.l&&r.t!=='head').map(r=>({n:r.l,d:'Settings, '+g.n,i:g.i,x:1,go:()=>openSet(p,r.l)}))),...WALLS.map(x=>({n:x.n,d:'Wallpaper',i:'img',x:1,go:()=>set({wall:x.id})}))]}
function find(){const q=plain($('q').value.trim());hits=pool().filter(h=>q?plain(h.n+' '+h.d).includes(q):!h.x);if(q)hits.sort((a,b)=>plain(b.n).startsWith(q)-plain(a.n).startsWith(q));
  if(/^=?[\d\s.+*/()%-]+$/.test(q)&&/\d\s*[-+*/%]\s*[\d(]/.test(q))try{const v=Function('"use strict";return('+q.replace(/^=/,'')+')')();if(Number.isFinite(v))hits.unshift({n:String(+v.toFixed(8)),d:'Press Enter to copy',i:'plus',go:()=>navigator.clipboard?.writeText(String(v)).then(()=>toast('Copied.'),()=>{})})}catch{}
  if(q)hits.push({n:'Ask Claude',d:$('q').value,i:'spark',go:()=>ask($('q').value.trim())});hits=hits.slice(0,40);hi=0;rowsL()}
function rowsL(){$('hits').innerHTML=hits.map((h,i)=>`<button class="li ${i===hi?'on':''}" tabindex="-1" data-i="${i}"><span class="app">${ic(h.i)}</span><span class="ell">${esc(h.n)}</span><span class="dm ell" style="max-width:45%">${esc(h.d)}</span></button>`).join('')}
function mark(i){hi=(i+hits.length)%hits.length;[...$('hits').children].forEach((b,n)=>b.classList.toggle('on',n===hi));$('hits').children[hi]?.scrollIntoView({block:'nearest'})}
function pick(){const h=hits[hi];if(!h)return;h.go();toggle('launch',false)}

// ---------- Edit mode: everything can be dragged
let sel=null;
const upd=(id,p)=>set({widgets:S.widgets.map(o=>o.id===id?{...o,...p}:o)}),half=n=>Math.round(n*2)/2;
$('wid').addEventListener('pointerdown',e=>{if(!B.classList.contains('edit'))return;const g=e.target.closest('.wg'),t=e.target.closest('[data-w]');document.querySelectorAll('.wg.sel').forEach(x=>x!==g&&x.classList.remove('sel'));sel=g?.dataset.id||null;if(!g)return;g.classList.add('sel');const o=S.widgets.find(x=>x.id===sel);if(!o)return;
  if(t){e.preventDefault();const k=t.dataset.w,V=WG[o.t].vs;if(k==='x'){sel=null;return set({widgets:S.widgets.filter(x=>x.id!==o.id)})}if(k==='copy'){const c=w(o.t,o.v,Math.min(COL-o.w,o.x+1.5),Math.min(ROW-o.h,o.y+1.5),o.w,o.h,o.tone);sel=c.id;g.classList.remove('sel');return set({widgets:[...S.widgets,c]})}return upd(o.id,k==='v'?{v:V[(V.indexOf(o.v)+1)%V.length]}:{tone:TONES[(TONES.indexOf(o.tone)+1)%TONES.length]})}
  const a=space(),cx=a.w/COL,cy=a.h/ROW,rs=e.target.classList.contains('grip');let n={...o};g.classList.add('drag');
  track(e,(dx,dy)=>{n=rs?{...o,w:Math.max(3,Math.min(COL-o.x,half(o.w+dx/cx))),h:Math.max(2,Math.min(ROW-o.y,half(o.h+dy/cy)))}:{...o,x:Math.max(0,Math.min(COL-o.w,half(o.x+dx/cx))),y:Math.max(0,Math.min(ROW-o.h,half(o.y+dy/cy)))};place(g,n)},()=>{g.classList.remove('drag');if(n.x!==o.x||n.y!==o.y||n.w!==o.w||n.h!==o.h)upd(o.id,n)})});
for(const g of EDGES)$('bar-'+g).addEventListener('pointerdown',e=>{if(!B.classList.contains('edit'))return;const b=e.target.closest('.blk');if(!b)return;const zn=b.parentNode,from=[zn.dataset.g,+zn.dataset.z,+b.dataset.i],gh=b.cloneNode(true),r=b.getBoundingClientRect();gh.classList.add('ghost');gh.style.cssText+=`;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;let over=null;
  track(e,(dx,dy,v)=>{if(!gh.isConnected){if(Math.hypot(dx,dy)<5)return;B.append(gh);b.classList.add('lift')}gh.style.left=r.left+dx+'px';gh.style.top=r.top+dy+'px';over=null;document.querySelectorAll('.zone').forEach(q=>{const c=q.getBoundingClientRect(),h=v.clientX>c.left-24&&v.clientX<c.right+24&&v.clientY>c.top-24&&v.clientY<c.bottom+24;q.classList.toggle('over',h&&!over);if(h&&!over)over=q})},
  v=>{gh.remove();b.classList.remove('lift');document.querySelectorAll('.zone.over').forEach(q=>q.classList.remove('over'));if(!v||Math.hypot(v.clientX-e.clientX,v.clientY-e.clientY)<5)return;const nb=clone(S.bars),k=nb[from[0]][from[1]].splice(from[2],1)[0];
    if(over){const vt=['left','right'].includes(over.dataset.g);let i=[...over.children].filter(c=>c!==b).findIndex(c=>{const q=c.getBoundingClientRect();return vt?v.clientY<q.top+q.height/2:v.clientX<q.left+q.width/2});const L=nb[over.dataset.g][+over.dataset.z];if(i<0)i=L.length;L.splice(i,0,k)}else toast(BL[k].n+' taken off the bar.');set({bars:nb})})},true);
function addList(){const d=$('add');d.innerHTML=`<div class="row sb"><h2>Add something</h2><button class="btn q" data-c>Close</button></div><h3 style="margin:1rem 0 .6rem;font:600 1rem var(--font);color:var(--p)">Widgets for the desktop</h3><div class="cards">${Object.entries(WG).map(([k,g])=>`<button class="li" data-wg="${k}">${ic(g.i)}<span style="flex:1">${g.n}</span></button>`).join('')}</div><h3 style="margin:1.2rem 0 .6rem;font:600 1rem var(--font);color:var(--p)">Blocks for the bars</h3><div class="cards">${Object.entries(BL).map(([k,g])=>`<button class="li" data-bl="${k}">${ic(g.i)}<span style="flex:1">${g.n}</span></button>`).join('')}</div>`;B.classList.add('adding')}
$('add').onclick=e=>{const b=e.target.closest('button');if(!b)return;B.classList.remove('adding');if(b.dataset.wg){const g=WG[b.dataset.wg],o=w(b.dataset.wg,g.vs[0],half((COL-g.w)/2),half((ROW-g.h)/2-3),g.w,g.h,['clock','weather','photo'].includes(b.dataset.wg)?'clear':'surface');sel=o.id;document.querySelectorAll('.wg.sel').forEach(x=>x.classList.remove('sel'));set({widgets:[...S.widgets,o]})}
  if(b.dataset.bl){const nb=clone(S.bars),g=EDGES.find(q=>nb[q].some(q2=>q2.length))||'top';nb[g][2].unshift(b.dataset.bl);set({bars:nb});toast(BL[b.dataset.bl].n+' added. Drag it anywhere.')}};
$('edit').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;({add:addList,undo,redo,shuffle,settings:()=>{toggle('edit',false);start('settings')},done:()=>toggle('edit',false)})[k]?.()};

// ---------- Settings. Each line below is one setting; add a line and it shows up here and in Search.
const seg=(k,l,o,d)=>({k,l,d,t:'seg',o}),rg=(k,l,a,b,u='',d,st=1)=>({k,l,d,t:'range',a,b,u,st}),tg=(k,l,d)=>({k,l,d,t:'tog'}),head=l=>({l,t:'head'});
const FONTS={'Segoe UI':'"Segoe UI Variable Text","Segoe UI",system-ui',Bahnschrift:'Bahnschrift,"Segoe UI"',Condensed:'"Bahnschrift SemiCondensed",Bahnschrift',Cascadia:'"Cascadia Mono",Consolas,monospace',Georgia:'Georgia,serif',Sitka:'"Sitka Text",Georgia,serif',Handwriting:'"Segoe Print",cursive','Ink Free':'"Ink Free",cursive',Black:'"Segoe UI Black","Segoe UI"',Impact:'Impact,sans-serif',Gabriola:'Gabriola,serif'};
const fo=o=>o.map(n=>[FONTS[n],n]);
const PG={
 layouts:{n:'Layouts',i:'grid',draw:drawLayouts,rows:[]},
 wall:{n:'Wallpaper',i:'img',draw:drawWalls,rows:[seg('strip','Picture list',[['row','Row'],['slant','Slanted']]),seg('trans','How it changes',[['circle','Circle'],['wipe','Wipe'],['slant','Slant'],['curtain','Curtain'],['rise','Rise'],['zoom','Zoom'],['fade','Fade']]),seg('fx','Weather on top',[['none','None'],['petals','Petals'],['snow','Snow'],['rain','Rain'],['fireflies','Fireflies'],['stars','Stars'],['leaves','Leaves'],['bubbles','Bubbles'],['embers','Embers'],['dust','Dust']]),rg('blur','Blur',0,40,' px'),rg('dim','Darken',0,80,'%'),rg('depth','Follows the mouse',0,4,'x','0 keeps it still',.5),tg('zoom','Breathes when you change desktops'),rg('rotate','New one every',0,60,' min','0 is never')]},
 colour:{n:'Colours',i:'brush',rows:[seg('src','Colours come from',[['wall','The wallpaper'],['custom','My own colour']]),{k:'pick',l:'Main colour from the picture',t:'swatch'},{k:'seed',l:'My own colour',t:'color'},seg('style','Mood',[['soft','Soft'],['vivid','Vivid'],['deep','Deep'],['duo','Two colours'],['mono','Grey']]),seg('mode','Light or dark',[['dark','Dark'],['light','Light'],['auto','Follow the picture']]),seg('icons','App icons',[['mono','One colour'],['colour','Colourful'],['shape','In a shape'],['plain','Plain'],['round','Round'],['ring','Outlined'],['fill','Filled']])]},
 shape:{n:'Shape',i:'win',rows:[rg('radius','Round corners',0,44,' px'),{k:'shape',l:'Shape of small things',t:'shapes'},rg('gap','Space between things',0,40,' px'),rg('border','Outline',0,6,' px'),rg('solid','How solid panels are',20,100,'%'),rg('glass','Glass blur',0,40,' px','Needs a stronger PC'),tg('shadow','Shadows'),rg('scale','Size of everything',70,150,'%','',5)]},
 bars:{n:'Bars',i:'bars',rows:[{l:'Drag blocks to any edge',d:'Or press E at any time',t:'btn',n:'Edit the desktop',f:()=>toggle('edit',true)},seg('barStyle','Bar style',[['pills','Pills'],['join','Joined'],['float','Floating'],['full','Full width'],['slant','Slanted'],['notch','Notch'],['under','Underline'],['outline','Outline'],['bare','No background'],['cells','Tiles'],['link','Linked'],['hug','Hugging'],['frame','Frame'],['flare','Melted'],['hud','Control room'],['tint','Coloured text'],['stripe','Striped']]),{l:'Try a random bar',t:'btn',n:'Surprise me',f:()=>set(surpriseBar())},rg('barSize','Thickness',24,96,' px'),rg('barLen','Length',40,100,'%'),rg('barText','Text and icons',70,160,'%','',5),rg('barGap','Space between blocks',0,24,' px'),tg('hide','Hide until I point at the edge'),seg('wsStyle','Desktops show as',[['dots','Dots'],['numbers','Numbers'],['linked','Linked numbers'],['icons','App icons'],['morph','Shapes'],['trace','Line'],['bars','Bars'],['pac','Maze'],['tabs','Tabs'],['box','Boxed number'],['discs','Number discs']]),head('Dock'),seg('dockFx','When I point at an icon',[['wave','Wave'],['swell','One grows'],['lift','Lifts'],['glow','Lights up'],['none','Nothing']]),rg('dockZoom','How much icons grow',0,100,'%','For Wave and One grows',5),rg('dockSize','Icon size',50,100,'%','Compared to the bar'),rg('dockGap','Space between icons',0,32,' px'),seg('dockMark','Open apps show',[['dot','A dot'],['line','A line'],['ring','A ring'],['none','Nothing']]),{k:'pins',l:'Apps in the dock',t:'chips',from:()=>Object.keys(APPS).filter(k=>k!=='empty').map(k=>[k,APPS[k].n])}]},
 windows:{n:'Windows',i:'full',rows:[seg('tile','How windows arrange',[['dwindle','Spiral'],['main','Main and side'],['columns','Columns'],['grid','Grid'],['stack','Stack'],['float','Float']]),tg('titles','Title bars'),rg('fade','Windows in the background',40,100,'%'),tg('hover','Point at a window to choose it')]},
 motion:{n:'Motion',i:'motion',rows:[seg('ease','Feeling',[['smooth','Smooth'],['spring','Springy'],['bounce','Bouncy'],['snappy','Snappy'],['none','No motion']]),rg('speed','Speed',30,250,'%','',5),seg('open','Windows open with',[['pop','Pop'],['rise','Rise'],['fade','Fade']]),seg('slide','Desktops slide',[['vertical','Up and down'],['horizontal','Sideways']])]},
 text:{n:'Text and clock',i:'font',rows:[seg('font','Text',fo(['Segoe UI','Bahnschrift','Cascadia','Georgia','Sitka','Ink Free'])),{k:'font',l:'Any font on this PC',d:'Type its name',t:'text'},seg('head','Titles and big numbers',fo(['Black','Bahnschrift','Condensed','Cascadia','Georgia','Impact','Handwriting','Gabriola'])),{k:'head',l:'Any font for titles',d:'Type its name',t:'text'},tg('h12','12-hour clock'),tg('secs','Show seconds'),{k:'name',l:'Your name',d:'For the greeting. Stays on this PC',t:'text',ph:'Name'}]},
 lock:{n:'Lock screen',i:'lock',rows:[{k:'lock',l:'Lock screen style',t:'locks'},{k:'lockShape',l:'Shape of the picture',t:'shapes'},rg('idle','Lock by itself after',0,30,' min','0 is never'),{l:'See it now',t:'btn',n:'Lock',f:()=>lock(true)}]},
 panels:{n:'Search and panel',i:'search',rows:[seg('lPos','Search opens',[['top','At the top'],['center','In the middle'],['bottom','At the bottom']]),tg('lPic','Picture beside search'),seg('panel','Quick panel side',[['left','Left'],['right','Right']]),{k:'panelW',l:'What the panel shows',t:'chips',from:()=>['toggles','sliders','music','calendar','load','battery','missions','backup','timer','visual','note','weather','date'].map(k=>[k,WG[k].n])}]},
 keys:{n:'Shortcuts',i:'keys',draw:drawKeys,rows:[]},
 code:{n:'Advanced',i:'code',rows:[{k:'css',l:'Your own CSS',d:'For anything the settings do not cover. Colours: --p, --t, --s1, --tx',t:'css'},{l:'Save everything to a file',t:'btn',n:'Save file',f:exportS},{l:'Load a file',t:'file',n:'Load file',acc:'.json',f:importS},{l:'Start over',d:'You can undo this',t:'btn',n:'Reset',q:1,f:()=>{set(pre('blossom'));toast('Back to the start. Ctrl+Z brings yours back.')}}]},
};
function openSet(p,l){let x=desks[cur].w.find(q=>q.id==='settings');if(!x)x=openW('settings');focus(x);x.go(p,l)}
let lastP='layouts';
function settings(b,w0){b.classList.add('set');b.innerHTML=`<div class="rail">${Object.entries(PG).map(([k,g])=>`<button data-p="${k}" title="${g.n}" aria-label="${g.n}">${ic(g.i)}</button>`).join('')}</div><div class="page"></div>`;const P=b.lastChild;
  w0.go=(p,l)=>{lastP=p;b.querySelectorAll('.rail button').forEach(x=>x.classList.toggle('on',x.dataset.p===p));P.innerHTML=`<div class="phead"><h2>${PG[p].n}</h2><div class="row"><button class="btn q" data-u aria-label="Undo">${ic('undo')}</button><button class="btn" data-z>${ic('dice')}Surprise me</button></div></div><div></div>`;P.querySelector('[data-u]').onclick=undo;P.querySelector('[data-z]').onclick=shuffle;const c=P.lastChild;owned(c,()=>PG[p].draw?PG[p].draw(c):rowsIn(c,PG[p].rows));P.scrollTop=0;if(l){const r=[...P.querySelectorAll('.opt')].find(x=>x.dataset.l===l);if(r){r.scrollIntoView({block:'center'});r.animate({background:['var(--p)','var(--s2)']},{duration:1100})}}};
  b.firstChild.onclick=e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(p)w0.go(p)};w0.go(lastP)}
function rowsIn(h,L){for(const r of L){if(r.t==='head'){h.append(el(`<h3>${r.l}</h3>`));continue}const wide=['locks','chips','css'].includes(r.t)||(r.t==='seg'&&r.o.length>4),o=el(`<div class="opt ${wide?'wide':''}" data-l="${esc(r.l)}"><div>${r.l}${r.d?`<small>${r.d}</small>`:''}</div></div>`);o.append(ctrl(r));h.append(o)}}
function ctrl(r){const k=r.k;let c,s=()=>{};
  if(r.t==='range'){c=el(`<div class="rg"><input type="range" min="${r.a}" max="${r.b}" step="${r.st}" aria-label="${r.l}"><output></output></div>`);const i=c.firstChild;s=()=>{i.value=S[k];i.style.setProperty('--v',(S[k]-r.a)/(r.b-r.a)*100+'%');c.lastChild.textContent=S[k]+r.u};i.oninput=()=>set({[k]:+i.value})}
  else if(r.t==='seg'){c=el(`<div class="seg">${r.o.map((o,i)=>`<button data-i="${i}">${o[1]}</button>`).join('')}</div>`);if(k==='font'||k==='head')r.o.forEach((o,i)=>c.children[i].style.fontFamily=o[0]);s=()=>r.o.forEach((o,i)=>c.children[i].classList.toggle('on',o[0]===S[k]));c.onclick=e=>{const i=e.target.closest('[data-i]')?.dataset.i;if(i)set({[k]:r.o[i][0]})}}
  else if(r.t==='tog'){c=el(`<button class="sw" role="switch" aria-label="${r.l}"></button>`);s=()=>{c.classList.toggle('on',S[k]);c.setAttribute('aria-checked',S[k])};c.onclick=()=>set({[k]:!S[k]})}
  else if(r.t==='color'){c=el(`<input type="color" aria-label="${r.l}">`);s=()=>c.value=S[k];c.oninput=()=>set({src:'custom',[k]:c.value})}
  else if(r.t==='swatch'){c=el('<div class="sws"></div>');let was='';s=()=>{const q=cache[S.wall];if(!q)return;if(was!==S.wall+S.style+S.mode){was=S.wall+S.style+S.mode;c.innerHTML=q.sw.map((_,i)=>{const p=palette({...S,src:'wall',pick:i});return`<button data-i="${i}" style="background:${p.p}" aria-label="Colour ${i+1}"></button>`}).join('')}[...c.children].forEach((b,i)=>b.classList.toggle('on',i===S.pick&&S.src==='wall'))};c.onclick=e=>{const i=e.target.closest('[data-i]')?.dataset.i;if(i)set({src:'wall',pick:+i})}}
  else if(r.t==='shapes'){c=el(`<div class="sws">${Object.keys(SHAPES).map(n=>`<button data-n="${n}" title="${n}" aria-label="${n}" style="clip-path:${shape(n)}"><span></span></button>`).join('')}</div>`);s=()=>[...c.children].forEach(b=>{const o=b.dataset.n===S[k];b.classList.toggle('on',o);b.style.background=o?'var(--p)':'var(--dm)'});c.onclick=e=>{const n=e.target.closest('[data-n]')?.dataset.n;if(n)set({[k]:n})}}
  else if(r.t==='chips'){c=el('<div class="seg"></div>');s=()=>c.innerHTML=r.from().map(([v,n])=>`<button data-v="${v}" class="${S[k].includes(v)?'on':''}">${n}</button>`).join('');c.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(v)set({[k]:S[k].includes(v)?S[k].filter(x=>x!==v):[...S[k],v]})}}
  else if(r.t==='locks'){c=el('<div class="cards"></div>');let was='';s=()=>{const q=JSON.stringify([S.wall,S.name]);if(was!==q){was=q;c.innerHTML='';for(const n in LK){const b=el(`<button class="card" data-n="${n}"><span class="pv" style="${bg(S.wall)}"></span>${LK[n].n}</button>`);drawLock(b.firstChild,n);c.append(b)}}[...c.children].forEach(b=>b.classList.toggle('on',b.dataset.n===S.lock))};c.onclick=e=>{const n=e.target.closest('[data-n]')?.dataset.n;if(n)set({lock:n})}}
  else if(r.t==='text'){c=el(`<input class="field" aria-label="${r.l}" spellcheck="false" maxlength="80" placeholder="${r.ph||'Font name'}">`);s=()=>{if(document.activeElement!==c)c.value=k==='name'?S[k]:S[k].split(',')[0].replace(/"/g,'')};c.onchange=()=>{const v=c.value.replace(/["\\;{}<>]/g,'').trim();set({[k]:k==='name'?v:v?`"${v}",${FONTS['Segoe UI']}`:BASE[k]})}}
  else if(r.t==='css'){c=el(`<div><textarea class="css mono" spellcheck="false" aria-label="Your own CSS" placeholder=".wg { rotate: -2deg }"></textarea><button class="btn" style="margin-top:.6rem">Use it</button></div>`);const t=c.firstChild;s=()=>{if(document.activeElement!==t)t.value=S.css};c.lastChild.onclick=()=>set({css:t.value})}
  else if(r.t==='file'){c=el(`<div style="text-align:right"><label class="btn q">${r.n}<input type="file" accept="${r.acc}" hidden></label></div>`);c.querySelector('input').onchange=e=>r.f(e.target.files[0])}
  else{c=el(`<div style="text-align:right"><button class="btn ${r.q?'q':''}">${r.n}</button></div>`);c.firstChild.onclick=r.f}
  on('set',s);s();return c}
function drawWalls(h){h.innerHTML=`<div class="row" style="margin-bottom:1rem;flex-wrap:wrap"><label class="btn">${ic('plus')}Add your own picture<input type="file" accept="image/*" hidden></label><button class="btn q">${ic('dice')}Any</button></div><div class="cards"></div><h3>More</h3><div></div>`;h.querySelector('input').onchange=e=>addWall(e.target.files[0]);h.querySelector('.btn.q').onclick=()=>set({wall:rand(WALLS).id});const c=h.querySelector('.cards'),f=()=>{c.innerHTML='';for(const x of WALLS){const b=el(`<div class="card" data-id="${x.id}" role="button" tabindex="0"><span class="pv" style="background-image:url('${x.th}')"></span><p class="ell"></p>${x.own?`<button class="x" aria-label="Remove">${ic('x')}</button>`:''}</div>`);b.querySelector('p').textContent=x.n;c.append(b)}s()},s=()=>[...c.children].forEach(b=>b.classList.toggle('on',b.dataset.id===S.wall));f();on('walls',f);on('set',s);
  c.onclick=e=>{const b=e.target.closest('.card');if(!b)return;const id=b.dataset.id;if(e.target.closest('.x'))return dropWall(id);pt=[e.clientX/innerWidth,e.clientY/innerHeight];set({wall:id})};c.onkeydown=e=>{if(e.key==='Enter')e.target.click()};rowsIn(h.lastChild,PG.wall.rows)}
function mini(o){const p=palette(o),x=WALL(o.wall),v=el(`<span class="pv" style="background-image:url('${x.th}');--k1:${p.s1};--k2:${p.p}"></span>`);const a={t:o.bars.top.flat().length,b:o.bars.bottom.flat().length,l:o.bars.left.flat().length,r:o.bars.right.flat().length};
  const bar=(z,i,pos)=>z.length?`<i style="${pos(i,z.length)}"></i>`:'';v.innerHTML=o.bars.top.map((z,i)=>bar(z,i,(i,n)=>`top:3%;height:7%;width:${8+n*5}%;${['left:2%','left:50%;transform:translateX(-50%)','right:2%'][i]}`)).join('')+o.bars.bottom.map((z,i)=>bar(z,i,(i,n)=>`bottom:3%;height:7%;width:${8+n*5}%;${['left:2%','left:50%;transform:translateX(-50%)','right:2%'][i]}`)).join('')+o.bars.left.map((z,i)=>bar(z,i,(i,n)=>`left:1.5%;width:4%;height:${12+n*7}%;${['top:12%','top:50%;transform:translateY(-50%)','bottom:12%'][i]}`)).join('')+o.bars.right.map((z,i)=>bar(z,i,(i,n)=>`right:1.5%;width:4%;height:${12+n*7}%;${['top:12%','top:50%;transform:translateY(-50%)','bottom:12%'][i]}`)).join('')+o.widgets.map(q=>`<i class="${q.tone==='clear'||q.tone==='accent'?'a':''}" style="left:${6+q.x/COL*88}%;top:${12+q.y/ROW*76}%;width:${q.w/COL*88-1}%;height:${q.h/ROW*76-1.5}%"></i>`).join('');return v}
function drawLayouts(h){h.innerHTML='<h3 style="margin-top:0">Ready to use</h3><div class="cards"></div><h3>Yours</h3><div class="cards"></div><form class="row" style="margin-top:1rem"><input class="field" maxlength="24" placeholder="Name for how it looks now" aria-label="Layout name" style="flex:1"><button class="btn">Save layout</button></form><div data-in></div>';const[a,m]=h.querySelectorAll('.cards');{const b=el(`<button class="card"><span class="pv lucky">${ic('dice')}</span>Surprise me</button>`);b.onclick=shuffle;a.append(b)}for(const k in LAYOUTS){const b=el('<button class="card"></button>');b.append(mini(pre(k)),LAYOUTS[k].n);b.onclick=()=>use(k);a.append(b)}
  const f=()=>{const L=mine();m.innerHTML=Object.keys(L).length?'':'<p class="dm">Nothing saved yet. Change things, then save them here.</p>';for(const k in L){const b=el('<div class="card" role="button" tabindex="0"></div>'),x=el(`<button class="x" aria-label="Remove">${ic('x')}</button>`);b.append(mini(clean(L[k])),k,x);b.onclick=()=>use(k,true);b.onkeydown=e=>{if(e.key==='Enter'&&e.target===b)use(k,true)};x.onclick=e=>{e.stopPropagation();const q=mine();delete q[k];store.set('mine',q);f()};m.append(b)}};f();on('mine',f);drawPaste(h.lastChild);
  h.querySelector('form').onsubmit=e=>{e.preventDefault();const n=e.target[0].value.trim();if(!n)return e.target[0].focus();store.set('mine',{...mine(),[n]:S});e.target[0].value='';f();toast(n+' is saved.')}}

// ---------- Setups from other people: paste a code or load its file, try it, then keep it or put yours back.
// The address of the setups site, ending in /. Pictures are only ever fetched from there. Empty until the site is online.
let SITE='';
const localWall=id=>WALL(id)||WALLS.find(x=>x.site&&x.site===id);
async function fetchWall(id){if(!SITE||!id||/^own/.test(id))return;try{const r=await fetch(SITE+'walls/'+id+'.jpg',{signal:AbortSignal.timeout(20000),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});if(!r.ok||+r.headers.get('content-length')>15e6)return;const b=await r.blob();if(b.size<15e6&&/^image\/(jpeg|png|webp)/.test(b.type))return await addWall(b,id)}catch{}}
function drawPaste(h){let got=null,turn=0,busy=false;
  h.innerHTML=`<h3>Use someone's setup</h3><textarea class="css mono code" spellcheck="false" aria-label="Setup code" placeholder="Paste a setup code here"></textarea><div class="row" style="margin-top:.6rem"><label class="btn q">Load file<input type="file" accept=".selmora,.txt" hidden></label><p class="dm" role="status"></p></div><div data-see></div>
  <h3>Share my setup</h3><div class="row" style="flex-wrap:wrap"><input class="field" maxlength="40" placeholder="Name for your setup" aria-label="Name for your setup" style="flex:1;min-width:12rem"><button class="btn" data-copy>Copy code</button><button class="btn q" data-save>Save file</button></div><p class="dm" style="margin-top:.6rem">Your name, notes, dock apps, sound settings and CSS are not in it.</p>`;
  const t=h.querySelector('textarea'),st=h.querySelector('[role=status]'),see=h.querySelector('[data-see]'),nm=h.querySelector('.field');
  const read=async v=>{const n=++turn;got=null;see.innerHTML='';st.textContent='';if(!v.trim())return;try{const u=await unpack(v);if(n===turn){got=u;show(u)}}catch(e){if(n===turn)st.textContent=e.message}};
  const show=u=>{const have=localWall(u.wall),other=Object.keys(S.keys).filter(k=>u.s.keys[k]!==S.keys[k]).length;
    see.innerHTML=`<div class="seen"><div class="card"></div><div><b class="ell" style="display:block;font-size:1.25rem"></b><p class="dm ell"></p><p class="dm" data-w></p><button class="btn" style="margin-top:.8rem">Try it</button></div></div>${other?`<div class="opt"><div>Use its shortcuts too<small>It changes ${other===1?'one of yours':other+' of yours'}</small></div><button class="sw" role="switch" aria-checked="false" aria-label="Use its shortcuts too"></button></div>`:''}`;
    see.querySelector('.card').append(mini({...u.s,wall:(have||WALL(S.wall)||WALL('w16')).id}));see.querySelector('b').textContent=u.name||'Setup without a name';const[by,w]=see.querySelectorAll('p');by.textContent=u.by?'by '+u.by:'';
    w.textContent=have?'':SITE&&!/^own/.test(u.wall)?'Its wallpaper is downloaded when you try it.':'Its wallpaper is not on this PC, so yours stays.';
    const sw=see.querySelector('.sw');if(sw)sw.onclick=()=>sw.setAttribute('aria-checked',sw.classList.toggle('on'));
    const b=see.querySelector('.btn');b.onclick=async()=>{if(busy)return;busy=true;b.textContent='Getting ready';try{await tryOut(u,!!sw?.classList.contains('on'))}finally{busy=false;b.textContent='Try it'}}};
  t.oninput=()=>read(t.value);
  h.querySelector('input[type=file]').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;t.value='';if(f.size>LIMIT.code*2)return read('x'.repeat(LIMIT.code*2+1));read(await f.text())};
  // A picture that came from the site is named as it is there, so the next person can get it too.
  const code=()=>pack({...S,wall:WALL(S.wall)?.site||S.wall},{name:nm.value.trim()||'My setup'}),tell=x=>toast(x+(WALL(S.wall)?.own&&!WALL(S.wall).site?' Your own picture is not in it.':''));
  h.querySelector('[data-copy]').onclick=async()=>{const c=await code();try{await navigator.clipboard.writeText(c);tell('Copied.')}catch{toast('Copying was blocked. Use Save file instead.')}};
  h.querySelector('[data-save]').onclick=async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await code()],{type:'text/plain'}));a.download=(nm.value.trim().replace(/[^\p{L}\p{N} _-]/gu,'')||'my-setup')+'.selmora';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);tell('Saved.')}}

// While a setup is being tried, the desktop from before it waits in the store, so it also comes back after a restart.
// The widgets people write in. Their words are never shared, and never lost.
const WRITTEN=['note','text'];
let trial=null;const notes=(s,k=WRITTEN)=>s.widgets.filter(o=>k.includes(o.t)&&o.text).map(o=>o.text);
async function tryOut(u,keys){
  let id=localWall(u.wall)?.id,got;if(!id)id=got=await fetchWall(u.wall);
  const s={...clone(u.s),wall:id||S.wall};if(!keys)delete s.keys;
  // Trying a second one still goes back to your own desktop, not to the first.
  const before=trial?.s||clone(S);for(const t of WRITTEN){const words=notes(before,[t]);for(const o of s.widgets)if(o.t===t&&words.length)o.text=words.shift()}
  if(trial&&!keys)s.keys=before.keys;
  trial={s:before,name:u.name,got:[...trial?.got||[],...got?[got]:[]]};store.set('before',trial);
  pt=[.5,.5];set(s);if(!trial)return toast('Your desktop already looks like this.');openAll(u.open);trialBar();if(!id)toast(SITE?'Its wallpaper could not be downloaded, so yours stays.':'Its wallpaper is not on this PC, so yours stays.')}
function endTrial(){const t=trial;trial=null;store.set('before',null);$('trial').hidden=true;return t}
function putBack(){const t=endTrial();if(!t)return;pt=[.5,.5];set(clean(t.s));openAll([]);t.got.forEach(dropWall);toast('Your desktop is back.')}
function keepIt(){const t=endTrial();if(!t)return;const L=mine(),free=n=>{let k=n=n.slice(0,24);for(let i=2;has(L,k);i++)k=n.slice(0,20)+' '+i;return k},n=free(t.name||'New setup');L[n]=clone(S);
  // A setup may have fewer notes than you do. Then your old desktop is kept as well, unless a saved one has them already.
  const now=Object.values(L).flatMap(s=>notes(clean(s))),lost=notes(t.s).some(x=>!now.includes(x));if(lost)L[free('My old desktop')]=t.s;
  store.set('mine',L);emit('mine');t.got.filter(id=>id!==S.wall).forEach(dropWall);toast(n+' is saved under Yours.'+(lost?' Your old desktop is there too, with its notes.':''))}
function trialBar(){const b=$('trial');b.querySelector('b').textContent=trial.name||'A new setup';b.hidden=false}
$('trial').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k==='keep')keepIt();if(k==='back')putBack()};
// Undoing all the way back to your own desktop ends the try.
on('set',()=>{if(trial&&JSON.stringify(S)===JSON.stringify(trial.s))endTrial()});
const keyName=k=>k===' '?'Space':k.split('+').map(x=>x===' '?'Space':x[0].toUpperCase()+x.slice(1)).join(' + ');
let rec=null;
function drawKeys(h){h.innerHTML='<p class="dm" style="margin-bottom:.8rem">Click a key, then press the new one.</p>';const L=el('<div></div>');h.append(L);const f=()=>{L.innerHTML='';for(const k in ACT){const o=el(`<div class="opt" data-l="${ACT[k][0]}"><div>${ACT[k][0]}</div><button class="key ${rec===k?'rec':''}">${rec===k?'Press a key':esc(keyName(S.keys[k]))}</button></div>`);o.lastChild.onclick=()=>{rec=rec===k?null:k;f()};L.append(o)}L.append(el('<div class="opt"><div>Go to a desktop</div><span class="key">1 to 5</span></div>'))};f();on('set',f);on('rec',f)}
function exportS(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({usbkit:1,now:S,mine:mine()},null,1)],{type:'application/json'}));a.download='my-desktop.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function importS(f){try{const j=JSON.parse(await f.text());if(!j.usbkit)throw 0;const m={};for(const k in j.mine||{})m[String(k).slice(0,24)]=clean(j.mine[k]);store.set('mine',{...mine(),...m});const n=clean(j.now);n.css=S.css;set(n);toast(j.now?.css?'Loaded. Its own CSS was left out, to be safe.':'Loaded.')}catch{toast('That is not a desktop file.')}}

// ---------- Actions and keys
const ACT={launch:['Search',()=>toggle('launch')],settings:['Settings',()=>start('settings')],edit:['Edit the desktop',()=>toggle('edit')],walls:['Wallpapers',()=>toggle('strip')],nextwall:['Next wallpaper',()=>nextWall()],shuffle:['Surprise me',shuffle],layout:['Next layout',()=>{const L=Object.keys(LAYOUTS);use(L[li=(li+1)%L.length])}],mode:['Light or dark',()=>set({mode:dark?'light':'dark'})],panel:['Quick panel',()=>toggle('side')],over:['All desktops',()=>toggle('over')],lock:['Lock',()=>lock(true)],term:['New terminal',()=>openW('term')],claude:['Claude',()=>start('claude')],close:['Close window',()=>closeW(desks[cur].on)],full:['Full size',()=>full(desks[cur].on)],float:['Let window float',()=>floatW(desks[cur].on)],undo:['Undo',undo],redo:['Redo',redo]};let li=0;
B.addEventListener('click',e=>{if(B.classList.contains('edit'))return;const t=e.target.closest('[data-ws],[data-app],[data-act],[data-pop]');if(!t){if(popE&&!e.target.closest('.pop'))closePop();if(e.target.closest('#desks,#wid,#wall')||e.target===B)B.classList.remove('strip');return}
  if(t.dataset.ws)return go(+t.dataset.ws);if(t.dataset.app)return start(t.dataset.app);if(t.dataset.pop)return pop(t,t.dataset.pop);ACT[t.dataset.act]?.[1]()});
$('strip').onclick=e=>{const b=e.target.closest('.w');if(b){pt=[e.clientX/innerWidth,e.clientY/innerHeight];set({wall:b.dataset.id});[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));b.scrollIntoView({inline:'center',block:'nearest'})}};
$('strip').addEventListener('wheel',e=>{$('strip').firstElementChild.scrollLeft+=(e.deltaY||e.deltaX)*2},{passive:true});
$('hits').onclick=e=>{const b=e.target.closest('[data-i]');if(b){hi=+b.dataset.i;pick()}};$('q').oninput=find;$('launch').onclick=e=>{if(e.target===$('launch'))toggle('launch',false)};$('over').onclick=e=>{if(e.target===$('over'))toggle('over',false)};
$('lock').onclick=()=>lock(false);
let wt=0;addEventListener('wheel',e=>{if(e.target.closest('.win,#side,#strip,#launch,#over,#add,.pop,textarea')||B.classList.contains('locked')||B.classList.contains('edit')||performance.now()-wt<450||Math.abs(e.deltaY)<8)return;wt=performance.now();go(cur+Math.sign(e.deltaY))},{passive:true});
addEventListener('keydown',e=>{
  if(['Alt','Control','Shift','Meta','F11','F5','F12'].includes(e.key))return;
  if(B.classList.contains('locked')){e.preventDefault();return lock(false)}
  const combo=(e.ctrlKey?'ctrl+':'')+(e.altKey?'alt+':'')+(e.shiftKey&&e.key.length>1?'shift+':'')+(e.key.length===1?e.key.toLowerCase():e.key);
  if(rec){e.preventDefault();if(e.key!=='Escape'){const k={...S.keys};for(const q in k)if(k[q]===combo)k[q]=S.keys[rec];k[rec]=combo;rec=null;set({keys:k})}else{rec=null;emit('rec')}return}
  if(B.classList.contains('launch')){if(e.key==='Escape'){toggle('launch',false)}else if(e.key==='Enter'){e.preventDefault();pick()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mark(hi+(e.key==='ArrowDown'?1:-1))}return}
  const typing=e.target.matches?.('input:not([type=range]):not([type=color]),textarea');if(typing&&!(e.ctrlKey&&e.code==='Space')){if(e.key==='Escape')e.target.blur();return}
  if(e.key==='Escape'){if(B.classList.contains('adding'))return B.classList.remove('adding');for(const c of['over','strip','edit','side'])if(B.classList.contains(c))return toggle(c,false);return closePop()}
  if(e.ctrlKey&&e.code==='Space'){e.preventDefault();return toggle('launch')}
  if(sel&&(e.key==='Delete'||e.key==='Backspace')&&B.classList.contains('edit')){const id=sel;sel=null;return set({widgets:S.widgets.filter(o=>o.id!==id)})}
  if(B.classList.contains('strip')&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();nextWall(e.key==='ArrowRight'?1:-1);return strip()}
  if((e.key===' '||e.key==='Enter')&&e.target.matches?.('button,[role=button]')){if(!e.target.matches('button')){e.preventDefault();e.target.click()}return}
  if(e.target.matches?.('input[type=range]')&&/^Arrow|Page|Home|End/.test(e.key))return;
  if(/^[1-5]$/.test(combo)){return go(combo-1)}
  const a=Object.keys(ACT).find(k=>S.keys[k]===combo);if(a){if(B.classList.contains('edit')&&!['edit','undo','redo','shuffle','mode','nextwall','layout','walls'].includes(a))return;e.preventDefault();if(document.activeElement!==B)document.activeElement.blur();return ACT[a][1]()}
  if(/^Arrow/.test(e.key)){const L=desks[cur].w;if(L.length)focus(L[(L.indexOf(desks[cur].on)+(/Right|Down/.test(e.key)?1:-1)+L.length)%L.length])}});
addEventListener('resize',tile);
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();const f=[...e.dataTransfer.files];if(f[0]?.type.startsWith('image'))addWall(f[0]);else if(f.some(x=>x.type.startsWith('audio')))songs(f)});

// ---------- Start: the picture and the clock first, then the desktop comes in.
(async()=>{
  try{const o=await Promise.race([db('all'),wait(900).then(()=>[])]);WALLS.unshift(...o.filter(x=>x&&/^own\d+$/.test(x.id)&&/^data:image\//.test(x.src)&&/^data:image\//.test(x.th)))}catch{}
  const s=store.get('now');S=s?clean(s):pre('blossom');
  await Promise.all(WALLS.map(async x=>{try{thumbs[x.id]=await load(x.th);swatches(thumbs[x.id],x.id)}catch{}}));
  colours();apply();drawLock($('lock'));kick();
  const t=store.get('before');if(t?.s){trial={s:clean(t.s),name:String(t.name||''),got:Array.isArray(t.got)?t.got:[]};trialBar()}
  if(!store.get('seen')){await wait(1700);lock(false);await wait(1200);toast('Space: search. E: edit. Comma: settings.');store.set('seen',1)}else{await wait(500);lock(false)}
})();
