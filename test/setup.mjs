// Tests the setup code and the safety check, without a browser.  node --test test/setup.mjs
import{test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import vm from'node:vm';import{deflateRawSync}from'node:zlib';
const dir=new URL('../desktop/engine/',import.meta.url),read=f=>fs.readFileSync(new URL(f,dir),'utf8');
const box={document:{getElementById:()=>null,documentElement:{},body:{}},matchMedia:()=>({matches:false}),addEventListener(){},setInterval(){},navigator:{},localStorage:{},innerWidth:1600,innerHeight:900,console,Blob,Response,CompressionStream,DecompressionStream,TextDecoder,atob,btoa,Uint8Array};
// The wallpapers are not in the repository, so only their names are used here.
vm.createContext(box);vm.runInContext(`const WALLS=['w0','w1','w2','w5','w13','w16','w17','w24','w3','w7','w20','w23','redlight','kita','seascape','stairs','w21','umbrella','w11'].map(id=>({id,src:'',th:''}));`+['core.js','parts.js','more.js','shells.js','setup.js'].map(read).join('\n')+'\n;globalThis.x={clean,pack,unpack,share,pre,LAYOUTS,BASE,CHOICES,RANGES,GRID,MAX,LIMIT,BL,WG}',box);
const{clean,pack,unpack,share,pre,LAYOUTS,BASE,CHOICES,RANGES,GRID,MAX,LIMIT}=box.x;
const plain=o=>JSON.parse(JSON.stringify(o)),same=(a,b,m)=>assert.deepEqual(plain(a),plain(b),m),raw=o=>'selmora1.'+deflateRawSync(Buffer.from(typeof o==='string'?o:JSON.stringify(o))).toString('base64url');
const fails=(text,why)=>assert.rejects(unpack(text),e=>why.test(e.message));

test('the built-in layouts pass the check unchanged and survive a round trip',async()=>{
  assert.equal(Object.keys(LAYOUTS).length,21);
  for(const k in LAYOUTS){const s=pre(k);assert.equal(JSON.stringify(clean(s)),JSON.stringify(s),k);
    const u=await unpack(await pack(s,{name:k,by:'Selmora',open:LAYOUTS[k].open}));same(u.s,share(s),k);assert.equal(u.name,k);assert.equal(u.by,'Selmora');assert.equal(u.wall,s.wall);same(u.open,LAYOUTS[k].open||[])}
});
test('nothing personal is in a code, or gets in through one',async()=>{
  const s={...pre('paper'),name:'SECRET',css:'SECRET{}',pins:['term'],eq:[5,5,5,5,5],idle:7,rotate:9};s.widgets[1].text='SECRET note';s.widgets[1].pic='w2';
  const u=await unpack(await pack(s));assert.ok(!JSON.stringify(u).includes('SECRET'));
  const v=await unpack(raw({v:1,s}));assert.ok(!JSON.stringify(v).includes('SECRET'));
  for(const k of['name','css','pins','eq','idle','rotate'])assert.ok(!(k in u.s)&&!(k in v.s),k);
});
test('your own settings are kept by the check',()=>{
  const s={...pre('paper'),name:'Sam',css:'.a{color:red}',pins:['term'],eq:[5,-5,0,0,12],idle:7,rotate:9,font:'My Font 2, "Segoe UI"'};s.keys.launch='ctrl+alt+shift+Enter';s.keys.edit='é';same(clean(s),s);same(clean(clean(s)),clean(s));
});
test('unknown choices and huge numbers are repaired',()=>{
  for(const k in CHOICES){assert.ok(CHOICES[k].includes(BASE[k]),k);for(const v of['nope','constructor','__proto__',7,null,['pills']])assert.equal(clean({[k]:v})[k],BASE[k],k);for(const v of CHOICES[k])assert.equal(clean({[k]:v})[k],v)}
  for(const k in RANGES){const[a,b]=RANGES[k];assert.equal(clean({[k]:1e9})[k],b);assert.equal(clean({[k]:-1e9})[k],a);for(const v of[NaN,Infinity,'5',null])assert.equal(clean({[k]:v})[k],BASE[k])}
  assert.equal(clean({pick:1.4}).pick,1);
});
test('every setting has a rule',()=>{
  const own=['name','wall','seed','shape','font','head','bars','pins','widgets','lock','lockShape','panelW','eq','keys','css'];
  for(const k in BASE)assert.ok(k in CHOICES||k in RANGES||typeof BASE[k]==='boolean'||own.includes(k),k);
});
test('the check and the settings window agree',()=>{
  const src=read('shell.js');let n=0;
  for(const m of src.matchAll(/seg\('(\w+)','[^']*',(\[\[.*?\]\])/g)){same(eval(m[2]).map(x=>x[0]).sort(),[...CHOICES[m[1]]].sort(),m[1]);n++}assert.equal(n,Object.keys(CHOICES).length);
  n=0;for(const m of src.matchAll(/rg\('(\w+)','[^']*',(\d+),(\d+)/g)){same([+m[2],+m[3]],RANGES[m[1]],m[1]);n++}assert.equal(n,Object.keys(RANGES).length-1,'pick has no slider');
});
test('bad widgets and blocks',()=>{
  const g=o=>({t:'clock',v:'stack',x:1,y:1,w:5,h:5,tone:'clear',...o});
  assert.equal(clean({widgets:Array(5000).fill(g())}).widgets.length,MAX.widgets);
  same(clean({widgets:['constructor','__proto__','toString',['clock'],null,5].map(t=>g({t})).concat(null,'x',g({x:'1'}))}).widgets,[]);
  const L=clean({widgets:[g({id:'__proto__'}),g({id:'constructor'}),g({id:'a'}),g({id:'a'}),g({id:'"><img>'}),g({x:-9,y:1e9,w:1e9,h:0,evil:'x'})]}).widgets;
  assert.equal(new Set(L.map(o=>o.id)).size,6);for(const o of L){assert.ok(!(o.id in{})&&/^\w+$/.test(o.id));assert.ok(o.x>=0&&o.y>=0&&o.x+o.w<=GRID[0]&&o.y+o.h<=GRID[1]&&o.h>=2);assert.ok(!('evil'in o))}
  same(clean({bars:{top:[['constructor','clock',['clock']],'clock',null]}}).bars,{top:[['clock'],[],[]],bottom:[[],[],[]],left:[[],[],[]],right:[[],[],[]]});
  assert.equal(clean({bars:{top:[Array(5000).fill('clock')]}}).bars.top[0].length,MAX.blocks);same(clean({bars:'x'}).bars,BASE.bars);
  same(clean({pins:['constructor','term','term'],panelW:['toString','music']}),{...plain(BASE),pins:['term'],panelW:['music']});
});
test('other strange values',()=>{
  for(const o of[null,undefined,5,'x',[],{}])same(clean(o),BASE);
  const n=clean(JSON.parse('{"__proto__":{"barStyle":"full"},"keys":{"launch":"","edit":"+","walls":"ctrl+","constructor":"x","lock":"p"},"shape":"constructor","lockShape":"toString","lock":"valueOf","wall":"constructor","seed":"red","font":"x;}body{display:none","head":"url(http://x)","eq":[99,"5",null]}'));
  same(n,{...plain(BASE),keys:{...plain(BASE.keys),lock:'p'},eq:[12,0,0,0,0]});assert.equal(n.constructor.name,'Object');
});
test('codes that are broken, too big or from the future are refused',async()=>{
  const good=await pack(pre('zen'));
  for(const t of['','hello','selmora1.',null,undefined,{},'selmora1.<b>'])await fails(t,/not a setup code/);
  for(const t of[good.slice(0,-20),'selmora1.AAAA',raw('not json')])await fails(t,/damaged/);
  for(const o of[5,null,[],{},{s:5},{s:[]}])await fails(raw(o),/not a setup code/);
  await fails(good.replace('selmora1','selmora2'),/newer/);await fails('selmora1.'+'A'.repeat(LIMIT.code),/too long/);await fails(' '.repeat(1e6),/too long/);
  const bomb=raw(' '.repeat(12e6));assert.ok(bomb.length<LIMIT.code,'the bomb is small enough to get past the first limit');await fails(bomb,/damaged/);
});
test('a code still opens with spaces and line breaks from a chat, and its texts are tidy',async()=>{
  const c=await pack(pre('zen'));same((await unpack('\n '+c.replace(/(.{60})/g,'$1\r\n')+' ')).s,share(pre('zen')));
  const u=await unpack(raw({v:1,name:' A\u202e\nB'+'x'.repeat(99),by:{},open:['term','constructor',...Array(50).fill('files')],s:{wall:'own123'}}));
  assert.ok(u.name.startsWith('ABx'));assert.equal(u.name.length,40);assert.equal(u.by,'');assert.equal(u.open.length,6);assert.equal(u.wall,'own123');assert.equal(u.s.wall,'w16');
});
