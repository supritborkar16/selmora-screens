// Uses the library like a person would.  node test/library.mjs [folder for pictures]   Needs serve.mjs running.
// Add 'look' or 'use' after the folder to run one half.
import{chrome}from'./chrome.mjs';
chrome(async({js,click,key,until,open,pic,size,cmd,sleep,ok,logs})=>{
  await open('/index.html');ok('the library starts',await until(`document.documentElement.dataset.ready`),logs.join(' | '));
  ok('your desktop runs beside it',await until(`document.querySelector('#mine').className.includes('ready')`),logs.join(' | '));await sleep(500);await pic('home');for(const n of[1,2,3]){await js(`scrollTo(0,${n*840})`);await sleep(250);await pic('home'+n)}
  const half=process.argv[3];
  if(half!=='use'){
  const drawn=await js(`JSON.stringify(Object.values(CAT).flatMap(c=>c.list.map(p=>{try{part(p);return null}catch(e){return p.n+': '+e.message}})).filter(Boolean))`);ok('every part can be drawn',drawn==='[]',drawn);
  const kept=await js(`JSON.stringify(Object.values(CAT).flatMap(c=>c.list.filter(p=>p.patch&&!same(p.patch,clean({...me,...p.patch}))).map(p=>c.n+' '+p.n)))`);ok('the safety check leaves every part as it is',kept==='[]',kept);
  ok('a setup code opens again as the same desktop',await js(`pack(me,{name:'Mine'}).then(unpack).then(u=>u.name==='Mine'&&JSON.stringify(u.s)===JSON.stringify(share(me)))`)===true);
  const names=await js(`JSON.stringify(Object.values(CAT).flatMap(c=>{const s={};return c.list.filter(p=>s[p.n]||!(s[p.n]=1)).map(p=>c.n+' '+p.n)}))`);ok('no two parts in a section share a name',names==='[]',names);
  for(const s of['bars','widgets','colours','locks','windows','air','type','shapes','motion','search']){await js(`location.hash='${s}'`);await sleep(700);await pic(s);if(s==='bars')ok('bars have their background',await js(`getComputedStyle(document.querySelector('.s-bars .blk'),'::before').backgroundColor`)!=='rgba(0, 0, 0, 0)');if(['bars','widgets'].includes(s)){for(const n of[1,2,3]){await js(`scrollTo(0,${n*840})`);await sleep(250);await pic(s+n)}}}
  await size(390,844,true);await open('/index.html');await sleep(1500);ok('fits a phone',await js('document.documentElement.scrollWidth<=innerWidth'),await js('document.documentElement.scrollWidth'));await pic('phone');await js(`location.hash='bars'`);await sleep(800);await pic('phone-bars');
  }
  if(half!=='look'){await size(1440,900);if(!half)await open('/index.html');await until(`document.querySelector('#mine').className.includes('ready')`);
  await js(`location.hash='bars'`);await sleep(500);
  await js(`[...document.querySelectorAll('.part')].find(t=>t.item.n==='Notch').querySelector('.use').click()`);
  ok('using a bar changes your desktop',await js(`me.barStyle==='notch'&&[...document.querySelectorAll('.part.on')].some(t=>t.item.n==='Notch')`)===true);
  await sleep(900);ok('and the desktop agrees',await js(`me.barStyle`)==='notch');
  // Drag the clock block into the first group.
  const at=await js(`(()=>{const r=q=>{const b=document.querySelector(q).getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]};document.querySelector('.maker').scrollIntoView();return JSON.stringify([r('.bench [data-b=clock]'),r('.bench .zone[data-z="0"]')])})()`),[a,b]=JSON.parse(at);
  const m=(type,p)=>cmd('Input.dispatchMouseEvent',{type,x:p[0],y:p[1],button:'left',buttons:type==='mouseReleased'?0:1,clickCount:1});
  await m('mousePressed',a);for(let i=1;i<=8;i++)await m('mouseMoved',[a[0]+(b[0]-a[0])*i/8,a[1]+(b[1]-a[1])*i/8]);await pic('dragging');await m('mouseReleased',b);
  ok('a block can be dragged to another place',await js(`me.bars.top[0].includes('clock')&&!me.bars.top[2].includes('clock')`)===true,await js('JSON.stringify(me.bars.top)'));
  await js(`document.querySelector('.bench [data-b=clock]').focus()`);await key('Delete','Delete',46);ok('Delete removes a block',await js(`!me.bars.top.flat().includes('clock')`)===true);
  await js(`document.querySelector('.tray .chip[aria-label="Add Moon"]').focus()`);await key('Enter','Enter',13);ok('Enter adds a block',await js(`me.bars.top.flat().includes('moon')`)===true);
  await js(`location.hash='widgets'`);await sleep(500);const n=await js('me.widgets.length');
  const add=x=>js(`[...document.querySelectorAll('.part')].find(t=>t.item.n==='${x}').querySelector('.use').click()`);await add('Flip clock');await add('Dice');
  ok('widgets are added without covering each other',await js(`me.widgets.length===${n}+2&&!me.widgets.some((a,i)=>me.widgets.some((b,j)=>j>i&&a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h))`)===true);
  await sleep(1200);await pic('mine');await add('Dice');ok('and taken off again',await js('me.widgets.length')===n+1);
  const calc=await js(`(()=>{const c=[...document.querySelectorAll('.part')].find(t=>t.item.n==='Calculator');for(const k of['1','2','×','3','−','6','='])[...c.querySelectorAll('.calc button')].find(b=>b.textContent===k).click();return c.querySelector('output').textContent})()`);ok('the calculator works',calc==='30',calc);
  await js(`document.querySelector('#undo').click()`);ok('Undo goes back',await js('me.widgets.length')===n+2);
  await js(`location.hash='colours'`);await sleep(400);await js(`[...document.querySelectorAll('.part')].find(t=>t.item.n==='Garden').querySelector('.use').click()`);await sleep(1000);ok('the library wears your colour',await js(`getComputedStyle(document.documentElement).colorScheme`)==='light');await pic('light');
  const kept=await js('JSON.stringify(share(me))');await open('/index.html');await until(`document.documentElement.dataset.ready`);ok('your desktop is remembered',await js('JSON.stringify(share(me))')===kept);
  await js(`(()=>{const q=document.querySelector('#q');q.value='clock';q.dispatchEvent(new Event('input'))})()`);await sleep(500);ok('search finds parts',await js(`document.querySelectorAll('.part').length`)>8);await pic('search-clock');
  await js(`(()=>{const q=document.querySelector('#q');q.value='';q.dispatchEvent(new Event('input'))})()`);await until(`document.querySelector('#mine').className.includes('ready')`);
  await click('#arrange');ok('Arrange opens your desktop over the whole page',await until(`document.querySelector('#mine').clientWidth===innerWidth||document.querySelector('#mine').clientWidth>1400`,3000));await sleep(1200);await pic('arrange');await click('#done');await sleep(400);ok('Done brings the library back',await js(`document.querySelector('#mine').clientWidth<600`)===true);
  // Try it out: a click makes the desktop fill the page, and Escape comes back.
  const isBig=()=>js(`document.querySelector('#mine').clientWidth>=innerWidth-20`),inFrame=()=>js(`document.activeElement===Lib.frame`);
  ok('the preview is not hidden by its button',await js(`getComputedStyle(document.querySelector('#tryit')).backgroundColor`)==='rgba(0, 0, 0, 0)');ok('the Esc label can be read',await js(`getComputedStyle(document.querySelector('#done kbd')).backgroundColor`)==='rgba(0, 0, 0, 0)');
  await click('#tryit');await sleep(700);ok('a click on your desktop opens it at full size, ready for the keyboard',await isBig()&&await inFrame()&&!await js(`Lib.frame.inert`));await pic('try');
  const mood=await js('me.mode');await key('d','KeyD',68);ok('its shortcuts work, and the library follows',await until(`me.mode!=='${mood}'`,3000));
  await key(' ','Space',32);await sleep(500);await key('Escape','Escape',27);await sleep(300);ok('Escape closes the search first',await isBig()===true);
  await key('Escape','Escape',27);await sleep(400);ok('and then comes back to the library',await isBig()===false&&await js(`document.activeElement.id==='tryit'&&Lib.frame.inert`)===true);
  await click('#arrange');await sleep(500);await key('Escape','Escape',27);await sleep(400);ok('Escape leaves Arrange too',await isBig()===false);
  await js(`location.hash='locks'`);await sleep(400);await js(`[...document.querySelectorAll('.part')].find(t=>t.item.n==='Flip clock').querySelector('.use').click()`);await sleep(1100);await pic('locked');
  await open('/setup.html?id=mist');await until(`document.querySelector('#desk').className.includes('ready')`);await js(`document.querySelector('#base').click()`);await until(`typeof me==='object'&&document.documentElement.dataset.ready`);ok('a setup can be taken into the library',await js('me.wall')==='w13');
  }
  // Chrome reports a skipped page animation as an error. The page still opens.
  const real=logs.filter(l=>!/ViewTransition/.test(l));ok('no errors',!real.length,real.slice(0,6).join(' | '));
});
