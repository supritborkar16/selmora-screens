// The shelves, the bar maker, and your own desktop beside them.
'use strict';
// The desktop's own code draws the parts. These stand in for the bits of it that only exist on a real desktop.
let cur=0;const desks=Array.from({length:5},(_,i)=>({w:i<2?[{id:['term','files'][i],app:APPS[['term','files'][i]]}]:[],on:i?null:{app:APPS.term}})),EDGES=['top','bottom','left','right'],COL=48,ROW=27;
const lock=()=>{},shuffle=()=>commit(surprise()),ask=()=>say('Claude answers here once you are in Selmora.');
toast=t=>say(t);set=p=>commit(p);
const all=(s,e=document)=>[...e.querySelectorAll(s)],one=(s,e=document)=>e.querySelector(s);
const Lib={hist:[],seq:0,frame:null,here:'',words:'',tag:'',tone:'',edge:'',zone:2};
let me;

// ---------- Your desktop
const COLOUR=['src','seed','pick','style','mode','wall'];
function dress(e,s,only){const has=k=>!only||k in only,v={};
  if(has('radius'))v.r=s.radius+'px';if(has('border'))v.bd=s.border+'px';if(has('solid'))v.solid=s.solid+'%';if(has('glass'))v.glass=s.glass+'px';if(has('gap')){v.gap=s.gap+'px';v.bm=Math.min(s.gap,10)+'px'}
  if(has('font'))v.font=s.font;if(has('head'))v.head=s.head;if(has('shape'))v.shape=shape(s.shape);if(has('lockShape'))v.lshape=shape(s.lockShape);if(has('barSize'))v.bar=s.barSize+'px';if(has('barGap'))v['bg-gap']=s.barGap+'px';if(has('barLen'))v.blen=s.barLen+'%';if(has('barText'))v.bt=s.barText/100;if(has('dockSize'))v.ds=s.dockSize/100;if(has('dockGap'))v.dg=s.dockGap+'px';
  if(has('ease')){const m=s.ease==='none'?0:s.ease==='snappy'?180:s.ease==='spring'?540:320;v.m=m+'ms';v.mw=m*1.3+'ms';v.e=EASE[s.ease]}
  if(!only||COLOUR.some(k=>k in only)){const p=palette(s);for(const k in p)if(k!=='dk')v[k]=p[k];v.pl=p.dk?p.p:p.pc;v.pd=p.dk?p.pc:p.p;e.style.colorScheme=p.dk?'dark':'light'}
  if(!only||'wall'in only){const x=WALL(s.wall);v.wall=`url("${new URL(x.src,location.href).href}")`;v.at=x.pos||'50% 50%'}
  for(const k in v)e.style.setProperty('--'+k,v[k])}
const as=(s,f)=>{const o=S;S=s;try{return f()}finally{S=o}};
const same=(p,s=me)=>Object.keys(p).every(k=>k==='widgets'?JSON.stringify(p[k].map(o=>[o.t,o.v,o.x,o.y]))===JSON.stringify(s[k].map(o=>[o.t,o.v,o.x,o.y])):JSON.stringify(p[k])===JSON.stringify(s[k]));
const mineOf=p=>me.widgets.filter(o=>o.t===p.t&&o.v===p.v);
let lastKey='',lastAt=0;
function commit(p,show,{send=true}={}){const k=Object.keys(p).join(),t=performance.now();if(k!==lastKey||t-lastAt>700){Lib.hist.push(me);if(Lib.hist.length>60)Lib.hist.shift()}lastKey=k;lastAt=t;become(clean({...me,...p}),show,send)}
function become(s,show,send=true){me=S=s;try{localStorage.setItem('setups-mine',JSON.stringify(share(me)))}catch{}
  if(send&&Lib.frame){Lib.frame.contentWindow.postMessage({selmora:1,state:me,seq:++Lib.seq,show},'*')}
  dress(document.documentElement,me);dark=palette(me).dk;emit('set');marks()}
