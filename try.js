// Runs the real desktop inside the site. Loaded after parts.js and before shell.js.
// The setup arrives in the address after #, and nothing is saved.
'use strict';
{
  let first={};try{first=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch{}
  const mem={now:{...first.s,css:''},seen:1};
  store.get=k=>mem[k]??null;store.set=(k,v)=>{mem[k]=v};
  const tell=m=>parent!==window&&parent.postMessage({selmora:1,...m},'*');
  let ready=false,last='',seq=0;
  const report=()=>{if(!ready||!pal)return;const m=JSON.stringify([S,pal]);if(m===last)return;last=m;tell({is:'look',s:share(S),pal,seq})};
  on('set',report);on('wall',report);
  addEventListener('focus',()=>tell({is:'focus',on:true}));addEventListener('blur',()=>tell({is:'focus',on:false}));
  addEventListener('message',e=>{if(e.source!==parent||!e.data?.selmora)return;
    if(e.data.state){seq=e.data.seq;last='';set(clean({...e.data.state,css:''}));report();demo(e.data.show)}
    if('edit'in e.data)toggle('edit',!!e.data.edit);
    const a=e.data.act;if(typeof a==='string'&&Object.hasOwn(ACT,a)){closePop();ACT[a][1]()}});
  // Escape closes what is open in the desktop first. The page around it hears about it too, and leaves when nothing was open.
  addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=['launch','over','strip','side','adding','locked','edit'].filter(c=>B.classList.contains(c));if(popE||rec||e.target.matches?.('input:not([type=range]):not([type=color]),textarea'))open.push('more');tell({is:'esc',open})},true);
  // After a lock screen, window or search choice, show it for a moment.
  let back=0,undoDemo=null;const demo=k=>{clearTimeout(back);undoDemo?.();undoDemo=null;if(k==='lock'){lock(true);undoDemo=()=>lock(false)}else if(k==='strip'||k==='side'){toggle(k,true);undoDemo=()=>toggle(k,false)}else if(k==='launch'){toggle('launch',true);undoDemo=()=>toggle('launch',false)}
    else if(k==='windows'){desks.forEach(d=>[...d.w].forEach(closeW));['term','files','music'].forEach((a,i)=>setTimeout(()=>openW(a,{auto:true,desk:cur}),i*170));undoDemo=()=>desks.forEach(d=>[...d.w].filter(w=>w.auto).forEach(closeW))}else return;
    back=setTimeout(()=>{undoDemo?.();undoDemo=null},4200)};
  // Wait for the desktop to unlock itself, then open the windows this setup starts with.
  const go=setInterval(()=>{if(!B.classList.contains('locked')&&pal&&$('wall').firstChild){clearInterval(go);
    (first.open||[]).forEach((a,i)=>setTimeout(()=>Object.hasOwn(APPS,a)&&openW(a,{auto:true,desk:0}),still?0:120+i*130));
    setTimeout(()=>{ready=true;report();tell({is:'ready',keys:S.keys,names:Object.fromEntries(Object.entries(ACT).map(([k,v])=>[k,v[0]]))});document.documentElement.dataset.ready=1},900)}},60);
}
