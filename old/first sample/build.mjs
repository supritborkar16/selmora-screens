// Builds the site into site/out.  node site/build.mjs [--walls "folder that holds engine/walls.js and walls/"]
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import{fileURLToPath}from'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),desk=path.join(here,'../OS sample'),out=path.join(here,'out');
const i=process.argv.indexOf('--walls'),art=i>0?process.argv[i+1]:desk,cp=(a,b)=>fs.cpSync(a,path.join(out,b),{recursive:true});
fs.mkdirSync(out,{recursive:true});
for(const f of['core.js','parts.js','shell.js','setup.js','style.css'])cp(path.join(desk,'engine',f),'engine/'+f);
cp(path.join(art,'engine/walls.js'),'engine/walls.js');cp(path.join(art,'walls'),'walls');cp(path.join(here,'try.js'),'try.js');cp(path.join(here,'pages'),'.');
const fonts=path.join(art,'../OS/fonts');for(const f of['Barlow-Regular.ttf','Barlow-Medium.ttf','Barlow-SemiBold.ttf'])if(fs.existsSync(path.join(fonts,f)))cp(path.join(fonts,f),'fonts/'+f);
fs.writeFileSync(path.join(out,'try.html'),fs.readFileSync(path.join(desk,'desktop.html'),'utf8').replace('<script src="engine/shell.js">','<script src="engine/setup.js"></script><script src="try.js"></script><script src="engine/shell.js">'));

// The seven built-in layouts are the first setups. They are read from the desktop itself, so there is one copy.
const stub={document:{getElementById:()=>null,documentElement:{},body:{}},matchMedia:()=>({matches:false}),addEventListener(){},localStorage:{},innerWidth:1600,innerHeight:900,console};
vm.createContext(stub);vm.runInContext(fs.readFileSync(path.join(desk,'engine/core.js'),'utf8')+'\n;globalThis.got=Object.entries(LAYOUTS).map(([k,l])=>({id:k,name:l.n,open:l.open||[],s:pre(k)}))',stub);
const notes=JSON.parse(fs.readFileSync(path.join(here,'setups/built-in.json'),'utf8'));
const looks=fs.existsSync(path.join(out,'looks.json'))?JSON.parse(fs.readFileSync(path.join(out,'looks.json'),'utf8')):{};
const list=JSON.parse(JSON.stringify(stub.got)).map(x=>({...x,by:'Selmora',...notes[x.id],pal:looks[x.id]}));
fs.writeFileSync(path.join(out,'setups.js'),'const SETUPS='+JSON.stringify(list).replace(/</g,'\\u003c')+';\n');
console.log(list.length+' setups in '+out);