function marks(){for(const t of all('.part')){const p=t.item,n=p.t?mineOf(p).length:0,on=p.t?n>0:same(p.patch),b=one('.use',t);t.classList.toggle('on',on);b.textContent=p.t?(on?'Remove':'Add'):on?'In use':'Use';b.setAttribute('aria-label',b.textContent+' '+p.n);b.setAttribute('aria-pressed',on)}
  const bar=CAT.bars.list.find(p=>same(p.patch)),lum=(cache[me.wall]?.L??.5)>.68,name=(k,f)=>CAT[k].list.find(p=>same(p.patch))?.n||f;document.documentElement.classList.toggle('bright',lum);
  const rows=[['setups','Setup',name('setups','Your own')],['bars','Bar',bar?.n||'Your own'],['widgets','Widgets',me.widgets.length||'None'],['colours','Colour',CAT.colours.list.find(p=>same(p.patch))?.n||(me.src==='wall'?'From your wallpaper':'Your own')],['walls','Wallpaper',WALL(me.wall).n],['locks','Lock screen',LK[me.lock].n],['type','Type',name('type',me.head.split(',')[0].replace(/"/g,''))]];
  one('#facts').innerHTML=rows.map(([k,a,b])=>`<a href="#${k}"><span>${a}</span><b>${esc(b)}</b></a>`).join('');one('#undo').disabled=!Lib.hist.length}
// A widget goes to the first free place, starting at the top right.
function room(ww,h){const hit=(x,y)=>me.widgets.some(o=>x<o.x+o.w+.4&&o.x<x+ww+.4&&y<o.y+o.h+.4&&o.y<y+h+.4);for(let y=2;y<=ROW-h-2;y+=.5)for(let x=COL-ww-2;x>=2;x-=.5)if(!hit(x,y))return[x,y];return null}
function use(p){
  if(p.t){const had=mineOf(p);if(had.length){const id=had.at(-1).id;return commit({widgets:me.widgets.filter(o=>o.id!==id)})}
    const at=room(p.w,p.h);if(!at&&me.widgets.length>=24)return say('Your desktop is full. Remove a widget first.');const[x,y]=at||[(COL-p.w)/2,(ROW-p.h)/2];commit({widgets:[...me.widgets,w(p.t,p.v,x,y,p.w,p.h,Lib.tone||p.tone)]});return say(at?p.n+' is on your desktop.':p.n+' is on top of the others. Press Arrange to move it.')}
  const bars=(p.setup?p.setup.s:p.patch).bars;if(bars)Lib.edge=EDGES.find(g=>bars[g].flat().length)||'bottom';
  if(p.setup)return commit(p.setup.s);if(!same(p.patch))commit(p.patch,p.show||CAT[p.k].show);if(p.k==='docks'&&!EDGES.some(g=>me.bars[g].flat().includes('dock')))say('Your bar has no dock yet. Add the App dock block in Bars.')}
// A random desktop, or a random part from one shelf.
function lucky(k){if(!k){const p=surprise();Lib.edge=EDGES.find(g=>p.bars[g].flat().length)||'bottom';commit(p);return say('Mixed. Press it again for another, or Undo to go back.')}
  if(k==='bars'){const p=surpriseBar();Lib.edge=EDGES.find(g=>p.bars[g].flat().length)||'bottom';commit(p);return say('A random bar. Undo brings yours back.')}
  const L=CAT[k].list.filter(p=>!Lib.tag||p.g===Lib.tag),p=rand(L.filter(p=>p.t?!mineOf(p).length:!same(p.patch)));if(!p)return say('You already have all of these.');use(p);if(!p.t)say(p.n+' is on your desktop.')}

// ---------- Drawing one part
const stage=(c='',s=me)=>el(`<div class="stage sh icons-${s.icons} b-${s.barStyle} ${c}"></div>`);
function widgetBox(o){const e=el(`<div class="wg ${o.tone}"><div class="${o.tone==='clear'?'':'box'}"></div></div>`);owned(e,()=>WG[o.t].mk(e.firstChild,o));return e}
function drawBar(h,s,g,{edit=false}={}){const full=s.bars[g].some(z=>z.length),b=el(`<div class="bar ${g} ${full||edit?'':'none'}"></div>`);h.append(b);h.style.setProperty('--pad'+g[0].toUpperCase(),s.barSize+'px');as(s,()=>s.bars[g].forEach((z,zi)=>{const e=el(`<div class="zone" data-z="${zi}"></div>`);b.append(e);z.forEach((k,i)=>{const x=el(`<div class="blk" data-b="${k}" data-i="${i}"></div>`);x.vert=g==='left'||g==='right';x.edge=g;e.append(x);owned(x,()=>BL[k].mk(x));for(const f of['act','app','pop'])delete x.dataset[f]})}));return b}
// A bar is made for a whole screen. It is drawn at full size, then zoomed so that all its blocks fit.
const TALL={strip:104,two:190},fitBar=h=>{const wide=h.parentNode?.clientWidth;if(!wide)return;if(h.classList.contains('tall')){const H=h.classList.contains('bstage')?490:365;h.style.zoom=1;let need=0;for(const b of h.querySelectorAll('.bar.left,.bar.right')){const[l,c,r]=[...b.children].map(z=>z.scrollHeight);need=Math.max(need,c?2*Math.max(l,r)+c+60:l+r+60)}const z=Math.max(.42,Math.min(.86,H/need));h.style.zoom=z;h.style.height=H/z+'px';return}
  const k=h.classList.contains('two')?'two':'strip';h.style.zoom=1;let need=0;for(const b of h.querySelectorAll('.bar.top,.bar.bottom')){const[l,c,r]=[...b.children].map(z=>z.scrollWidth);need=Math.max(need,c?2*Math.max(l,r)+c+60:l+r+60)}{const k=(parseFloat(getComputedStyle(h).getPropertyValue('--blen'))||100)/100;if(k<1)need=(need+60)/k}const z=Math.max(.42,Math.min(.95,wide/need));h.style.zoom=z;h.style.height=TALL[k]/z+'px'};
const widths=new ResizeObserver(L=>{for(const x of L){const h=x.target.querySelector(':scope>.strip,:scope>.two,:scope>.tall');if(h)fitBar(h)}});
const RECTS={dwindle:n=>{let r=[[0,0,100,100]];for(let i=1;i<n;i++){const[x,y,a,b]=r.pop();i%2?r.push([x,y,a/2,b],[x+a/2,y,a/2,b]):r.push([x,y,a,b/2],[x,y+b/2,a,b/2])}return r},main:n=>n<2?[[0,0,100,100]]:[[0,0,60,100],...Array.from({length:n-1},(_,i)=>[60,i*100/(n-1),40,100/(n-1)])],columns:n=>Array.from({length:n},(_,i)=>[i*100/n,0,100/n,100]),grid:n=>{const c=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/c);return Array.from({length:n},(_,i)=>{const y=i/c|0,k=y===r-1?n-c*(r-1):c;return[(i%c)*100/k,y*100/r,100/k,100/r]})},stack:n=>Array.from({length:n},(_,i)=>[i*5,i*7,100-(n-1)*5,100-(n-1)*7]),float:n=>[[4,8,52,56],[34,28,50,58],[14,40,40,50],[52,6,42,46]].slice(0,n)};
const IN={pop:[{transform:'scale(.7)',opacity:0},{transform:'none',opacity:1}],rise:[{transform:'translateY(60%)',opacity:0},{transform:'none',opacity:1}],fade:[{opacity:0},{opacity:1}]};
const CUT={circle:[{clipPath:'circle(0 at 30% 60%)'},{clipPath:'circle(120% at 30% 60%)'}],wipe:[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],slant:[{clipPath:'polygon(0 0,0 0,-40% 100%,-40% 100%)'},{clipPath:'polygon(0 0,140% 0,100% 100%,-40% 100%)'}],curtain:[{clipPath:'inset(0 50%)'},{clipPath:'inset(0)'}],rise:[{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],zoom:[{opacity:0,transform:'scale(1.25)'},{opacity:1,transform:'none'}],fade:[{opacity:0},{opacity:1}]};
const AIR={petals:18,snow:36,rain:36,fireflies:16,stars:50,leaves:15,bubbles:14,embers:30,dust:42};
// Plays once when it comes into view, and again when pointed at.
function replay(e,f){e.play=f;seen.observe(e);e.onpointerenter=()=>f()}
const seen=new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){x.target.play?.();if(!x.target.loop)seen.unobserve(x.target)}},{threshold:.5});
const b0=L=>({top:E(),bottom:[[],L,[]],left:E(),right:E()});
const DRAW={
 setups(p){return el(`<a class="shot" href="setup.html?id=${encodeURIComponent(p.setup.id)}" aria-label="Open ${esc(p.n)}"><img src="shots/${encodeURIComponent(p.setup.id)}.webp" width="1600" height="900" alt="The ${esc(p.n)} desktop"></a>`)},
 bars(p){const s={...me,...p.patch},h=stage('paper '+(p.side?'tall':EDGES.filter(g=>s.bars[g].flat().length).length>1?'two':'strip'),s);dress(h,s,p.patch);for(const g of EDGES)if(s.bars[g].flat().length)drawBar(h,s,g);return h},
 docks(p){const s={...me,...p.patch},h=stage('paper strip',s);dress(h,{...s,barSize:62},{...p.patch,barSize:1,barLen:1,barText:1});h.style.setProperty('--blen','100%');drawBar(h,{...s,barStyle:'pills',barSize:62,bars:b0(['dock'])},'bottom');h.className=h.className.replace(/b-\w+/,'b-pills');return h},
 spaces(p){const s={...me,...p.patch},h=stage('paper strip',s);h.className=h.className.replace(/b-\w+/,'b-pills');dress(h,{...s,barSize:p.space==='tabs'?42:52},{barSize:1,barLen:1,barText:1});h.style.setProperty('--blen','100%');drawBar(h,{...s,barStyle:'pills',bars:b0(['ws'])},'bottom');
   // The previews share five pretend desktops, so a click only moves this one.
   h.onclick=e=>{const i=e.target.closest('[data-ws]')?.dataset.ws;if(i){cur=+i;emit('ws')}};return h},
 widgets(p){const h=stage('paper hold');h.append(widgetBox({id:'x',t:p.t,v:p.v,tone:Lib.tone||p.tone}));h.firstChild.style.cssText=`--w:${p.w};--h:${p.h}`;if(p.t==='shell')h.firstChild.inert=true;return h},
 colours(p){const s={...me,...p.patch},h=stage('hue');dress(h,s,Object.fromEntries(['src','seed','pick','style','mode'].map(k=>[k,1])));h.innerHTML='<div class="swat"><i></i><i></i><i></i></div><div class="say"><b class="big">Aa</b><span class="track"><i style="transform:scaleX(.62)"></i></span><span class="btn">Open</span></div>';return h},
 walls(p){const h=el('<div class="stage wallp"><img loading="lazy" alt=""></div>');h.firstChild.src=p.wall.src;h.firstChild.style.objectPosition=p.wall.pos||'50% 50%';return h},
 locks(p){const h=stage('paper lockp');as({...me,...p.patch},()=>drawLock(h,p.lock));return h},
 windows(p){const h=stage('paper wins');let n=0,box=[];h.loop=1;const step=()=>{n=n%4+1;if(n===1)h.innerHTML='',box=[];const e=el('<div class="mw box"><i></i><i></i><i></i></div>');h.append(e);box.push(e);const r=RECTS[p.tiles](n);box.forEach((b,i)=>b.style.cssText=`left:${r[i][0]}%;top:${r[i][1]}%;width:${r[i][2]}%;height:${r[i][3]}%`);box.forEach((b,i)=>b.classList.toggle('front',i===n-1))};step();step();step();let k=0;every(h,()=>{if(++k%2===0&&!still&&h.near)step()});near.observe(h);return h},
 air(p){const h=stage('paper airp'),r=(a,b)=>(a+Math.random()*(b-a)).toFixed(2);h.innerHTML=`<div class="air ${p.air}">${Array.from({length:AIR[p.air]||0},()=>{const d=r(9,20);return`<i style="left:${r(0,104)}%;--y:${r(0,92)}%;--d:${d}s;--w:-${r(0,d)}s;--k:${r(.45,1.25)}"></i>`}).join('')}</div>`;return h},
 type(p){const h=stage('plain spec');dress(h,p.patch,p.patch);h.innerHTML='<b class="big">19:42</b><b class="ttl">Late train home</b><p>Your files, songs and notes, in the letters you like to read.</p>';return h},
 shapes(p){const s={...me,...p.patch},h=stage(p.cut||p.icons?'plain cutp':'paper cutp',s);dress(h,s,p.patch);h.classList.toggle('sh',s.shadow);h.classList.toggle('glass',s.glass>0);
   h.innerHTML=p.cut?`<i class="shape cut"></i><i class="shape cut art"></i>`:p.icons?as(s,()=>`<div class="ics">${['term','files','music','walls','settings','claude'].map(k=>`<span>${appIcon(k)}</span>`).join('')}</div>`):'<div class="box panel"><b>Files</b><span class="track"><i style="transform:scaleX(.5)"></i></span><p class="dm">24 things</p></div>';return h},
 motion(p){const h=stage(p.trans||p.opens?'paper':'plain motionp'),L={fill:'both'};if(p.trans){const x=el('<div class="nextw"></div>'),i=CAT.walls.list.findIndex(q=>q.wall.id===me.wall);x.style.backgroundImage=`url("${CAT.walls.list[(i+5)%CAT.walls.list.length].wall.src}")`;h.append(x);replay(h,()=>x.animate(CUT[p.trans],{duration:still?1:1150,easing:'cubic-bezier(.6,0,.15,1)',...L}))}
   else if(p.opens){h.append(el('<div class="mw box solo"><i></i><i></i><i></i></div>'));replay(h,()=>h.firstChild.animate(IN[p.opens],{duration:still?1:420,easing:EASE.smooth,...L}))}
   else{h.append(el('<i class="shape ball"></i>'));let a=false;const ms={smooth:480,spring:760,bounce:480,snappy:200,none:0}[p.ease];replay(h,()=>{a=!a;const b=h.firstChild;b.style.transition=`left ${still?0:ms}ms ${EASE[p.ease]}`;b.style.left=a?'calc(88% - 4.200rem)':'12%'})}return h},
 search(p){if(p.strip){const h=stage('paper picks '+p.strip),i=CAT.walls.list.findIndex(q=>q.wall.id===me.wall),n=CAT.walls.list.length;h.innerHTML=[-3,-2,-1,0,1,2,3].map(k=>`<i class="${k?'':'on'}" style="background-image:url('${CAT.walls.list[(i+k+n)%n].wall.th}')"></i>`).join('');return h}const h=stage('paper findp '+(p.side?'at-'+p.side:'at-'+p.find)),li=(i,t)=>`<p>${ic(i)}<span>${t}</span></p>`;h.append(p.side?el(`<div class="box sidep">${li('wifi','Wi-Fi')}${li('moon','Night light')}<span class="track"><i style="transform:scaleX(.6)"></i></span>${li('music','Platform 4')}</div>`):el(`<div class="box findb">${p.bare?'':'<div class="fpic"></div>'}<div><div class="fq">Search</div>${li('term','Terminal')}${li('folder','Files')}${li('music','Music')}</div></div>`));return h},
};
const near=new IntersectionObserver(L=>L.forEach(x=>x.target.near=x.isIntersecting));
function part(p){const t=el(`<article class="part k-${p.k} ${p.side&&p.k==='bars'?'is-side':''}"><footer><h3>${esc(p.n)}${p.fresh?' <small>New</small>':''}</h3><button class="use"></button></footer></article>`);t.item=p;t.prepend(DRAW[p.k](p));if(p.k==='bars')widths.observe(t);if(p.k==='widgets')t.style.setProperty('--grow',p.w);one('.use',t).onclick=()=>use(p);return t}

// ---------- Bar maker
const ranger=([k,n])=>`<label>${n}<input type="range" data-r="${k}" min="${RANGES[k][0]}" max="${RANGES[k][1]}"></label>`;
function maker(){const h=el(`<section class="maker" aria-label="Make your own bar"><div class="mhead"><h2>Make your own bar</h2><p class="dm">Drag blocks around, drag new ones in, and drag them out to remove them.</p><button class="btn luck">Surprise me</button></div><div class="bench"></div>
<div class="opts"><fieldset><legend>Edge</legend><div class="seg" data-s="edge">${EDGES.map(g=>`<button data-v="${g}">${g[0].toUpperCase()+g.slice(1)}</button>`).join('')}</div></fieldset><fieldset><legend>Style</legend><div class="seg" data-s="barStyle">${[['pills','Pills'],['join','Joined'],['float','Floating'],['full','Full'],['notch','Notch'],['slant','Slanted'],['outline','Outline'],['under','Underline'],['bare','Bare'],['cells','Tiles'],['link','Linked'],['hug','Hugging'],['frame','Frame'],['flare','Melted'],['hud','Control room'],['tint','Coloured text'],['stripe','Striped']].map(([k,n])=>`<button data-v="${k}">${n}</button>`).join('')}</div></fieldset>
<fieldset><legend>Desktops</legend><div class="seg" data-s="wsStyle">${CAT.spaces.list.map(p=>`<button data-v="${p.space}">${p.n}</button>`).join('')}</div></fieldset>${[['barSize','Thickness'],['barLen','Length'],['barText','Text and icons'],['barGap','Space between']].map(ranger).join('')}</div>
<h3>Dock</h3><div class="opts"><fieldset><legend>When I point at an icon</legend><div class="seg" data-s="dockFx"><button data-v="wave">Wave</button><button data-v="swell">One grows</button><button data-v="lift">Lifts</button><button data-v="glow">Lights up</button><button data-v="none">Nothing</button></div></fieldset><fieldset><legend>Open apps show</legend><div class="seg" data-s="dockMark"><button data-v="dot">A dot</button><button data-v="line">A line</button><button data-v="ring">A ring</button><button data-v="none">Nothing</button></div></fieldset>${[['dockSize','Icon size'],['dockGap','Space between icons'],['dockZoom','How much icons grow']].map(ranger).join('')}</div><h3>Blocks</h3><div class="tray"></div></section>`);
  const bench=one('.bench',h),tray=one('.tray',h);
  Lib.edge=EDGES.find(g=>me.bars[g].flat().length)||'bottom';let focusOn=null;
  const put=(k,from,z,i)=>{const nb=clone(me.bars),g=Lib.edge;if(from){nb[g][from[0]].splice(from[1],1);if(from[0]===z&&from[1]<i)i--}if(z!==null){nb[g][z].splice(i,0,k);focusOn=[z,i]}else focusOn=null;commit({bars:nb})};
  let sig='';const draw=()=>{const now=JSON.stringify([me.bars[Lib.edge],Lib.edge,me.barStyle,me.barSize,me.barGap,me.barLen,me.barText,me.wsStyle,me.icons,me.dockFx,me.dockMark,me.dockSize,me.dockGap]);one('.luck',h).onclick=()=>lucky('bars');
    for(const s of all('.seg',h))for(const b of s.children)b.setAttribute('aria-pressed',(s.dataset.s==='edge'?Lib.edge:me[s.dataset.s])===b.dataset.v);
    for(const b of all('[data-s=edge] button',h))b.classList.toggle('has',me.bars[b.dataset.v].flat().length>0);for(const r of all('[data-r]',h))if(document.activeElement!==r)r.value=me[r.dataset.r];
    if(now===sig)return;sig=now;const side=Lib.edge==='left'||Lib.edge==='right',st=stage('paper bstage '+(side?'tall':'strip'));bench.replaceChildren(st);drawBar(st,me,Lib.edge,{edit:true});
    for(const x of all('.blk',st)){const z=+x.parentNode.dataset.z,i=+x.dataset.i,k=x.dataset.b;x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label',BL[k].n+'. Arrow keys move it, Delete removes it.');for(const f of all('button,input,a',x))f.tabIndex=-1;
      x.onkeydown=e=>{const L=me.bars[Lib.edge],d=/Left|Up/.test(e.key)?-1:/Right|Down/.test(e.key)?1:0;if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();return put(k,[z,i],null)}if(!d||!/^Arrow/.test(e.key))return;e.preventDefault();let Z=z,I=i+d;if(I<0){Z--;I=Z>=0?L[Z].length:0}else if(I>=L[z].length){Z++;I=0}if(Z<0||Z>2)return;const nb=clone(me.bars);nb[Lib.edge][z].splice(i,1);nb[Lib.edge][Z].splice(I,0,k);focusOn=[Z,I];commit({bars:nb})};
      grab(x,k,[z,i])}
    fitBar(st);
    if(focusOn){one(`.zone[data-z="${focusOn[0]}"] .blk[data-i="${focusOn[1]}"]`,st)?.focus({preventScroll:true});focusOn=null}};
  function grab(x,k,from){x.onpointerdown=e=>{if(e.button)return;const r=x.getBoundingClientRect(),X=e.clientX,Y=e.clientY;let g=null;const aim=v=>{let best=null;for(const z of all('.zone',bench)){const q=z.getBoundingClientRect(),pad=26;if(v.clientX>q.x-pad&&v.clientX<q.right+pad&&v.clientY>q.y-pad&&v.clientY<q.bottom+pad){const side=Lib.edge==='left'||Lib.edge==='right',L=[...z.querySelectorAll('.blk')];let i=L.findIndex(b=>{const c=b.getBoundingClientRect();return side?v.clientY<c.y+c.height/2:v.clientX<c.x+c.width/2});best=[z,i<0?L.length:i]}}return best};
      const mv=v=>{if(!g){if(Math.hypot(v.clientX-X,v.clientY-Y)<6)return;g=x.cloneNode(true);const live=x.querySelectorAll('canvas');g.querySelectorAll('canvas').forEach((c,i)=>{c.width=live[i].width;c.height=live[i].height;c.getContext('2d').drawImage(live[i],0,0)});const hold=stage('ghosth');hold.append(g);document.body.append(hold);hold.style.cssText+=`;left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px;zoom:1`;x.classList.add('lift');document.documentElement.classList.add('grabbing')}
        g.parentNode.style.translate=`${v.clientX-X}px ${v.clientY-Y}px`;const a=aim(v);for(const z of all('.zone',bench))z.classList.toggle('over',a?.[0]===z)};
      const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);document.documentElement.classList.remove('grabbing');if(!g){if(!from)put(k,null,Lib.zone,me.bars[Lib.edge][Lib.zone].length);else Lib.zone=from[0];return}g.parentNode.remove();x.classList.remove('lift');for(const z of all('.zone',bench))z.classList.remove('over');const a=v.type==='pointerup'&&aim(v);if(a)put(k,from,+a[0].dataset.z,a[1]);else if(from&&v.type==='pointerup')put(k,from,null)};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);e.preventDefault();x.focus?.({preventScroll:true})}}
  for(const k in BL){const b=el(`<div class="chip" role="button" tabindex="0" aria-label="Add ${BL[k].n}"><div></div><span>${BL[k].n}</span></div>`),st=stage('chipst',{...me,barStyle:'pills'});b.firstChild.replaceWith(st);drawBar(st,{...me,barStyle:'pills',bars:{top:[[],[k],[]]}},'top');for(const f of all('button,input',st))f.tabIndex=-1;grab(b,k,null);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(k,null,Lib.zone,me.bars[Lib.edge][Lib.zone].length)}};tray.append(b)}
  for(const s of all('.seg',h))s.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;if(s.dataset.s==='edge'){Lib.edge=v;draw()}else commit({[s.dataset.s]:v})};
  for(const r of all('[data-r]',h))r.oninput=()=>commit({[r.dataset.r]:+r.value});
  owned(h,()=>on('set',draw));draw();widths.observe(bench);return h}

