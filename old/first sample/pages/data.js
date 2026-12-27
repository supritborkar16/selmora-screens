// The only file that knows where setups, saves and votes are kept.
'use strict';
const Data={
  all:()=>SETUPS,one:id=>SETUPS.find(x=>x.id===id),
  saved(){try{return JSON.parse(localStorage.getItem('setups-saved'))||[]}catch{return[]}},
  save(id){const L=this.saved(),on=!L.includes(id);try{localStorage.setItem('setups-saved',JSON.stringify(on?[...L,id]:L.filter(x=>x!==id)))}catch{return null}return on},
};
const $=q=>document.querySelector(q),el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const VARS=['p','op','t','s1','s2','s3','tx','dm'];
function paint(pal){const r=document.documentElement.style;for(const k of VARS)if(/^oklch\([\d. e-]+\)$/.test(pal?.[k]))r.setProperty('--'+k,pal[k]);r.colorScheme=pal?.dk===false?'light':'dark'}
const card=(x,big)=>`<a class="set ${big?'big':''}" href="setup.html?id=${encodeURIComponent(x.id)}" data-id="${esc(x.id)}"><div class="pic"><img src="shots/${encodeURIComponent(x.id)}.webp" width="1600" height="900" alt="The ${esc(x.name)} desktop"></div><div class="row"><h2>${esc(x.name)}</h2><span class="dm">by ${esc(x.by)}</span></div><p class="about">${esc(x.about)}</p></a>`;
let sayT;function say(t){const s=$('#say');s.textContent=t;s.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>s.classList.remove('on'),3200)}
// The picture that was clicked grows into the desktop on the next page.
addEventListener('click',e=>{const a=e.target.closest?.('.set[data-id]');if(!a)return;const d=$('.desk');if(d)d.style.viewTransitionName='none';a.querySelector('.pic').style.viewTransitionName='desk'});
