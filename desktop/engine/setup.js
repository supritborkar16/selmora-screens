// A setup code: the look of a desktop as text that can be copied. It never holds anything personal.
'use strict';
const PRIVATE=['name','css','pins','eq','idle','rotate'];
function share(s){const o=JSON.parse(JSON.stringify(s));for(const k of PRIVATE)delete o[k];
  // Notes are the owner's own words. A picture they added themselves is not on anyone else's PC.
  o.widgets=(o.widgets||[]).map(({text,pic,...w})=>w);return o}
async function pack(s,about={}){
  const z=new Blob([JSON.stringify({v:1,...about,s:share(s)})]).stream().pipeThrough(new CompressionStream('deflate-raw')),b=new Uint8Array(await new Response(z).arrayBuffer());
  return'selmora1.'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
