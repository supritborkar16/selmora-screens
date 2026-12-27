// Builds the site into out/.  node build.mjs
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import{fileURLToPath}from'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),desk=path.join(here,'desktop'),out=path.join(here,'out');
const cp=(a,b)=>fs.cpSync(a,path.join(out,b),{recursive:true});
fs.mkdirSync(path.join(out,'engine'),{recursive:true});
for(const f of['core.js','parts.js','more.js','shells.js','shell.js','setup.js','style.css'])cp(path.join(desk,'engine',f),'engine/'+f);
// Look classes such as .b-pills sit on .stage itself, and a scoped rule only reaches that with :scope.
// The library draws many parts on one page, so the desktop's styles are kept inside .stage and measured against it.
{const css=fs.readFileSync(path.join(desk,'engine/style.css'),'utf8'),top=[...css.matchAll(/@property[^}]+}/g)].map(m=>m[0]).join('\n');fs.writeFileSync(path.join(out,'engine/scoped.css'),top+'\n@scope (.stage){\n'+css.replace(/@property[^}]+}/g,'').replace(/(^|[,{}/])(\s*)(\.(?:b-\w+|icons-\w+|sh|glass))(?=[\s.:])/gm,'$1$2:scope$3').replace(/([\d.])vw\b/g,'$1cqw').replace(/([\d.])vh\b/g,'$1cqh')+'\n}\n')}
cp(path.join(desk,'engine/walls.js'),'engine/walls.js');cp(path.join(desk,'walls'),'walls');cp(path.join(here,'try.js'),'try.js');cp(path.join(here,'pages'),'.');
const fonts=path.join(here,'fonts');for(const f of['Barlow-Regular.ttf','Barlow-Medium.ttf','Barlow-SemiBold.ttf'])if(fs.existsSync(path.join(fonts,f)))cp(path.join(fonts,f),'fonts/'+f);
fs.writeFileSync(path.join(out,'try.html'),fs.readFileSync(path.join(desk,'desktop.html'),'utf8').replace('<script src="engine/shell.js">','<script src="try.js"></script><script src="engine/shell.js">'));

// The built-in layouts are the first setups. They are read from the desktop itself, so there is one copy.
const stub={document:{getElementById:()=>null,documentElement:{},body:{}},matchMedia:()=>({matches:false}),addEventListener(){},localStorage:{},innerWidth:1600,innerHeight:900,console};
vm.createContext(stub);vm.runInContext(fs.readFileSync(path.join(desk,'engine/core.js'),'utf8')+'\n;globalThis.got=Object.entries(LAYOUTS).map(([k,l])=>({id:k,name:l.n,open:l.open||[],group:l.group,after:l.after,s:pre(k)}))',stub);
const material=(await import('./setups/material.mjs')).default,base=vm.runInContext('clone(BASE)',stub);
const notes=JSON.parse(fs.readFileSync(path.join(here,'setups/built-in.json'),'utf8'));
const looks=fs.existsSync(path.join(out,'looks.json'))?JSON.parse(fs.readFileSync(path.join(out,'looks.json'),'utf8')):{};
const list=[...JSON.parse(JSON.stringify(stub.got)),...material.map(x=>({open:[],...x,s:{...base,...x.s}}))].map(x=>({...x,by:'Selmora',...notes[x.id],pal:looks[x.id]}));
fs.writeFileSync(path.join(out,'setups.js'),'const SETUPS='+JSON.stringify(list).replace(/</g,'\\u003c')+';\n');
console.log(list.length+' setups in '+out);
