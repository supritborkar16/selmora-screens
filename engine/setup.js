// A setup code: the look of a desktop as text that can be copied. It never holds anything personal.
'use strict';
const PRIVATE=['name','css','pins','eq','idle','rotate'];
function share(s){const o=JSON.parse(JSON.stringify(s));for(const k of PRIVATE)delete o[k];
  // Notes are the owner's own words. A picture they added themselves is not on anyone else's PC.
  o.widgets=(o.widgets||[]).map(({text,pic,...w})=>w);return o}
async function pack(s,about={}){
  const z=new Blob([JSON.stringify({v:1,...about,s:share(s)})]).stream().pipeThrough(new CompressionStream('deflate-raw')),b=new Uint8Array(await new Response(z).arrayBuffer());
  return'selmora1.'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
// Reads a setup code. Codes come from strangers, so sizes are limited first and clean() decides what gets through.
// It gives back only the shared part: set() it over your own settings and your name, notes, dock apps, sound and CSS stay.
const LIMIT={code:2e4,open:2e5};
const line=(v,n)=>typeof v==='string'?[...v.replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').trim()].slice(0,n).join(''):'';
async function unpack(text){
  const t=typeof text==='string'&&text.length<=LIMIT.code*2?text.replace(/\s/g,''):'',bad='That is not a setup code.';
  if(typeof text==='string'&&text.length>LIMIT.code*2||t.length>LIMIT.code)throw Error('That setup code is too long.');
  const m=t.match(/^selmora(\d+)\.([\w-]+)$/);if(!m)throw Error(bad);if(m[1]!=='1')throw Error('This setup was made with a newer Selmora.');
  let o;try{const r=new Blob([Uint8Array.from(atob(m[2].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),d=new TextDecoder();let s='',n=0;
    // Counted while it unpacks, so a tiny code cannot grow into something huge.
    for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>LIMIT.open){r.cancel().catch(()=>{});throw 0}s+=d.decode(value,{stream:true})}
    o=JSON.parse(s+d.decode())}catch{throw Error('This setup code is damaged. Copy it again.')}
  if(!o||typeof o!=='object'||!o.s||typeof o.s!=='object'||Array.isArray(o.s))throw Error(bad);
  // wall is the picture it was made with. s.wall differs when this PC does not have that picture.
  return{name:line(o.name,40),by:line(o.by,40),open:(Array.isArray(o.open)?o.open:[]).filter(a=>has(APPS,a)).slice(0,6),wall:/^\w{1,40}$/.test(o.s.wall)?String(o.s.wall):'',s:share(clean(o.s))}}