// ---------- Colour maker
function mixer(){const h=el(`<section class="maker mixer" aria-label="Mix your own colour"><div class="mhead"><h2>Mix your own</h2></div><div class="opts"><label class="pickc">Colour<input type="color" data-c></label><fieldset><legend>Mood</legend><div class="seg" data-s="style">${[['soft','Soft'],['vivid','Vivid'],['deep','Deep'],['duo','Two colours'],['mono','Grey']].map(([k,n])=>`<button data-v="${k}">${n}</button>`).join('')}</div></fieldset><fieldset><legend>Light or dark</legend><div class="seg" data-s="mode"><button data-v="dark">Dark</button><button data-v="light">Light</button><button data-v="auto">Follow the picture</button></div></fieldset></div></section>`);
  const f=()=>{one('[data-c]',h).value=me.seed;for(const s of all('.seg',h))for(const b of s.children)b.setAttribute('aria-pressed',me[s.dataset.s]===b.dataset.v)};one('[data-c]',h).oninput=e=>commit({src:'custom',seed:e.target.value});for(const s of all('.seg',h))s.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(v)commit({[s.dataset.s]:v})};owned(h,()=>on('set',f));f();return h}

// ---------- Pages
const HOME={setups:['Striped deck','Mocha','Control room','Night road'],bars:4,docks:['Wave','One grows','Roomy circles','Colourful wave'],spaces:['Maze','Shapes','Linked numbers','Line'],widgets:['World view','Halo player','Two hands','Keyboard','Switch tiles','System facts','Cookie clock','User card','City clock','Wavy song card','Song card','Picture converter','Flip clock','Record player','Year in dots','Orbit clock','Round sound','Calculator','Moon tonight','Load rings','World clock','Tear-off date'],colours:9,locks:4,air:4,windows:4,walls:['Blue gaze','City dusk','Red light','Pink field','Hand in the rain'],type:4,shapes:['Cookie','Flower','Glass','Bold outline','Colourful','Gem'],motion:4,search:['Slanted pictures','Search in the middle','Panel on the right']};
const pickHome=k=>Array.isArray(HOME[k])?HOME[k].map(n=>CAT[k].list.find(p=>p.n===n)).filter(Boolean):CAT[k].list.slice(0,HOME[k]);
const total=Object.values(CAT).reduce((n,c)=>n+c.list.length,0)+Object.keys(BL).length,count=k=>CAT[k].list.length+(k==='bars'?Object.keys(BL).length:0);
function go(k,keepScroll){Lib.here=CAT[k]?k:'';const V=one('#view');V.className='v-'+(Lib.words?'found':Lib.here||'home');V.replaceChildren();
  for(const a of all('#rail a'))a.toggleAttribute('aria-current',!Lib.words&&a.hash.slice(1)===Lib.here);
  if(Lib.words){const L=Object.values(CAT).flatMap(c=>c.list.filter(p=>(p.n+' '+c.n+' '+c.one+' '+(p.g||'')).toLowerCase().includes(Lib.words))),bl=Object.keys(BL).filter(b=>BL[b].n.toLowerCase().includes(Lib.words)).length;
    V.append(el(`<h1 class="t">${L.length?L.length+(L.length===1?' part':' parts')+' for ':'Nothing for '}“${esc(Lib.words)}”</h1>`));for(const c in CAT){const M=L.filter(p=>p.k===c);if(M.length){V.append(el(`<h2 class="g">${CAT[c].n}</h2>`));const g=el(`<div class="shelf s-${c}"></div>`);g.append(...M.slice(0,24).map(part));V.append(g)}}if(!L.length)V.append(el('<p class="dm">Try “clock”, “glass” or “dock”.</p>'))}
  else if(!Lib.here){V.append(el('<h1 class="t">Build your desktop, part by part.</h1>'));for(const c in CAT){const s=el(`<section class="row1"><div class="sh1"><h2>${CAT[c].n}</h2><p class="dm">${CAT[c].about}</p><a href="#${c}">See all ${count(c)}</a></div><div class="shelf s-${c} few"></div></section>`);one('.shelf',s).append(...pickHome(c).map(part));V.append(s)}}
  else{const c=CAT[k],gs=[...new Set(c.list.map(p=>p.g).filter(Boolean))];if(!gs.includes(Lib.tag))Lib.tag='';V.append(el(`<div class="phead1"><h1 class="t">${c.n}</h1><p class="dm">${c.about}</p></div>`));if(k==='setups'){const x=el(`<section class="maker mix"><div class="mhead"><h2>Surprise me</h2><p class="dm">Mix the parts of every setup into a new desktop, or let me pick a finished one.</p></div><div class="mixb"><button class="btn main">Mix everything</button><button class="btn">Pick a setup</button></div></section>`),[a,b]=all('button',x);a.onclick=()=>lucky();b.onclick=()=>lucky('setups');V.append(x)}if(k==='bars')V.append(maker());if(k==='colours')V.append(mixer());
    const f=el('<div class="filters"></div>');if(gs.length){const s=el(`<div class="seg" aria-label="Show">${['',...gs].map(g=>`<button data-g="${g}" aria-pressed="${g===Lib.tag}">${g||'All'}</button>`).join('')}</div>`);s.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;Lib.tag=b.dataset.g;for(const x of s.children)x.setAttribute('aria-pressed',x===b);fill()};f.append(s)}
    if(k==='widgets'){const s=el(`<div class="seg" aria-label="Background">${[['','Own look'],['surface','Panel'],['tonal','Soft colour'],['accent','Main colour'],['second','Second colour'],['clear','No background']].map(([v,n])=>`<button data-t="${v}" aria-pressed="${v===Lib.tone}">${n}</button>`).join('')}</div>`);s.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;Lib.tone=b.dataset.t;for(const x of s.children)x.setAttribute('aria-pressed',x===b);fill()};f.append(s)}
    if(!['setups','bars'].includes(k)){const x=el('<button class="btn luck">Surprise me</button>');x.onclick=()=>lucky(k);f.append(x)}if(f.children.length)V.append(f);const g=el(`<div class="shelf s-${k}"></div>`),fill=()=>{g.replaceChildren(...c.list.filter(p=>!Lib.tag||p.g===Lib.tag).map(part));marks()};V.append(g);fill()}
  marks();if(!keepScroll)scrollTo(0,0)}
