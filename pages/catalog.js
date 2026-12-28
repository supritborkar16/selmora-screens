// Every part on the shelves. A part is either a widget, or a few settings laid over the desktop you have.
'use strict';
const CAT=(()=>{
const b=(top,bottom,left,right)=>({top:top||E(),bottom:bottom||E(),left:left||E(),right:right||E()});
const bar=(n,barStyle,barSize,barGap,bars,o={})=>({n,patch:{barStyle,barSize,barGap,bars,barLen:100,barText:100,wsStyle:'dots',hide:false,...o}});
const neu=(...a)=>({...bar(...a),fresh:true}),dock=(n,dockFx,dockZoom,dockSize,dockGap,dockMark,o)=>({n,dock:1,patch:{dockFx,dockZoom,dockSize,dockGap,dockMark,...o}});
const F={ui:'"Segoe UI Variable Text","Segoe UI",system-ui',black:'"Segoe UI Black","Segoe UI"',bahn:'Bahnschrift,"Segoe UI"',cond:'"Bahnschrift SemiBold Condensed",Bahnschrift',mono:'"Cascadia Mono",Consolas,monospace',georgia:'Georgia,serif',sitka:'"Sitka Text",Georgia,serif',display:'"Sitka Display",Georgia,serif',print:'"Segoe Print",cursive',ink:'"Ink Free",cursive',impact:'Impact,sans-serif',gab:'Gabriola,serif'};
const W={clock:{stack:'Stacked clock',thin:'Thin clock',analog:'Dial',words:'Time in words',ring:'Day ring',line:'One line clock',flip:'Flip clock',tower:'Tower clock',orbit:'Orbit clock',binary:'Binary clock',block:'Block clock',cookie:'Cookie clock',glance:'Day at a glance',script:'Handwritten day',bold:'Bold month',day:'Hours of today',hands:'Two hands',lumen:'Lit numbers',stretch:'Tall digits',tty:'Block digits',secs:'Clock with seconds'},date:{big:'Big date',row:'Date in a row',tear:'Tear-off date'},calendar:{month:'Month',week:'This week',todo:'Month and to do'},music:{disc:'Cover player',wide:'Wide player',cover:'Full cover',vinyl:'Record player',card:'Song card',wavy:'Wavy song card',halo:'Halo player',deck:'Song on sound bars',banner:'Song banner'},visual:{bars:'Sound bars',mirror:'Mirrored sound',wave:'Sound wave',dots:'Sound dots',round:'Round sound',horizon:'Sound horizon',steps:'Stepped sound',aurora:'Aurora'},load:{graph:'Load graph',rings:'Load rings',pill:'Processor',bars:'Load bars',tile:'Processor tile',memory:'Memory tile',perf:'Performance'},battery:{pill:'Battery',ring:'Battery ring',bar:'Battery bar',tile:'Battery tile'},storage:{pill:'Stick space',bar:'Space bar'},weather:{badge:'Weather badge',row:'Weather row',card:'Weather card',photo:'Weather with picture'},backup:{bar:'Backup progress',ring:'Backup ring'},missions:{list:'Missions',chips:'Task chips'},note:{plain:'Note'},ask:{plain:'Ask Claude'},greet:{plain:'Greeting'},photo:{plain:'Picture'},toggles:{plain:'Switches',tiles:'Switch tiles'},sliders:{plain:'Sliders',thick:'Thick sliders',panel:'Titled sliders'},globe:{dots:'World view',plain:'Dotted globe'},panel:{facts:'System facts',cores:'Load lines',memory:'Memory dots',network:'Network facts',desk:'Desktop facts'},board:{lines:'Open keyboard',caps:'Keyboard'},shell:{tabs:'Terminal with tabs'},map:{grid:'Desktop map'},session:{row:'Button row',grid:'Big buttons',round:'Round buttons',strip:'Tool strip'},quote:{card:'Old saying',big:'Big saying'},pipes:{lines:'Pipes'},apps:{grid:'App grid',start:'Start menu'},timer:{ring:'Focus timer'},world:{list:'World clock',grid:'Four cities',city:'City clock',dials:'City dials'},user:{card:'User card',arch:'User arch',hello:'Hello card',uptime:'Time since start'},text:{plain:'Your text',script:'Your handwriting'},convert:{drop:'Picture converter'},year:{dots:'Year in dots',bar:'Year so far',weeks:'Year in weeks'},countdown:{weekend:'Until the weekend',newyear:'Until New Year'},moon:{disc:'Moon tonight',row:'Moon row'},breathe:{calm:'Breathe'},stopwatch:{plain:'Stopwatch',split:'Long stopwatch'},calc:{pad:'Calculator'},dice:{pair:'Dice',coin:'Coin'},water:{glasses:'Water today'},life:{cells:'Game of life'},keys:{list:'Shortcut card'},swatch:{strip:'Colour strip'}};
const G={Time:['clock','date','calendar','world','year','countdown','moon'],Sound:['music','visual','sliders'],System:['load','battery','storage','backup','toggles','apps','keys','user','convert','panel','board','shell','map','session'],'Every day':['weather','missions','note','quote','ask','greet','timer','stopwatch','calc','water','breathe'],Fun:['globe','pipes','photo','text','dice','life','swatch']};
// The size a style looks best at, where that differs from its widget.
const SIZE={'music.deck':[18,6],'music.banner':[13,5.5],'calendar.todo':[13,9],'stopwatch.split':[13,7],'load.perf':[11,8],'sliders.panel':[10,6],'apps.start':[14,11],'session.strip':[13,3.5],'quote.big':[14,4],'clock.hands':[9,9],'clock.lumen':[9,9],'clock.stretch':[9,12],'clock.secs':[10,4],'clock.tty':[11,4.5],'visual.steps':[16,5],'pipes.lines':[12,8],'session.round':[16,4],'music.halo':[14,9],'year.weeks':[14,6],'panel.facts':[11,7],'toggles.tiles':[12,9],'sliders.thick':[10,5],'globe.dots':[9,10],'globe.plain':[9,9],'panel.memory':[9,5],'panel.desk':[9,4],'board.lines':[27,9],'board.caps':[26,9.5],'shell.tabs':[22,13],'map.grid':[16,5],'session.row':[13,3.5],'session.grid':[9,6.5],'clock.thin':[15,6],'clock.line':[10,4],'clock.flip':[12,5],'clock.tower':[6,10],'clock.binary':[9,6],'clock.day':[10,5],'clock.words':[9,7],'date.row':[9,3],'date.tear':[5,6],'calendar.week':[9,4],'music.disc':[5,9],'music.wide':[9,4],'music.cover':[7,8],'music.vinyl':[10,5],'visual.round':[7,8],'visual.dots':[10,5],'load.pill':[7,3],'battery.ring':[5,6],'storage.pill':[8,3],'weather.row':[8,3],'backup.ring':[5,7],'year.bar':[8,3],'moon.row':[8,3],'dice.coin':[5,5],'clock.block':[6,8],'clock.cookie':[9,9],'clock.glance':[10,8],'clock.script':[12,7],'clock.bold':[8,8],'music.wavy':[11,8],'visual.horizon':[16,6],'visual.aurora':[14,5],'missions.chips':[8,7.5],'user.hello':[9,4],'user.uptime':[9,8],'load.tile':[4,4.5],'load.memory':[4,4.5],'battery.tile':[4,4.5],'weather.card':[11,4],'weather.photo':[11,4],'music.card':[11,4],'world.city':[8,8.5],'world.dials':[11,4.2],'user.arch':[7.5,10.4]};
const CLEAR=['quote.big','session.round','clock.hands','clock.lumen','clock.stretch','globe.plain','clock.block','clock.cookie','clock.glance','clock.script','visual.horizon','text.plain','text.script','clock.stack','clock.thin','clock.analog','clock.words','clock.tower','clock.line','weather.badge','photo.plain','visual.mirror','visual.wave'];
const NEW=['deck','banner','todo','split','perf','start','strip','panel','tty','steps','hands','lumen','stretch','secs','halo','weeks','tiles','thick','cookie','glance','bold','wavy','horizon','aurora','chips','tile','memory','block','city','dials','flip','tower','orbit','binary','day','tear','vinyl','dots','round'],NEWT=['globe','quote','pipes','panel','board','shell','map','session','text','user','convert','world','year','countdown','moon','breathe','stopwatch','calc','dice','water','life','keys','swatch'];
const widgets=Object.entries(G).flatMap(([g,ts])=>ts.flatMap(t=>WG[t].vs.map(v=>{const[ww,h]=SIZE[t+'.'+v]||[WG[t].w,WG[t].h];return{n:W[t]?.[v]||WG[t].n,t,v,g,w:ww,h,tone:CLEAR.includes(t+'.'+v)?'clear':'surface',fresh:NEWT.includes(t)||['clock.script','music.card','weather.card','weather.photo'].includes(t+'.'+v)||NEW.includes(v)&&t!=='year'}})));
const col=(n,seed,style='soft',mode='dark')=>({n,g:mode==='dark'?'Dark':'Light',patch:{src:'custom',seed,style,mode}});
return{
 setups:{n:'Setups',one:'setup',about:'Whole desktops. Use one as it is, or start from it and swap the parts.',list:SETUPS.map(x=>({n:x.name,g:x.group||'Selmora',setup:x,patch:x.s}))},
 bars:{n:'Bars',one:'bar',about:'Taskbars for any edge of the screen. Pick one, or make your own from blocks.',list:[
  neu('Night drive','cells',46,5,b(0,[['launch','ws','track','player'],['secs','weather'],['rings','lang','conn','volume','meter']]),{wsStyle:'pac'}),
  neu('Melted dock','flare',58,0,b(0,[[],['dock'],[]])),
  neu('Half bar and dock','flare',50,0,b([[],['tools','ws','track','bigclock','daystack','weather','conn','meter'],[]],[[],['dock'],[]]),{barText:95}),
  neu('Coloured line','tint',28,0,b([['power','launch','ws'],[],['lang','conn','battery','volume','stamp']]),{wsStyle:'box'}),
  neu('Striped bar','stripe',50,4,b([['launch','track'],['tools','ws'],['wintime','rings']]),{wsStyle:'discs'}),
  neu('Three tabs','notch',50,4,b([['track'],['ws'],['wintime','conn','lines','meter']]),{wsStyle:'discs'}),
  neu('Rain bar','hug',42,4,b([['launch','app2'],['music','ws','stamp','charge','lang'],['quick']]),{wsStyle:'linked'}),
  neu('Hugging bar','hug',44,4,b([['launch','app2'],['dials','music','ws','stamp','tools'],['quick','meter']]),{wsStyle:'icons'}),
  neu('Control room','hud',38,0,b([['facts'],['ws'],['conn','battery','quick']]),{wsStyle:'tabs'}),
  neu('Search and dock','full',54,4,b(0,[['weather'],['launch','find','dock'],['lang','quick','wintime']])),
  neu('Linked groups','link',44,8,b(0,[['launch','ws','prism'],['dock'],['volume','conn','meter','stamp']]),{wsStyle:'linked'}),
  neu('Picture frame','frame',46,4,b([['launch','ws','app2'],['stamp'],['spark','volume','meter']]),{wsStyle:'trace'}),
  neu('Short tiles','cells',52,6,b(0,[['launch','ws'],['dock'],['volume','bigclock']]),{barLen:72,wsStyle:'morph'}),
  neu('Big dock','float',76,0,b(0,[[],['dock'],[]]),{barLen:48}),
  neu('Colour picker','link',44,8,b([['hues'],['bigclock','daystack'],['tools']])),
  neu('Studio','cells',44,5,b([['track','player','volume'],['visual','secs','visual'],['spark','matrix','rings']])),
  neu('Thin status','hud',30,0,b(0,[['ws','app2'],[],['up','matrix','spark','secs']]),{wsStyle:'bars',barText:90}),
  neu('Hugging taskbar','hug',50,4,b(0,[['launch','ws'],['dock'],['rings','quick','wintime']]),{wsStyle:'bars'}),
  neu('Melted corners','flare',44,0,b([['launch','ws','app2'],['bigclock','daystack'],['volume','conn','meter']]),{wsStyle:'trace'}),
  neu('Leaf rail','frame',50,4,b(0,0,[['launch','dials'],['ws'],['bigclock','meter','quick']]),{wsStyle:'linked'}),
  neu('Side tiles','cells',52,5,b(0,0,[['launch','ws'],['dock'],['volume','meter','bigclock']]),{wsStyle:'pac'}),
  neu('Hugging rail','hug',50,4,b(0,0,0,[['launch','ws'],['dock'],['rings','bigclock']]),{wsStyle:'icons'}),
  neu('Melted side dock','flare',56,0,b(0,0,[[],['dock'],[]])),
  bar('Pills','pills',42,8,b(0,[['launch','ws','title'],['dock'],['music','stats','quick','clock']])),
  bar('Notch','notch',38,0,b([['launch','ws'],['island'],['battery','quick','clock']])),
  bar('Taskbar','full',46,0,b(0,[['launch','dock','title'],[],['weather','quick','battery','date','clock']])),
  bar('Island','pills',38,8,b([[],['island'],[]])),
  bar('Status line','full',28,2,b([['launch','ws','title'],[],['cpu','mem','weather','battery','date','clock']]),{wsStyle:'numbers'}),
  bar('Slanted','slant',38,6,b(0,[['launch','ws','title'],['dock'],['visual','stats','quick','clock']])),
  bar('Hollow','outline',38,10,b([['launch','ws'],['date','clock'],['stats','battery','quick']])),
  bar('Underlined','under',36,6,b([['launch','ws','title'],['clock'],['cpu','mem','battery','quick']]),{wsStyle:'numbers'}),
  bar('Three groups','join',42,0,b([['launch','ws','title'],['date','clock'],['weather','battery','quick']])),
  bar('One long panel','float',48,0,b(0,[['launch','ws'],['dock'],['music','quick','clock']])),
  bar('Dock shelf','notch',54,0,b(0,[[],['dock'],[]])),
  bar('No background','bare',40,8,b([['launch','ws'],[],['weather','battery','quick','clock']])),
  bar('Music deck','float',50,0,b(0,[['music'],['visual','player','visual'],['clock']])),
  bar('Good day','join',38,0,b([['greet'],['clock'],['moon','week','date']])),
  bar('Time traveller','pills',38,8,b([['day'],['clock','tokyo'],['week','moon']])),
  bar('Watcher','outline',32,6,b([['cpu','mem','battery'],['title'],['stats','clock']])),
  bar('Just the clock','bare',34,0,b([[],['clock'],[]])),
  bar('Line and dock','pills',40,8,b([['launch','ws','title'],['clock'],['battery','quick']],[[],['dock'],[]])),
  bar('Quiet line','bare',38,8,b([['battery','quick'],['weather','ws','date','clock'],['music']],[[],['dock'],[]])),
  bar('Dock on top','join',36,8,b([['user','ws'],['dock'],['battery','quick','power']])),
  bar('Status groups','join',36,8,b(0,[['launch','ws','visual'],['date','clock','user'],['weather','battery','quick']])),
  bar('Side dock','pills',46,8,b(0,0,[['launch'],['dock'],['quick']])),
  bar('Side rail','full',44,0,b(0,0,[['launch','ws'],[],['stats','quick','clock']])),
  bar('Side notch','notch',44,0,b(0,0,0,[[],['dock'],[]])),
  bar('Corner tools','outline',42,8,b(0,0,[['launch','ws'],[],['clock']])),
 ].map(x=>({...x,side:!!(x.patch.bars.left.flat().length||x.patch.bars.right.flat().length),g:x.patch.bars.left.flat().length||x.patch.bars.right.flat().length?'Side':x.patch.bars.top.flat().length?'Top':'Bottom'}))},
 docks:{n:'Dock icons',one:'dock',about:'Point at the icons to feel each one. It changes the app dock on your bar.',list:[
  dock('Wave','wave',45,80,8,'dot'),dock('Big wave','wave',90,76,8,'dot'),dock('One grows','swell',45,80,10,'dot'),dock('Lift','lift',45,80,10,'line'),dock('Light up','glow',45,80,8,'line'),dock('Calm','none',0,80,8,'dot'),
  dock('Roomy circles','wave',50,82,18,'none',{icons:'round'}),dock('Outlined','swell',35,80,14,'ring',{icons:'ring'}),dock('Filled','lift',45,78,12,'dot',{icons:'fill'}),dock('Colourful wave','wave',60,82,10,'line',{icons:'colour'}),dock('Cut shapes','swell',30,88,8,'none',{icons:'shape'}),dock('Only the icon','wave',70,72,14,'line',{icons:'plain'})].map(p=>({...p,fresh:true}))},
 spaces:{n:'Desktop switchers',one:'switcher',about:'The part of the bar that shows your five desktops. Click one to try it.',list:[['dots','Dots'],['numbers','Numbers'],['linked','Linked numbers'],['icons','App icons'],['morph','Shapes'],['trace','Line'],['bars','Bars'],['pac','Maze'],['tabs','Tabs'],['box','Boxed number'],['discs','Number discs']].map(([k,n],i)=>({n,space:k,fresh:i>1,patch:{wsStyle:k}}))},
 widgets:{n:'Widgets',one:'widget',about:'They all work. Click them, then add the ones you want.',list:widgets},
 colours:{n:'Colours',one:'colour',about:'One colour makes the whole set. This page wears it too.',list:[
  ...[0,1,2,3].map(pick=>({n:'Picture '+(pick+1),g:'Wallpaper',patch:{src:'wall',pick,style:'soft',mode:'dark'}})),
  col('Rose','#e8a0c0'),col('Coral','#f08a6c','vivid'),col('Clay','#b9694a','deep'),col('Amber','#e0a63a'),col('Olive','#98a04c'),col('Sage','#8fb08a'),col('Fern','#3fa05c','vivid'),col('Sea glass','#5fb8a5'),col('Lagoon','#1f9fb0','deep'),col('Sky','#6fb1ee'),col('Denim','#4b6fc4','duo'),col('Plum','#a06bb5','deep'),col('Berry','#d2487e','vivid'),col('Graphite','#8a8f98','mono'),...[['Grid teal','#aacfd1'],['Orange grid','#d9743c','vivid'],['Phosphor','#45c065','vivid'],['Road lime','#c9d36a'],['Lavender','#c3b4f5'],['Nordic','#81a1c1'],['Mocha pink','#f5c2e7'],['Mocha mauve','#cba6f7'],['Mocha teal','#94e2d5'],['Mocha blue','#89b4fa'],['Lantern gold','#e9c04f'],['Rain lilac','#cfb8ff'],['Warm wood','#f0a868']].map(a=>({...col(...a),fresh:true})),
  col('Red ink','#b3402f','mono','light'),col('Morning','#5a8fd0','soft','light'),col('Garden','#5c9a52','soft','light'),col('Peach','#e58a60','soft','light'),col('Lilac','#9a7cc8','duo','light'),col('Newsprint','#6d6d6d','mono','light')]},
 walls:{n:'Wallpapers',one:'wallpaper',about:'The colours of every part follow the picture you choose.',list:WALLS.map(x=>({n:x.n,g:x.set||'Places and art',wall:x,patch:{wall:x.id}}))},
 locks:{n:'Lock screens',one:'lock screen',about:'What you see before you press a key.',show:'lock',list:Object.keys(LK).map(k=>({n:LK[k].n,lock:k,patch:{lock:k}}))},
 windows:{n:'Windows',one:'window layout',about:'How open windows share the screen.',show:'windows',list:[['dwindle','Spiral'],['main','Main and side'],['columns','Columns'],['grid','Grid'],['stack','Stack'],['float','Floating']].map(([k,n])=>({n,tiles:k,patch:{tile:k}}))},
 air:{n:'In the air',one:'effect',about:'Something falling, rising or drifting over your wallpaper.',list:[['petals','Petals'],['leaves','Leaves'],['snow','Snow'],['rain','Rain'],['bubbles','Bubbles'],['embers','Embers'],['fireflies','Fireflies'],['dust','Dust'],['stars','Stars'],['none','Clear air']].map(([k,n])=>({n,air:k,patch:{fx:k}}))},
 type:{n:'Type',one:'type pair',about:'One font for titles and numbers, one for everything else.',list:[['Selmora','ui','black'],['Road sign','bahn','cond'],['Terminal','mono','mono'],['Novel','georgia','display'],['Letter','sitka','gab'],['Loud','ui','impact'],['Notebook','ui','print'],['Sketch','ink','ink'],['Quiet','ui','ui'],['Editor','mono','black']].map(([n,f,h])=>({n,font:1,patch:{font:F[f],head:F[h]}}))},
 shapes:{n:'Shapes',one:'shape',about:'Corners, panels, icons and the shape small things are cut from.',list:[
  ...Object.keys(SHAPES).map(k=>({n:k[0].toUpperCase()+k.slice(1),g:'Shape',cut:k,patch:{shape:k}})),
  ...[['Sharp',{radius:0,border:0}],['Soft corners',{radius:12,border:0}],['Round',{radius:26,border:0}],['Very round',{radius:42,border:0}],['Thin outline',{radius:14,border:1}],['Bold outline',{radius:14,border:3}],['Glass',{solid:55,glass:20,shadow:true}],['Solid',{solid:100,glass:0,shadow:true}],['See-through',{solid:35,glass:0,shadow:false}]].map(([n,patch])=>({n,g:'Panels',panel:1,patch})),
  ...[['mono','One colour'],['colour','Colourful'],['shape','Cut to shape'],['plain','Plain'],['round','Circles'],['ring','Outlined'],['fill','Filled']].map(([k,n])=>({n,g:'App icons',icons:k,patch:{icons:k}}))]},
 motion:{n:'Motion',one:'motion',about:'How things move. Point at one to see it again.',show:'windows',list:[
  ...[['smooth','Smooth'],['spring','Springy'],['bounce','Bouncy'],['snappy','Snappy'],['none','No motion']].map(([k,n])=>({n,g:'Feel',ease:k,patch:{ease:k}})),
  ...[['pop','Pop open'],['rise','Rise up'],['fade','Fade in']].map(([k,n])=>({n,g:'Windows',opens:k,patch:{open:k}})),
  ...[['circle','Circle'],['wipe','Wipe'],['slant','Slant'],['curtain','Curtain'],['rise','Rise'],['zoom','Zoom'],['fade','Fade']].map(([k,n])=>({n:n+' change',g:'Wallpaper',trans:k,patch:{trans:k}}))]},
 search:{n:'Search and panels',one:'choice',about:'Where the search box, the quick panel and the picture list open.',show:'launch',list:[
  ...[['row','Picture row'],['slant','Slanted pictures']].map(([k,n])=>({n,g:'Picture list',strip:k,show:'strip',fresh:k==='slant',patch:{strip:k}})),
  ...[['top','Search at the top'],['center','Search in the middle'],['bottom','Search at the bottom']].flatMap(([k,n])=>[{n,g:'Search',find:k,patch:{lPos:k,lPic:true}},{n:n+', no picture',g:'Search',find:k,bare:1,patch:{lPos:k,lPic:false}}]),
  ...[['left','Panel on the left'],['right','Panel on the right']].map(([k,n])=>({n,g:'Quick panel',side:k,show:'side',patch:{panel:k}}))]},
}})();
for(const k in CAT)CAT[k].list.forEach((p,i)=>{p.k=k;p.id=k+'-'+i});
