// Gives the desktop the free wallpapers in free/, so a fresh copy builds. It never replaces wallpapers you already have.  node free-walls.mjs
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),list=path.join(here,'desktop/engine/walls.js'),dir=path.join(here,'desktop/walls');
if(fs.existsSync(list)||fs.existsSync(dir)){console.log('You already have wallpapers in desktop/, so nothing was changed.');process.exit()}
fs.cpSync(path.join(here,'free/walls'),dir,{recursive:true});fs.copyFileSync(path.join(here,'free/walls.js'),list);console.log('Added the free wallpapers. Next: node build.mjs');
