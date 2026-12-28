// Uses the setup page like a person would.  node test/page.mjs [folder for pictures]   Needs serve.mjs running.
import{chrome}from'./chrome.mjs';
chrome(async({js,click,key,until,open,pic,size,sleep,ok,logs})=>{
  await open('/setup.html?id=island');
  ok('the desktop starts in its frame',await until(`document.querySelector('#desk').className.includes('ready')`),logs.join(' | '));
  ok('shortcuts are listed',await js(`document.querySelectorAll('#keys button').length`)>8);
  await click('#start');ok('a click hands over the keyboard',await until(`document.querySelector('#desk').classList.contains('in')`,2000));
  await key(' ','Space',32);await sleep(700);await pic('space');await key('Escape','Escape',27);
  const before=await js(`getComputedStyle(document.documentElement).getPropertyValue('--s1')`);await key('d','KeyD',68);
  ok('D changes the desktop, and the button offers your version',await until(`document.querySelector('#copy span').textContent==='Copy my version'`,3000));
  await sleep(1200);ok('the page follows its colours',await js(`getComputedStyle(document.documentElement).getPropertyValue('--s1')`)!==before);await pic('light');
  ok('the code opens again as the same look',await js(`(async()=>{let c='';navigator.clipboard.writeText=async t=>{c=t};document.querySelector('#copy').click();for(let i=0;i<40&&!c;i++)await new Promise(r=>setTimeout(r,50));const b=Uint8Array.from(atob(c.slice(9).replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));const o=JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text());return c.startsWith('selmora1.')&&o.s.mode==='light'&&o.s.wall==='w24'&&o.s.widgets.length===8&&o.name==='Night island remix'&&o.s.name===undefined&&o.s.css===undefined&&o.s.widgets.every(w=>!('text'in w))})()`)===true);
  await click('#again');ok('Start again brings the first look back',await until(`document.querySelector('#desk').className.includes('ready')&&document.querySelector('#copy span').textContent==='Copy setup'`));
  await js(`scrollTo(0,700)`);await sleep(500);await pic('below');await js(`document.querySelector('[data-k=over]').click()`);await sleep(1600);await pic('over');
  await click('#save');ok('Save is remembered',await js(`localStorage.getItem('setups-saved')`)==='["island"]');
  for(const w of[920,970,1100,1300,1600]){await size(w,900);await sleep(200);const n=await js(`document.querySelector('#by').clientWidth`);ok('the description has room at '+w,n>300,n);if(w===970){await js(`scrollTo(0,500)`);await pic('acts')}}
  await size(390,844,true);for(const[u,f]of[['/setup.html?id=mist','phone-setup']]){await open(u);await sleep(500);ok(f+' fits the width',await js('document.documentElement.scrollWidth<=innerWidth'));await pic(f)}
  ok('no errors',!logs.length,logs.join(' | '));
});