addEventListener('hashchange',()=>{Lib.words='';one('#q').value='';Lib.tag='';go(location.hash.slice(1))});

// ---------- Start
(async()=>{
  await Promise.all(WALLS.map(async x=>{try{thumbs[x.id]=await load(x.th);swatches(thumbs[x.id],x.id)}catch{}}));
  let s=null;try{s=JSON.parse(localStorage.getItem('setups-mine'))}catch{}me=S=s?clean(s):clean(SETUPS[0].s);
  one('#q').placeholder=`Search ${total} parts`;
  one('#rail').innerHTML=`<a href="#">Everything</a>`+Object.keys(CAT).map(k=>`<a href="#${k}"><span>${CAT[k].n}</span><small>${count(k)}</small></a>`).join('');
  const D0=one('#mine'),wide=matchMedia('(min-width:1100px)');
  const fitF=()=>{const F=Lib.frame;if(!F)return;const big=D0.classList.contains('big'),ww=D0.clientWidth;F.style.width=big?ww+'px':'1600px';F.style.height=big?D0.clientHeight+'px':'900px';F.style.transform=big?'none':`scale(${ww/1600})`};
  const start=()=>{if(Lib.frame||!wide.matches)return;const F=Lib.frame=document.createElement('iframe');F.title='Your desktop';F.setAttribute('sandbox','allow-scripts allow-downloads');F.inert=!D0.classList.contains('big');F.src='try.html#'+encodeURIComponent(JSON.stringify({s:me}));D0.prepend(F);fitF()};
  new ResizeObserver(fitF).observe(D0);wide.onchange=start;
  addEventListener('message',e=>{if(!Lib.frame||e.source!==Lib.frame.contentWindow||!e.data?.selmora)return;const m=e.data;if(m.is==='ready'){D0.classList.add('ready');if(Lib.seq||!same(share(me),me))Lib.frame.contentWindow.postMessage({selmora:1,state:me,seq:++Lib.seq},'*')}
    if(m.is==='esc'&&(!m.open.length||mode==='edit'&&m.open.join()==='edit'))leave();
    if(m.is==='look'&&(m.seq||0)>=Lib.seq&&JSON.stringify(m.s)!==JSON.stringify(share(me)))commit(m.s,null,{send:false})});
  one('#undo').onclick=()=>{const h=Lib.hist.pop();if(h){lastKey='';become(h)}};
  one('#lucky').onclick=()=>lucky();one('#fresh').onclick=()=>{commit(CAT.setups.list[0].setup.s);say('Back to the start. Undo brings yours back.')};
  // Your desktop over the whole page: 'play' to use it, 'edit' to move its parts. What you change there is kept, and Undo brings it back.
  let mode='';const seat=()=>{for(const g of['bottom','right'])D0.style.setProperty('--'+g,me.bars[g].flat().length?me.barSize+'px':'0px')};on('set',seat);seat();
  const big=v=>{mode=v;D0.classList.toggle('big',!!v);document.documentElement.classList.toggle('arranging',!!v);fitF();if(Lib.frame){Lib.frame.inert=!v;Lib.frame.contentWindow.postMessage({selmora:1,edit:v==='edit'},'*');if(v)Lib.frame.focus()}};
  const leave=()=>{if(!mode)return;const b=mode==='edit'?'#arrange':'#tryit';big('');one(b).focus({preventScroll:true})};
  one('#tryit').onclick=()=>big('play');one('#arrange').onclick=()=>{big('edit');say('Drag anything. Pull the corner of a widget to resize it.')};one('#done').onclick=leave;
  addEventListener('keydown',e=>{if(e.key==='Escape')leave()});
  const code=()=>pack(me,{name:'My setup'});
  for(const b of all('.copy'))b.onclick=async()=>{const c=await code();try{await navigator.clipboard.writeText(c);say('Copied. In Selmora, paste it in Settings, Layouts.')}catch{say('Your browser blocked copying. Use Download instead.')}};
  one('#down').onclick=async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await code()],{type:'text/plain'}));a.download='my-setup.selmora';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  let t;one('#q').oninput=e=>{clearTimeout(t);t=setTimeout(()=>{Lib.words=e.target.value.trim().toLowerCase();go(location.hash.slice(1))},140)};
  addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.closest('input,textarea')){e.preventDefault();one('#q').focus()}});
  dress(document.documentElement,me);dark=palette(me).dk;go(location.hash.slice(1));start();document.documentElement.dataset.ready=1;
})();
