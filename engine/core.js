// The heart: one settings object (S). Change it with set(), and the desktop redraws only what changed.
'use strict';
const $=id=>document.getElementById(id),B=document.body,R=document.documentElement;
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clone=o=>JSON.parse(JSON.stringify(o)),rand=a=>a[Math.random()*a.length|0],wait=ms=>new Promise(r=>setTimeout(r,ms));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

const IC={grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',spark:'M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z',save:'M4 7v12h16V7M2 3h20v4H2zM9 12l3 3 3-3M12 15V9',folder:'M3 6h6l2 2h10v11H3z',check:'M4 12l5 5L20 6',music:'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',term:'M4 6l6 6-6 6M12 18h8',drop:'M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.800 7-12 7-12z',gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',img:'M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M15.500 8.500h.01',power:'M12 3v9M6.300 6.800a8 8 0 1 0 11.400 0',search:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM20 20l-4.800-4.800',bell:'M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M19 5l-1.400 1.400M6.400 17.600L5 19',moon:'M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z',wifi:'M2 9a15 15 0 0 1 20 0M5.500 12.800a10 10 0 0 1 13 0M9 16.500a5 5 0 0 1 6 0M12 20h.01',bt:'M7 7l10 10-5 5V2l5 5L7 17',vol:'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6',bat:'M2 8h17v9H2zM22 11v3',cloud:'M7 18a4.500 4.500 0 0 1 0-9 6 6 0 0 1 11.300 1.500A3.800 3.800 0 0 1 18 18z',cal:'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 3',cpu:'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',play:'M7 4l13 8-13 8z',pause:'M7 4v16M17 4v16',next:'M5 5l10 7-10 7zM19 5v14',prev:'M19 5L9 12l10 7zM5 5v14',x:'M6 6l12 12M18 6L6 18',plus:'M12 4v16M4 12h16',undo:'M8 5L3 10l5 5M3 10h11a6 6 0 0 1 0 12h-2',redo:'M16 5l5 5-5 5M21 10H10a6 6 0 0 0 0 12h2',pen:'M4 20l1-5L16 4l4 4L9 19z',brush:'M20 3L9 14M9 14a4 4 0 0 0-5 4c0 2-2 2-2 2 3 2 9 2 9-3z',win:'M3 4h18v16H3zM3 9h18',bars:'M3 4h18v4H3zM3 16h18v4H3z',font:'M4 20L11 4h2l7 16M7 14h10',motion:'M3 17c4 0 4-10 9-10s5 10 9 10',keys:'M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10',code:'M8 6l-6 6 6 6M16 6l6 6-6 6',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7h.01',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',dice:'M4 4h16v16H4zM8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01',note:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',flag:'M5 21V4h13l-3 4 3 4H5',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',game:'M7 8h10a5 5 0 0 1 0 10l-3-3h-4l-3 3A5 5 0 0 1 7 8zM8 11v3M6.500 12.500h3M16 12.500h.01',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',disk:'M4 5h16v14H4zM4 14h16M16 16.500h.01',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${IC[n]||IC.grid}"/></svg>`;

// ---------- Shapes. All have the same number of points, so one can melt into another.
const SHAPES={circle:()=>1,burst:a=>.88+.12*Math.cos(15*a),trefoil:a=>.82+.18*Math.cos(3*a+Math.PI/2),diamond:a=>.72/(Math.abs(Math.cos(a))**1.25+Math.abs(Math.sin(a))**1.25)**.8+.28,cookie:a=>.93+.07*Math.cos(12*a),gear:a=>.91+.09*Math.cos(8*a),flower:a=>.86+.14*Math.cos(6*a),clover:a=>.83+.17*Math.cos(4*a),square:a=>(Math.abs(Math.cos(a))**6+Math.abs(Math.sin(a))**6)**(-1/6),gem:a=>{const s=Math.PI/3;return Math.cos(s/2)/Math.cos(((a%s)+s)%s-s/2)},leaf:a=>Math.sin(2*a)>0?1:(Math.abs(Math.cos(a))**6+Math.abs(Math.sin(a))**6)**(-1/6)};
const shape=n=>{const f=SHAPES[n]||SHAPES.circle;return'polygon('+Array.from({length:120},(_,i)=>{const a=i/60*Math.PI,r=f(a)*50;return(50+r*Math.cos(a)).toFixed(2)+'% '+(50+r*Math.sin(a)).toFixed(2)+'%'}).join()+')'};

// ---------- Settings
const w=(t,v,x,y,ww,h,tone='surface',o={})=>({id:t+Math.random().toString(36).slice(2,7),t,v,x,y,w:ww,h,tone,...o});
const E=()=>[[],[],[]];
const BASE={name:'',wall:'w16',trans:'circle',blur:0,dim:0,zoom:true,depth:1,fx:'petals',rotate:0,
 src:'wall',seed:'#e8a0c0',pick:0,style:'soft',mode:'dark',
 radius:22,gap:12,border:0,solid:94,glass:0,shadow:true,scale:100,shape:'cookie',icons:'mono',
 font:'"Segoe UI Variable Text","Segoe UI",system-ui',head:'"Segoe UI Black","Segoe UI"',h12:false,secs:false,
 speed:100,ease:'smooth',open:'pop',slide:'vertical',
 barStyle:'pills',barSize:48,barGap:8,barLen:100,barText:100,hide:false,wsStyle:'dots',dockFx:'wave',dockZoom:45,dockSize:80,dockGap:8,dockMark:'dot',strip:'row',bars:{top:E(),bottom:[['launch','ws','title'],['dock'],['music','stats','quick','clock']],left:E(),right:E()},
 pins:['claude','term','files','music','backup','walls','settings'],
 widgets:[],tile:'dwindle',titles:true,fade:97,hover:false,
 lock:'veil',lockShape:'cookie',idle:0,panel:'right',panelW:['toggles','sliders','music','calendar'],lPos:'center',lPic:true,
 eq:[0,0,0,0,0],
 keys:{launch:' ',settings:',',edit:'e',walls:'w',panel:'s',over:'Tab',lock:'l',term:'Enter',claude:'c',close:'q',full:'f',float:'v',shuffle:'r',mode:'d',nextwall:'n',layout:'p',undo:'ctrl+z',redo:'ctrl+y'},
 css:''};
const LAYOUTS={
 blossom:{n:'Blossom',s:{widgets:[w('clock','stack',2,3,8,14,'clear'),w('calendar','month',34,2,7,9),w('music','disc',41.5,2,5,9),w('storage','pill',34,11.6,7,3),w('load','pill',34,15.2,7,3),w('weather','badge',41.5,11.6,5,6.6,'clear')]}},
 island:{n:'Night island',s:{wall:'w24',fx:'rain',src:'wall',radius:18,solid:62,glass:22,barStyle:'pills',barSize:38,ease:'smooth',shape:'circle',lock:'cards',lockShape:'circle',icons:'plain',wsStyle:'dots',
  bars:{top:[[],['island'],[]],bottom:E(),left:[['launch','ws'],[],['quick','stats','power']],right:E()},
  widgets:[w('greet','plain',30,2,8.4,4),w('visual','bars',30,6.5,8.400,4),w('music','wide',30,11,8.4,4.600),w('missions','list',30,16.1,8.4,7.6),w('battery','bar',38.900,2,8,3.500),w('load','rings',38.9,6,8,4),w('load','graph',38.9,10.5,8,6),w('backup','bar',38.9,17,8,6.700)]}},
 terminal:{n:'Terminal',s:{wall:'w2',fx:'none',src:'custom',seed:'#8fb08a',style:'soft',radius:3,gap:6,border:1,solid:93,shadow:false,barStyle:'full',barSize:28,barGap:2,ease:'snappy',open:'fade',slide:'horizontal',shape:'square',icons:'plain',wsStyle:'numbers',titles:false,lock:'term',lockShape:'square',lPic:true,
  font:'"Cascadia Mono",Consolas,monospace',head:'"Cascadia Mono",Consolas,monospace',bars:{top:[['launch','ws','title'],[],['cpu','mem','weather','battery','date','clock']],bottom:E(),left:E(),right:E()},widgets:[]},open:['term','term','music']},
 angular:{n:'Angular',s:{wall:'w5',fx:'none',style:'vivid',radius:5,gap:14,barStyle:'slant',barSize:38,barGap:6,ease:'snappy',open:'rise',shape:'gem',lock:'window',lockShape:'gem',icons:'mono',head:'"Bahnschrift SemiBold Condensed",Bahnschrift',
  font:'Bahnschrift,"Segoe UI"',bars:{top:E(),bottom:[['launch','ws','title'],['dock'],['visual','stats','quick','clock']],left:E(),right:E()},
  widgets:[w('clock','thin',30,2.5,16,7,'clear'),w('visual','mirror',36,9.600,10.500,3.500,'clear'),w('backup','ring',41,14,5.500,8,'accent'),w('load','graph',34.500,14,6,8)]}},
 paper:{n:'Paper',s:{wall:'w1',fx:'none',mode:'light',src:'custom',seed:'#b3402f',style:'mono',radius:0,gap:16,border:2,solid:100,shadow:false,barStyle:'bare',barSize:40,ease:'smooth',shape:'circle',lock:'type',lockShape:'circle',icons:'plain',font:'Georgia,serif',head:'"Sitka Display",Georgia,serif',
  bars:{top:[['launch','ws'],[],['weather','battery','quick','clock']],bottom:[['dock'],[],[]],left:E(),right:E()},
  widgets:[w('clock','words',2,6.5,8,8,'clear'),w('note','plain',2,17,8,6.500,'surface',{text:'Physics report due Monday.\nBuy a second stick.'}),w('missions','list',38,5,8,8)]}},
 mist:{n:'Mist',s:{wall:'w13',fx:'none',radius:30,gap:14,solid:88,glass:10,barStyle:'pills',barSize:44,ease:'spring',shape:'flower',lock:'window',lockShape:'flower',icons:'shape',
  bars:{top:[['launch','ws','title'],['clock'],['weather','music','quick']],bottom:E(),left:[[],['dock'],[]],right:E()},
  widgets:[w('clock','analog',37,3,9,15,'clear'),w('date','big',37,18.500,4.200,6,'accent'),w('photo','plain',41.8,18.5,4.2,6,'clear')]}},
 zen:{n:'Zen',s:{wall:'w17',fx:'snow',mode:'light',radius:28,gap:14,solid:70,glass:18,barStyle:'pills',barSize:40,hide:false,ease:'smooth',shape:'circle',lock:'ring',lockShape:'circle',icons:'shape',
  bars:{top:[[],['island'],[]],bottom:E(),left:E(),right:E()},widgets:[w('clock','thin',2.500,18,18,7,'clear')]}},
};
// Layouts after four other desktops. Only the look is shared: the code is written from scratch.
{const mono='"Cascadia Mono",Consolas,monospace',ui='"Segoe UI Variable Display","Segoe UI",system-ui',
 S1={group:'Serpantinum',after:{name:'ilyamiro',title:'Serpantinum',url:'https://github.com/ilyamiro/serpantinum'}},S2={group:'eDEX-UI',after:{name:'GitSquared',title:'eDEX-UI',url:'https://github.com/GitSquared/edex-ui'}},S3={group:'end-4',after:{name:'end-4',title:'dots-hyprland',url:'https://github.com/end-4/dots-hyprland'}},S4={group:'ViegPhunt',after:{name:'ViegPhunt',title:'Dotfiles',url:'https://github.com/ViegPhunt/Dotfiles'}};
 // One thin line of coloured text, small gaps and hardly any corners.
 const line=c=>({fx:'none',src:'custom',style:'soft',mode:'dark',radius:5,gap:6,border:1,solid:80,glass:14,shadow:true,depth:0,shape:'circle',lockShape:'circle',icons:'plain',font:mono,head:mono,ease:'smooth',slide:'horizontal',tile:'float',lock:'hush',lPic:false,barStyle:'tint',barSize:28,barGap:0,wsStyle:'box',
  bars:{top:[['power','launch','ws'],[],['lang','conn','battery','volume','stamp']],bottom:E(),left:E(),right:E()},...c});
 // The four columns of a control room, shared by both of its colours.
 const room=c=>({fx:'none',src:'custom',style:'soft',mode:'dark',radius:4,gap:12,border:0,solid:88,glass:0,shadow:false,dim:62,blur:8,depth:0,shape:'square',lockShape:'circle',icons:'plain',font:'Bahnschrift,"Segoe UI"',head:'Bahnschrift,"Segoe UI"',ease:'snappy',open:'fade',lock:'control',strip:'slant',barStyle:'hud',barSize:36,barGap:0,wsStyle:'tabs',dockFx:'glow',dockMark:'line',dockGap:12,
  bars:{top:[['facts'],['ws'],['conn','battery','quick']],bottom:E(),left:E(),right:E()},
  widgets:[w('clock','secs',0,0,9,3.6),w('panel','facts',0,4,9,6),w('panel','cores',0,10.4,9,6.6),w('panel','memory',0,17.4,9,4.6),w('shell','tabs',9.6,0,28.8,17),w('globe','dots',39,0,9,10.6),w('panel','network',39,11,9,6),w('visual','mirror',39,17.4,9,4.6),w('board','lines',9.6,17.4,28.8,9.6),w('session','row',0,22.4,9,4.6),w('panel','desk',39,22.4,9,4.6)],...c});
 Object.assign(LAYOUTS,{
 nightroad:{n:'Night road',...S1,s:{wall:'w7',fx:'none',src:'custom',seed:'#c9d36a',style:'soft',radius:12,gap:8,solid:94,shadow:false,font:mono,head:mono,shape:'cookie',icons:'colour',lock:'orbit',barStyle:'cells',barSize:46,barGap:5,wsStyle:'pac',strip:'slant',dockGap:8,
  bars:{top:E(),bottom:[['launch','ws','track','player'],['secs','weather'],['rings','lang','conn','volume','meter']],left:E(),right:E()},
  widgets:[w('clock','hands',35,2.5,10,11,'clear'),w('music','halo',1,15.5,16,10),w('year','weeks',18,19.5,14,6)]}},
 halfbar:{n:'Half bar',...S1,s:{wall:'w23',fx:'none',src:'wall',style:'soft',radius:18,gap:10,solid:97,shadow:false,font:mono,head:'"Segoe UI Black","Segoe UI"',shape:'flower',icons:'colour',lock:'flip',ease:'spring',barStyle:'flare',barSize:52,barText:95,strip:'slant',dockFx:'wave',dockZoom:55,dockSize:84,dockGap:10,
  bars:{top:[[],['tools','ws','track','bigclock','daystack','weather','conn','meter'],[]],bottom:[[],['dock'],[]],left:E(),right:E()},
  widgets:[w('clock','stretch',2,5,11,15,'clear')]}},
 picframe:{n:'Picture frame',...S1,s:{wall:'w20',fx:'none',src:'wall',style:'deep',radius:26,gap:12,solid:100,shadow:false,font:mono,head:mono,shape:'cookie',icons:'mono',lock:'poster',barStyle:'frame',barSize:46,wsStyle:'trace',dockFx:'swell',dockZoom:35,dockGap:8,strip:'slant',
  bars:{top:[['launch','ws','app2'],['stamp'],['spark','volume','meter']],bottom:E(),left:[[],['dock'],['power']],right:E()},
  widgets:[w('clock','hands',36,2,10,11,'clear'),w('stopwatch','plain',1,1,9,6)]}},
 control:{n:'Control room',...S2,s:room({wall:'w2',seed:'#aacfd1'})},
 embers:{n:'Orange grid',...S2,s:room({wall:'redlight',seed:'#d9743c',style:'vivid',fx:'dust'})},
 impulse:{n:'Impulse',...S3,s:{wall:'w23',pick:1,fx:'none',src:'wall',style:'soft',radius:22,gap:10,solid:96,font:ui,head:ui,shape:'cookie',icons:'round',lock:'toolbar',barStyle:'hug',barSize:44,barGap:4,wsStyle:'icons',dockFx:'lift',
  bars:{top:[['launch','app2'],['dials','music','ws','stamp','tools'],['quick','meter']],bottom:E(),left:E(),right:E()},
  widgets:[w('clock','block',37,5,8,11,'clear'),w('toggles','tiles',1,1,11,9.5),w('sliders','thick',1,11,11,4.5),w('calendar','month',1,16,11,10)]}},
 leafrail:{n:'Leaf rail',...S3,s:{wall:'w0',fx:'fireflies',src:'custom',seed:'#b9e07a',style:'soft',radius:20,gap:10,solid:92,font:ui,head:ui,shape:'burst',icons:'round',lock:'toolbar',lockShape:'burst',barStyle:'frame',barSize:50,wsStyle:'linked',dockFx:'swell',dockZoom:30,
  bars:{top:E(),bottom:E(),left:[['launch','dials'],['ws'],['bigclock','meter','quick']],right:E()},
  widgets:[w('clock','cookie',33,2,11,11,'clear'),w('board','caps',9,15.5,28,10.5),w('music','wavy',1,2,12,8),w('map','grid',14,2,16,7)]}},
 waffle:{n:'Waffle',...S3,s:{wall:'w3',fx:'none',src:'wall',style:'soft',mode:'auto',radius:10,gap:10,solid:90,glass:14,font:ui,head:ui,shape:'square',lockShape:'circle',icons:'colour',lock:'toolbar',barStyle:'full',barSize:54,barGap:4,dockFx:'swell',dockZoom:18,dockSize:78,dockGap:10,dockMark:'line',lPos:'bottom',
  bars:{top:E(),bottom:[['weather'],['launch','find','dock'],['lang','quick','wintime']],left:E(),right:E()},
  widgets:[w('weather','card',1,1,12,4.6),w('calendar','month',1,6,12,10),w('missions','chips',13.5,1,9,8),w('session','grid',13.5,9.5,9,6.5)]}},
 // Four after end-4's older styles: Hybrid, NovelKnock, m3ww and Windoes.
 stripes:{n:'Striped deck',...S3,s:{wall:'stairs',fx:'none',src:'custom',seed:'#f0a868',style:'soft',radius:20,gap:10,solid:94,font:ui,head:ui,shape:'gem',lockShape:'gem',icons:'shape',lock:'window',strip:'slant',barStyle:'stripe',barSize:50,barGap:4,wsStyle:'discs',dockFx:'lift',
  bars:{top:[['launch','track'],['tools','ws'],['wintime','rings']],bottom:E(),left:E(),right:E()},
  widgets:[w('map','grid',8,4.5,32,5.5),w('music','deck',0,18.500,48,8.500)]}},
 lantern:{n:'Lantern',...S3,s:{wall:'w21',fx:'fireflies',src:'custom',seed:'#e9c04f',style:'soft',radius:16,gap:10,solid:88,glass:16,font:ui,head:ui,shape:'square',lockShape:'circle',icons:'round',lock:'poster',barStyle:'notch',barSize:50,barGap:4,wsStyle:'discs',dockFx:'swell',
  bars:{top:[['track'],['ws'],['wintime','conn','lines','meter']],bottom:E(),left:E(),right:E()},
  widgets:[w('music','banner',1,1,14,6),w('photo','plain',1,7.500,14,13.500,'clear',{pic:'downpour'}),w('quote','card',1,21.500,14,4.500),w('shell','tabs',23,3,24,13)]}},
 rainroom:{n:'Rain room',...S3,s:{wall:'umbrella',fx:'rain',src:'custom',seed:'#cfb8ff',style:'soft',radius:18,gap:10,solid:96,font:ui,head:ui,shape:'circle',lockShape:'circle',icons:'round',lock:'toolbar',barStyle:'hug',barSize:42,barGap:4,wsStyle:'linked',dockFx:'lift',
  bars:{top:[['launch','app2'],['music','ws','stamp','charge','lang'],['quick']],bottom:E(),left:E(),right:E()},
  widgets:[w('stopwatch','split',1,16.500,15,9.500),w('toggles','tiles',34,1,13,8),w('session','row',34,9.500,13,3),w('calendar','todo',34,13,13,13)]}},
 overlay:{n:'Overlay',...S3,s:{wall:'w11',fx:'none',src:'custom',seed:'#a3c4f5',style:'soft',radius:7,gap:10,border:0,solid:95,font:'Bahnschrift,"Segoe UI"',head:'Bahnschrift,"Segoe UI"',shape:'circle',lockShape:'circle',icons:'colour',lock:'veil',ease:'snappy',open:'fade',lPos:'bottom',barStyle:'full',barSize:50,barGap:4,wsStyle:'bars',dockFx:'swell',dockZoom:18,dockSize:78,dockGap:10,dockMark:'line',
  bars:{top:E(),bottom:[['launch','ws'],['dock'],['volume','conn','wintime']],left:E(),right:E()},
  widgets:[w('session','strip',17,1,14,2.800),w('sliders','panel',1,1,11,5.500),w('apps','start',15.500,6.500,17,16),w('panel','facts',36,1,11,6.500),w('load','perf',36,18,11,8)]}},
 mocha:{n:'Mocha',...S4,s:line({wall:'kita',seed:'#cba6f7',widgets:[w('shell','tabs',1,1,24,14),w('toggles','tiles',37.5,1,9.5,7.6),w('music','card',37.5,9,9.5,3.8),w('sliders','plain',37.5,13.2,9.5,5)]})},
 greysea:{n:'Grey sea',...S4,s:line({wall:'seascape',seed:'#94e2d5',widgets:[w('session','round',13,5,22,4.6,'clear'),w('visual','steps',3,18.6,25.4,5.4),w('pipes','lines',32.6,11,12.4,8),w('clock','tty',32.6,19.4,12.4,4.6)]})},
 })}
// A layout whose picture is not on this PC gets another one. (build.mjs reads this file without the pictures.)
const pre=k=>{const s={...clone(BASE),...clone((LAYOUTS[k]||LAYOUTS.blossom).s)};if(typeof WALLS!=='undefined'&&!WALLS.some(w=>w.id===s.wall))s.wall=WALLS[0].id;return s};
let S=pre('blossom'),hist=[],fut=[],lastK='',lastT=0;
const store={get(k){try{return JSON.parse(localStorage.getItem('usbkit-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('usbkit-'+k,JSON.stringify(v))}catch{}}};
// Everything a setting may be. A new choice or a wider slider in shell.js must be added here too.
const CHOICES={trans:['circle','wipe','slant','curtain','rise','zoom','fade'],fx:['none','petals','snow','rain','fireflies','stars','leaves','bubbles','embers','dust'],
 src:['wall','custom'],style:['soft','vivid','deep','duo','mono'],mode:['dark','light','auto'],icons:['mono','colour','shape','plain','round','ring','fill'],
 barStyle:['pills','join','float','full','slant','notch','under','outline','bare','cells','link','hug','frame','flare','hud','tint','stripe'],wsStyle:['dots','numbers','linked','icons','morph','trace','bars','pac','tabs','box','discs'],dockFx:['wave','swell','lift','glow','none'],dockMark:['dot','line','ring','none'],strip:['row','slant'],tile:['dwindle','main','columns','grid','stack','float'],
 ease:['smooth','spring','bounce','snappy','none'],open:['pop','rise','fade'],slide:['vertical','horizontal'],lPos:['top','center','bottom'],panel:['left','right']};
const RANGES={radius:[0,44],gap:[0,40],border:[0,6],solid:[20,100],glass:[0,40],scale:[70,150],blur:[0,40],dim:[0,80],depth:[0,4],rotate:[0,60],pick:[0,5],barSize:[24,96],barGap:[0,24],barLen:[40,100],barText:[70,160],dockZoom:[0,100],dockSize:[50,100],dockGap:[0,32],fade:[40,100],speed:[30,250],idle:[0,30]};
const GRID=[48,27],MAX={widgets:40,blocks:20,text:20000,font:200,name:60};
const has=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k),within=(n,a,b)=>Math.min(b,Math.max(a,n));
// Only takes over what it knows, so a broken or strange file can do no harm.
function clean(o){
  const n=clone(BASE);if(!o||typeof o!=='object')return n;
  for(const k in BASE){const v=has(o,k)?o[k]:undefined;if(v&&typeof v==='object'?typeof BASE[k]==='object'&&Array.isArray(v)===Array.isArray(BASE[k]):v!==null&&typeof v===typeof BASE[k])n[k]=v}
  for(const k in CHOICES)if(!CHOICES[k].includes(n[k]))n[k]=BASE[k];
  for(const k in RANGES)n[k]=Number.isFinite(n[k])?within(n[k],...RANGES[k]):BASE[k];n.pick=Math.round(n.pick);
  const bars=n.bars,ids=new Set();n.bars={};
  for(const e of['top','bottom','left','right'])n.bars[e]=[0,1,2].map(i=>{const z=has(bars,e)?bars[e]?.[i]:0;return Array.isArray(z)?z.filter(b=>has(BL,b)).slice(0,MAX.blocks):[]});
  n.widgets=n.widgets.filter(x=>x&&has(WG,x.t)&&[x.x,x.y,x.w,x.h].every(Number.isFinite)).slice(0,MAX.widgets).map(x=>{
    let id=String(x.id).replace(/\W/g,'').slice(0,40);if(!id||id in{}||ids.has(id))id='w'+Math.random().toString(36).slice(2);ids.add(id);
    const ww=within(x.w,3,GRID[0]),h=within(x.h,2,GRID[1]),r={id,t:x.t,v:WG[x.t].vs.includes(x.v)?x.v:WG[x.t].vs[0],x:within(x.x,0,GRID[0]-ww),y:within(x.y,0,GRID[1]-h),w:ww,h,tone:TONES.includes(x.tone)?x.tone:'surface'};
    if(typeof x.text==='string')r.text=x.text.slice(0,MAX.text);if(typeof x.pic==='string'&&/^\w{1,40}$/.test(x.pic))r.pic=x.pic;return r});
  n.pins=[...new Set(n.pins)].filter(p=>has(APPS,p));n.panelW=[...new Set(n.panelW)].filter(p=>has(WG,p));n.eq=BASE.eq.map((_,i)=>Number.isFinite(n.eq[i])?within(n.eq[i],-12,12):0);
  // A shortcut is one key, with Ctrl, Alt or Shift before it.
  const keys=n.keys;n.keys={};for(const k in BASE.keys)n.keys[k]=has(keys,k)&&typeof keys[k]==='string'&&/^(ctrl\+)?(alt\+)?(shift\+)?( |[^\s+]|[A-Z][A-Za-z0-9]{1,19})$/u.test(keys[k])?keys[k]:BASE.keys[k];
  for(const k of['font','head'])if(!n[k].trim()||n[k].length>MAX.font||/[;{}()<>\\\n]/.test(n[k]))n[k]=BASE[k];n.name=n.name.slice(0,MAX.name);
  if(!/^#[0-9a-f]{6}$/i.test(n.seed))n.seed=BASE.seed;if(!has(SHAPES,n.shape))n.shape='cookie';if(!has(SHAPES,n.lockShape))n.lockShape='cookie';if(!has(LK,n.lock))n.lock='veil';if(!WALL(n.wall))n.wall='w16';return clone(n)}
const TONES=['surface','tonal','accent','second','clear'];
function set(p,{log=true}={}){
  const k=Object.keys(p).join(),t=performance.now();
  if(log){if(k!==lastK||t-lastT>700){hist.push(JSON.stringify(S));if(hist.length>80)hist.shift()}fut=[];lastK=k;lastT=t}
  S={...S,...clone(p)};apply();store.set('now',S)}
function back(a,b){if(!a.length)return toast('Nothing more to go back to.');b.push(JSON.stringify(S));S=JSON.parse(a.pop());lastK='';apply();store.set('now',S)}
// A random desktop. Parts are mixed, but the blocks on the bars and the places of the widgets come from real layouts, so it still works.
const BARS=['barStyle','barSize','barGap','barLen','barText','bars','wsStyle','dockFx','dockZoom','dockSize','dockGap','dockMark'];
function surpriseBar(){const a=pre(rand(Object.keys(LAYOUTS))),p={};for(const k of BARS)p[k]=a[k];
  Object.assign(p,{barStyle:rand(CHOICES.barStyle),barSize:rand([40,44,48,54,60]),barGap:rand([4,6,8,10]),wsStyle:rand(CHOICES.wsStyle),dockFx:rand(['wave','wave','swell','lift','glow']),dockZoom:rand([25,40,55]),dockGap:rand([6,8,12]),dockMark:rand(CHOICES.dockMark)});
  // Tabs carry names, so they need a wide bar.
  if(p.wsStyle==='tabs'&&!p.bars.top[1].includes('ws'))p.wsStyle='linked';return p}
function surprise(){const L=Object.keys(LAYOUTS),x=pre(rand(L)),y=pre(rand(L)),p={wall:rand(WALLS).id,trans:rand(['circle','wipe','slant','curtain','rise','zoom']),src:'wall',pick:rand([0,0,1,2]),style:rand(['soft','soft','vivid','duo','deep']),mode:rand(['dark','dark','dark','light']),radius:rand([0,6,14,22,30,38]),gap:rand([6,10,14,20]),solid:rand([60,80,94,100]),shape:rand(Object.keys(SHAPES)),icons:rand(CHOICES.icons),...surpriseBar(),fx:rand(['none','none','petals','snow','rain','fireflies','stars']),font:x.font,head:x.head,lock:rand(Object.keys(LK)),lockShape:rand(Object.keys(SHAPES)),ease:rand(['smooth','spring','snappy','bounce']),strip:rand(CHOICES.strip),blur:0,dim:0};
  p.glass=p.solid<90?16:0;p.border=rand([0,0,0,1,2]);const W=y.widgets.length?y.widgets:x.widgets;p.widgets=W.map(o=>['clock','date','visual'].includes(o.t)?{...o,v:rand(WG[o.t].vs)}:o);return p}
const undo=()=>back(hist,fut),redo=()=>back(fut,hist);

// ---------- Colours, taken from the picture
function lab(r,g,b){const f=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4;r=f(r);g=f(g);b=f(b);const l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]}
const cache={};
function swatches(img,id){
  if(cache[id])return cache[id];const c=document.createElement('canvas');c.width=64;c.height=36;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,64,36);const d=g.getImageData(0,0,64,36).data,N=36,b=Array.from({length:N},()=>[0,0]);let L=0,sum=0;const m=new Float32Array(2304);
  for(let i=0;i<d.length;i+=4){const[l,a,bb]=lab(d[i],d[i+1],d[i+2]),C=Math.hypot(a,bb),h=(Math.atan2(bb,a)*180/Math.PI+360)%360;L+=l;m[i/4]=l;if(C>.018){const q=b[h/360*N|0],v=C**1.4*(l>.12&&l<.97?1:.3);q[0]+=v;q[1]+=v*C;sum+=v}}
  const sm=b.map((q,i)=>q[0]+.6*(b[(i+1)%N][0]+b[(i+N-1)%N][0])),out=[];
  for(const i of sm.map((_,i)=>i).sort((x,y)=>sm[y]-sm[x]))if(sm[i]>sum*.012&&b[i][0]&&out.every(o=>{const f=Math.abs(o.h-(i+.5)*10);return Math.min(f,360-f)>=32})){out.push({h:(i+.5)*10,c:b[i][1]/b[i][0]});if(out.length>5)break}
  if(!out.length)out.push({h:250,c:.004});const L0=L/(64*36);
  while(out.length<4)out.push({h:(out[0].h+[40,180,300][out.length-1])%360,c:Math.max(.05,out[0].c)});
  return cache[id]={sw:out,L:L0,m}}
// How bright the picture is behind a part of the screen, so text on it can be read.
const lumAt=r=>{const m=cache[S.wall]?.m;if(!m)return .4;let t=0,n=0;const f=(v,a,b)=>Math.max(0,Math.min(b-1,v/a*b|0));for(let y=f(r.y,innerHeight,36);y<=f(r.y+r.h,innerHeight,36);y++)for(let x=f(r.x,innerWidth,64);x<=f(r.x+r.w,innerWidth,64);x++){t+=m[y*64+x];n++}return t/n*(1-S.dim/100)};
const ok=(l,c,h)=>`oklch(${l} ${c.toFixed(4)} ${h.toFixed(1)})`;
let dark=true,pal=null;
function palette(s=S,q=cache[s.wall]||{sw:[{h:340,c:.1},{h:20,c:.08},{h:200,c:.08},{h:80,c:.08}],L:.5}){
  let a=q.sw[Math.min(s.pick,q.sw.length-1)],b=q.sw[(s.pick+1)%q.sw.length];
  if(s.src==='custom'){const n=parseInt(s.seed.slice(1),16),[,x,y]=lab(n>>16,n>>8&255,n&255);a={h:(Math.atan2(y,x)*180/Math.PI+360)%360,c:Math.hypot(x,y)};b={h:(a.h+50)%360,c:a.c}}
  const st=s.style,C={soft:c=>Math.min(.105,Math.max(.045,c)),vivid:c=>Math.min(.19,Math.max(.14,c*1.7)),mono:()=>.012,duo:c=>Math.min(.15,Math.max(.1,c*1.3)),deep:c=>Math.min(.13,Math.max(.08,c))}[st]||(c=>c);
  const c=a.c<.01&&st!=='vivid'?.006:C(a.c),c2=st==='mono'?.01:C(b.c),h=a.h,h2=st==='duo'?(h+180)%360:b.h,n=st==='mono'?.003:st==='deep'?.045:Math.min(.018,c*.2);
  const dk=s.mode==='auto'?q.L<.74:s.mode==='dark';
  return dk?{dk,p:ok(st==='vivid'?.78:.83,c,h),op:ok(.24,Math.min(c,.06),h),pc:ok(.4,c*.7,h),t:ok(.8,c2,h2),ot:ok(.24,.04,h2),s1:ok(st==='deep'?.2:.175,n,h),s2:ok(.235,n*1.15,h),s3:ok(.31,n*1.3,h),tx:ok(.945,.008,h),dm:ok(.77,.018,h)}
  :{dk,p:ok(st==='mono'&&s.src==='custom'?.25:.5,st==='mono'?.02:c*1.15,h),op:ok(.985,.01,h),pc:ok(.88,c*.5,h),t:ok(.52,c2,h2),ot:ok(.98,.01,h2),s1:ok(.975,n*.7,h),s2:ok(.935,n,h),s3:ok(.875,n*1.4,h),tx:ok(.22,.015,h),dm:ok(.46,.022,h)}}
function colours(){pal=palette();dark=pal.dk;for(const k in pal)if(k!=='dk')R.style.setProperty('--'+k,pal[k]);R.style.colorScheme=dark?'dark':'light';R.style.setProperty('--pl',dark?pal.p:pal.pc);R.style.setProperty('--pd',dark?pal.pc:pal.p);lit()}

// ---------- Wallpaper
const WALL=id=>WALLS.find(x=>x.id===id);
const thumbs={};const load=src=>new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src=src});
let shown='',pt=[.5,.5];
async function wallpaper(){
  const W=WALL(S.wall);if(!W||shown===W.id)return;shown=W.id;const v=S.wall;
  if(!cache[v])try{swatches(thumbs[v]||(thumbs[v]=await load(W.th)),v)}catch{}
  const im=await load(W.src).catch(()=>null);if(im)await im.decode().catch(()=>{});if(S.wall!==v)return;if(!im){shown='';return toast('That picture could not be opened.')}
  im.style.objectPosition=W.pos||'50% 50%';im.alt='';const d=el('<div></div>');d.append(im);const old=[...$('wall').children],h=$('wall');h.append(d);colours();
  const X=pt[0]*innerWidth,Y=pt[1]*innerHeight,far=Math.hypot(Math.max(X,innerWidth-X),Math.max(Y,innerHeight-Y));
  const K={circle:[{clipPath:`circle(0px at ${X}px ${Y}px)`},{clipPath:`circle(${far}px at ${X}px ${Y}px)`}],wipe:[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],slant:[{clipPath:'polygon(0 0,0 0,-40% 100%,-40% 100%)'},{clipPath:'polygon(0 0,140% 0,100% 100%,-40% 100%)'}],curtain:[{clipPath:'inset(0 50% 0 50%)'},{clipPath:'inset(0 0 0 0)'}],rise:[{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],zoom:[{opacity:0,transform:'scale(1.25)'},{opacity:1,transform:'none'}],fade:[{opacity:0},{opacity:1}]}[S.trans];
  const t=S.ease==='none'||still||!old.length||!K?1:1150*100/Math.max(25,S.speed);
  const done=()=>{for(const o of old)o.remove();if(shown===v)B.classList.remove('calm')};if(S.glass)B.classList.add('calm');if(t<2)done();else{const a=d.animate(K,{duration:t,easing:'cubic-bezier(.6,0,.15,1)'});a.onfinish=done}
  layer();emit('wall')}
let mx=0,my=0,tx=0,ty=0,run=false;
function layer(){const k=S.depth*7;for(const i of document.querySelectorAll('#wall img'))i.style.transform=`translate3d(${-mx*k}px,${-my*k*.6}px,0) scale(${1+S.depth*.012})`}
function glide(){mx+=(tx-mx)*.07;my+=(ty-my)*.07;layer();if(Math.abs(tx-mx)+Math.abs(ty-my)>.003)requestAnimationFrame(glide);else run=false}
addEventListener('pointermove',e=>{if(!S.depth||still)return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!run){run=true;requestAnimationFrame(glide)}});
let fxNow='';
function effects(){if(fxNow===S.fx)return;fxNow=S.fx;const f=$('fx'),n={petals:26,snow:55,rain:60,fireflies:26,stars:70,leaves:22,bubbles:20,embers:40,dust:60}[S.fx]||0;f.className=S.fx;const r=(a,b)=>(a+Math.random()*(b-a)).toFixed(2);
  f.innerHTML=Array.from({length:n},()=>{const d=r(9,20);return`<i style="left:${r(0,104)}%;--y:${r(0,60)}%;--d:${d}s;--w:-${r(0,d)}s;--k:${r(.45,1.25)}"></i>`}).join('')}

// ---------- Apply
const EASE={smooth:'cubic-bezier(.05,.8,.1,1)',spring:'linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1)',snappy:'cubic-bezier(.2,0,0,1)',bounce:'cubic-bezier(.3,1.7,.4,1)',none:'linear'};
// Listeners belong to the element that was being built, and go away with it.
const subs={};let OWN=null;const on=(k,f)=>{const s={f,o:OWN};(subs[k]||=[]).push(s);queueMicrotask(()=>s.was=1)},owned=(e,f)=>{const p=OWN;OWN=e;try{return f()}finally{OWN=p}};
const emit=(k,...a)=>{const L=subs[k];if(!L)return;for(const s of[...L]){if(s.o){if(s.o.isConnected)s.was=1;else if(s.was){L.splice(L.indexOf(s),1);continue}}s.f(...a)}};
let sig={};const changed=(k,v)=>{v=JSON.stringify(v);if(sig[k]===v)return false;sig[k]=v;return true};
const PAD={T:0,B:0,L:0,R:0};
// Moving things: the new place and size are set once, and the graphics card slides the finished picture there.
// Letting the size itself change little by little would lay out everything inside again on every frame.
function slide(e,to,off,at='none'){
  const o=e.was,busy=e.mv?.playState==='running';e.was=to;
  if(!o||o.x===to.x&&o.y===to.y&&o.w===to.w&&o.h===to.h)return;
  let f=o;if(busy){const b=e.getBoundingClientRect(),p=e.parentNode.getBoundingClientRect(),k=p.width/(e.parentNode.offsetWidth||1)||1;f={x:(b.x-p.x)/k,y:(b.y-p.y)/k,w:b.width/k,h:b.height/k}}
  e.mv?.cancel();const m=parseFloat(R.style.getPropertyValue('--m'))||0;if(off||still||m<2||!to.w||!to.h)return;
  const s=` scale(${f.w/to.w},${f.h/to.h})`;
  e.mv=e.animate([{transform:at==='none'?`translate(${f.x-to.x}px,${f.y-to.y}px)`+s:`translate3d(${f.x}px,${f.y}px,0)`+s},{transform:at}],{duration:m,easing:EASE[S.ease]||EASE.smooth})}
function apply(){
  const m=S.ease==='none'?0:(S.ease==='snappy'?180:S.ease==='spring'?540:320)*100/Math.max(25,S.speed),v={r:S.radius+'px',gap:S.gap+'px',bd:S.border+'px',solid:S.solid+'%',glass:S.glass+'px',scale:S.scale/100,font:S.font,head:S.head,m:m+'ms',mw:m*1.3+'ms',e:EASE[S.ease]||EASE.smooth,bar:S.barSize+'px','bg-gap':S.barGap+'px',blen:S.barLen+'%',bt:S.barText/100,ds:S.dockSize/100,dg:S.dockGap+'px',bm:Math.min(S.gap,10)+'px',shape:shape(S.shape),lshape:shape(S.lockShape),dim:S.dim/100,fade:S.fade/100,wf:S.blur?`blur(${S.blur}px)`:'none',in:{pop:'pop',rise:'rise',fade:'fadein'}[S.open]||'pop'};
  for(const k in v)if(changed('v'+k,v[k]))R.style.setProperty('--'+k,v[k]);
  B.className=B.className.replace(/\b(b-|icons-)\S+/g,'').trim();B.classList.add('b-'+S.barStyle,'icons-'+S.icons);
  for(const[c,x]of[['sh',S.shadow],['glass',S.glass>0],['hidebar',S.hide],['notitle',!S.titles]])B.classList.toggle(c,!!x);
  $('launch').className=(S.lPic?'pic ':'')+'l-'+S.lPos;$('side').className=S.panel;$('strip').classList.toggle('slant',S.strip==='slant');
  if(changed('col',[S.wall,S.src,S.seed,S.pick,S.style,S.mode]))colours();
  wallpaper();effects();layer();
  if(changed('bars',[S.bars,S.pins,S.wsStyle,S.barStyle,S.dockFx,S.dockZoom,S.dockMark]))drawBars();
  if(changed('wid',S.widgets))drawWidgets();
  if(changed('side',S.panelW))drawSide();
  if(changed('css',S.css))$('own').textContent=S.css;
  if(changed('eq',S.eq))setEq();
  tile();emit('set')}
let nt;function toast(t){const d=el('<div class="box"></div>');d.textContent=t;
  const i=document.querySelector('.isl .mv');if(i&&!B.classList.contains('locked')){i.textContent=t;const p=i.closest('.isl');p.classList.add('say');clearTimeout(nt);nt=setTimeout(()=>p.classList.remove('say'),3000);return}
  $('toast').append(d);setTimeout(()=>{d.animate({opacity:0},260).onfinish=()=>d.remove()},2800)}
