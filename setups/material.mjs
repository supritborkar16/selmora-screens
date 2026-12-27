// Six setups after the six desktops in unix.s's video, and two after pictures of the dotfiles it runs. Each widget is [kind, look, x, y, width, height, background] on a 48 by 27 grid.
const after={name:'unix.s',title:'Hyprland Material 3 Design',url:'https://www.youtube.com/watch?v=fcK0vem1RtI'};
const dots={name:'pctrade',title:'end4-pC',url:'https://github.com/pctrade/end4-pC'};
const none=()=>[[],[],[]],bars=b=>({top:none(),bottom:none(),left:none(),right:none(),...b});
const look={trans:'circle',fx:'none',src:'wall',style:'soft',mode:'dark',radius:22,gap:12,solid:94,glass:0,barStyle:'join',barSize:36,barGap:8,shape:'cookie',lockShape:'cookie',icons:'mono',ease:'smooth',h12:false};
const card='tonal',user=(x,y,v='card',h=8)=>['user',v,x,y,7.4,h,card],city=(x,y,t=card)=>['world','city',x,y,7.4,8.1,t],conv=(x,y,t=card)=>['convert','drop',x,y,7.4,8.1,t],song=(x,y,w=10.8)=>['music','card',x,y,w,4,card],sky=(x,y,v='photo')=>['weather',v,x,y,10.8,4,card];
const tiles=(x,y,dx=3.75,dy=0,t=[card,card,card])=>[['load','tile'],['load','memory'],['battery','tile']].map(([a,b],i)=>[a,b,x+dx*i,y+dy*i,3.3,4,t[i]]);
const make=(id,name,about,s,widgets,from=after)=>({id,name,about,by:'Selmora',group:'Material 3',after:from,s:{...look,...s,widgets:widgets.map(([t,v,x,y,w,h,tone],i)=>({id:t+i,t,v,x,y,w,h,tone}))}});
export default[
 make('arch','Arch','Cards down both sides, an arched picture and a quiet line on top.',{wall:'bluegaze',barStyle:'bare',barSize:38,bars:bars({top:[['battery','quick'],['weather','ws','date','clock'],['music']],bottom:[[],['dock'],[]]})},
  [user(0,0,'arch',10.4),city(0,10.7,'surface'),conv(0,18.9,'surface'),['clock','block',39.9,1.8,5.4,7.4,'clear'],['date','tear',40.9,9.5,3.4,4.5,card],song(37.2,14.4),sky(37.2,18.7,'card'),...tiles(37.2,23)]),
 make('lowrow','Low row','Everything in one row at the bottom, in warm brown.',{wall:'shadow',src:'custom',seed:'#e0a184',lock:'poster',bars:bars({top:[['user','ws'],['dock'],['battery','quick','power']]})},
  [sky(18.6,0),['clock','block',3.6,5,6,8.4,'clear'],user(3.1,18.9),city(10.85,18.9),...tiles(18.6,18.9),song(18.6,23),['calendar','month',29.75,18.9,7.4,8.1,card],conv(37.5,18.9)]),
 make('nightshift','Night shift','Cards in the corners and four small clocks under a cable-filled room.',{wall:'cables',fx:'dust',style:'duo',lock:'orbit',bars:bars({bottom:[['launch','ws','visual'],['date','clock','user'],['weather','battery','quick']]})},
  [...tiles(0,0),sky(16.7,0),['date','tear',27.9,0,3.4,4,card],song(37.2,0),user(0,19),['world','dials',18.5,22.8,11,4.2,card],conv(40.6,18.9)]),
 make('ember','Ember','Red cards, rising embers and a dock below.',{wall:'redlight',fx:'embers',style:'deep',bars:bars({top:[['ws','visual'],['date','clock','user'],['weather','battery','quick']],bottom:[[],['dock'],[]]})},
  [user(0,0),['calendar','week',0,13.8,7.4,4.6,card],city(0,18.8),song(18.6,0),...tiles(44.7,0,0,4.3,[card,'surface','second']),['clock','block',35.6,13.8,4.6,7.4,'clear'],conv(40.6,14.3),sky(37.2,22.8)]),
 make('graphite','Graphite','Grey cards around the edges and one thin bar across the top.',{wall:'chains',style:'mono',barStyle:'full',barSize:32,barGap:2,lock:'cards',bars:bars({top:[['launch','ws','music'],['dock'],['battery','quick','clock']]})},
  [user(0,0),song(18.6,0),conv(40.6,0),city(0,18.8),...tiles(18.6,22.9),['calendar','month',40.6,14.3,7.4,8.1,card],sky(37.2,22.8)]),
 make('duskdesk','Dusk desk','One block of cards beside a bar on the left edge.',{wall:'dusk',fx:'fireflies',barStyle:'join',barSize:42,lock:'flip',bars:bars({left:[['launch','ws'],['dock'],['battery','quick','power']]})},
  [user(1,4.6),['clock','block',8.8,4.4,5,8.2,'clear'],sky(14,8.6),...tiles(1,13),song(12.25,13,12.55),city(1,17.4),['calendar','month',8.75,17.4,7.7,8.1,card],['convert','drop',16.8,17.4,8,8.1,card]]),
 make('window','Picture window','Your wallpaper cut into a flower, with the sound of your music along the bottom.',{wall:'downpour',blur:26,dim:55,shape:'flower',radius:26,barStyle:'bare',barSize:38,bars:bars({top:[['launch','ws'],['title'],['weather','battery','quick','clock']]})},
  [['visual','horizon',0,20,48,7,'clear'],['photo','plain',15.2,.6,17.6,21.4,'clear'],['user','hello',1,1.6,10.8,4,card],city(1,6.1),['missions','chips',8.75,6.1,6.4,8.1,card],...tiles(1,14.7),sky(36.2,1.6,'card'),['calendar','month',39.6,6.1,7.4,8.1,card],['music','wavy',34,14.7,13,7,card]],dots),
 make('clockwork','Clockwork','One big cookie clock, a few cards and a lot of quiet.',{wall:'katana',src:'custom',seed:'#c46a6a',style:'soft',lock:'orbit',bars:bars({bottom:[['launch','ws'],['dock'],['battery','quick','clock']]})},
  [['clock','cookie',33,1.5,11,11,'clear'],['music','wavy',32,14,13,8,card],...tiles(32,22.6,4.85),['clock','script',1.5,1,12,6.5,'clear'],['user','hello',1.5,22.6,10.8,4,card]],dots),
];
