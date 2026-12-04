// ===== Staffel 3: Valparaíso, Haus der Tante, Atacama-Wüste (nur wenn man Spanisch lernt) =====
if(CL_ON){
Object.assign(MD,{
 // Schrägaufzug von Valparaíso: Schienen den Hügel hinauf, Kabine fährt auf und ab
 funicular:()=>{const g=grp();const L=16,a=0.62;const rail=grp();rail.rotation.x=a;g.add(rail);
  [-0.6,0.6].forEach(x=>part(rail,'b',[0.12,0.12,L],0x6a6f7a,[x,0.1,-L/2]));for(let i=0;i<14;i++)part(rail,'b',[1.6,0.08,0.18],C.woodD,[0,0.02,-0.6-i*1.1]);
  const cab=grp();cab.position.z=-3.5;rail.add(cab);part(cab,'b',[1.5,1.6,2.2],0xd8282f,[0,1,0],[-a,0,0]);part(cab,'b',[1.52,0.5,1.6],0xfff3c0,[0,1.35,0],[-a,0,0]);part(cab,'b',[1.6,0.12,2.3],C.white,[0,1.85,0],[-a,0,0]);
  part(g,'b',[3.2,2.6,2.6],0xf4e6c8,[0,1.3,1.2]);part(g,'b',[3.4,0.25,2.8],0x8a5a3a,[0,2.7,1.2]);sign(g,'ASCENSOR',2.4,0.5,'#2f3e6a','#ffffff',[0,2.2,2.52],null,0.62);return g},
 // Wandbild: Fuchs unter Sternen, in bunten Farben
 mural:o=>{const g=grp();part(g,'b',[9,4.6,0.5],0xf2e6d4,[0,2.3,0]);picture(g,8.6,4.2,(x,W,H)=>{const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2a3a8a');gr.addColorStop(0.55,'#7a3aa8');gr.addColorStop(1,'#e8394a');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.fillStyle='#ffd23f';for(let i=0;i<24;i++){const sx=(i*53)%W,sy=(i*37)%(H*0.6);x.beginPath();x.arc(sx,sy,2+(i%3),0,7);x.fill()}
   x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(W*0.5,H*0.95);x.quadraticCurveTo(W*0.3,H*0.6,W*0.42,H*0.45);x.lineTo(W*0.38,H*0.28);x.lineTo(W*0.47,H*0.38);x.lineTo(W*0.53,H*0.38);x.lineTo(W*0.62,H*0.28);x.lineTo(W*0.58,H*0.45);x.quadraticCurveTo(W*0.7,H*0.6,W*0.5,H*0.95);x.fill();
   x.fillStyle='#fff';x.beginPath();x.moveTo(W*0.46,H*0.55);x.lineTo(W*0.5,H*0.62);x.lineTo(W*0.54,H*0.55);x.fill();x.fillStyle='#26262e';[0.46,0.54].forEach(e=>{x.beginPath();x.arc(W*e,H*0.48,3,0,7);x.fill()});
   x.fillStyle='#3fd0a8';x.beginPath();x.moveTo(W*0.62,H*0.9);x.quadraticCurveTo(W*0.9,H*0.95,W*0.85,H*0.6);x.quadraticCurveTo(W*0.78,H*0.85,W*0.6,H*0.82);x.fill();
   x.fillStyle='#ffd23f';x.font='bold '+Math.round(H*0.09)+'px Nunito, sans-serif';x.textAlign='left';x.fillText('VALPO',W*0.05,H*0.92)},[0,2.3,0.26]);return g},
 sealion:()=>{const g=grp();const c=0x5a4a3e;part(g,'s',[0.45,12,10],c,[0,0.35,0],null,[0.8,0.65,1.5]);part(g,'s',[0.25,10,8],c,[0,0.75,0.55]);part(g,'s',[0.1,8,6],0x3a2e26,[0,0.72,0.8],null,[1.2,0.8,1]);
  [-1,1].forEach(s=>{part(g,'b',[0.35,0.05,0.2],c,[s*0.38,0.1,0.25],[0,s*0.5,0]);part(g,'s',[0.035],C.black,[s*0.09,0.82,0.74])});part(g,'b',[0.5,0.05,0.18],c,[0,0.06,-0.65]);return g},
 micro:()=>{const g=grp();part(g,'b',[2.5,2.3,8.6],0xf2e6b0,[0,1.5,0]);part(g,'b',[2.54,0.5,8.62],0x2f8a5a,[0,0.6,0]);part(g,'b',[2.56,0.75,7.6],0xbfe6ff,[0,2.05,-0.2]);part(g,'b',[2.2,0.9,0.06],0xbfe6ff,[0,2,4.31]);
  [[-1.1,-2.8],[1.1,-2.8],[-1.1,2.8],[1.1,2.8]].forEach(([x,z])=>part(g,'c',[0.45,0.45,0.3,14],C.dark,[x,0.45,z],[0,0,PI/2]));sign(g,'612 · PLAN',1.6,0.32,'#26262e','#ffd23f',[0,2.75,4.32],null,0.7);return g},
 clflag:o=>{const g=grp();part(g,'c',[0.04,0.04,3.4,6],C.white,[0,1.7,0]);const f=grp();f.name='flagcloth';f.position.set(0.55,3,0);g.add(f);
  part(f,'b',[1.1,0.36,0.02],C.white,[0,0.18,0]);part(f,'b',[1.1,0.36,0.02],0xd8282f,[0,-0.18,0]);part(f,'b',[0.37,0.36,0.03],0x2f4fb8,[-0.37,0.18,0]);
  picture(f,0.2,0.2,(x,W,H)=>{x.fillStyle='#2f4fb8';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const r=i%2?W*0.18:W*0.45,a=-PI/2+i*PI/5;x.lineTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r)}x.fill()},[-0.37,0.18,0.02]);return g},
 kite:o=>{const g=grp();const c=o.c||0xe8394a;part(g,'c',[0.01,0.01,6,4],0x666666,[0,3,0.8],[0.25,0,0]);const k=part(g,'b',[0.9,0.9,0.02],c,[0,6.2,2.3],[0,0,PI/4]);part(g,'b',[0.5,0.5,0.03],C.yellow,[0,6.2,2.32],[0,0,PI/4]);
  part(g,'c',[0.01,0.01,1.2,4],c,[0,5.3,2.3]);k.name='bob2';return g},
 crib:()=>{const g=grp();part(g,'b',[1,0.5,0.6],C.white,[0,0.55,0]);part(g,'b',[0.9,0.1,0.5],0xffe0ec,[0,0.82,0]);part(g,'s',[0.12,10,8],0xf6d6c0,[-0.25,0.88,0]);part(g,'b',[0.5,0.1,0.42],0xbfe0ff,[0.1,0.86,0]);
  [[-0.45,-0.25],[0.45,-0.25],[-0.45,0.25],[0.45,0.25]].forEach(([x,z])=>part(g,'c',[0.03,0.03,0.6,6],C.white,[x,0.3,z]));return g},
 kettle:()=>{const g=grp();part(g,'c',[0.11,0.13,0.22,14],0xe8394a,[0,0.11,0]);part(g,'c',[0.05,0.05,0.03,10],C.dark,[0,0.235,0]);part(g,'t',[0.08,0.015,6,12,PI],C.dark,[-0.12,0.15,0],[0,0,PI/2]);part(g,'c',[0.02,0.03,0.12,6],0xe8394a,[0.14,0.16,0],[0,0,-0.9]);return g},
 bowl:o=>{const g=grp();part(g,'h',[0.18,PI/2],o.b||C.white,[0,0.18,0],[PI,0,0]);for(let i=0;i<(o.n||5);i++)part(g,'s',[o.r||0.07,8,6],o.c||C.red,[Math.cos(i*1.3)*0.08,0.15+(i%2)*0.04,Math.sin(i*1.3)*0.08],null,o.sc||null);return g},
 breadbasket:()=>{const g=grp();part(g,'c',[0.25,0.2,0.12,14],0xc9965a,[0,0.06,0]);for(let i=0;i<3;i++)part(g,'s',[0.09,10,8],0xe0b066,[-0.1+i*0.1,0.14,0],[0,i,0],[1.4,0.8,1]);return g},
 corn:()=>{const g=grp();part(g,'c',[0.4,0.35,0.35,14],0xc9965a,[0,0.17,0]);for(let i=0;i<6;i++){part(g,'c',[0.06,0.05,0.42,8],0xf6d04a,[Math.cos(i)*0.2,0.42,Math.sin(i)*0.2],[0.3*Math.cos(i*2),0,0.3*Math.sin(i*2)]);part(g,'k',[0.07,0.2,6],0x8fc05a,[Math.cos(i)*0.2,0.25,Math.sin(i)*0.2])}return g},
 crabbox:()=>{const g=grp();part(g,'b',[0.75,0.25,0.55],0x5ab0ea,[0,0.12,0]);const c=grp();c.name='rotz';c.position.set(0,0.3,0);g.add(c);part(c,'s',[0.14,10,8],0xd8402a,[0,0,0],null,[1.3,0.6,1]);
  [-1,1].forEach(s=>{part(c,'s',[0.06,8,6],0xd8402a,[s*0.2,0.02,0.12]);for(let i=0;i<3;i++)part(c,'c',[0.012,0.012,0.14,4],0xd8402a,[s*0.17,-0.02,-0.06+i*0.06],[0,0,s*1.2])});return g},
 mobile:()=>{const g=grp();part(g,'b',[0.08,0.012,0.16],0x26262e,[0,0.006,0]);part(g,'b',[0.07,0.002,0.14],0x5ab0ea,[0,0.013,0],null,null,{emissive:0x1a3a5a});return g},
 sunscreen:()=>{const g=grp();part(g,'c',[0.05,0.05,0.2,10],0xffd54f,[0,0.1,0]);part(g,'c',[0.03,0.03,0.05,10],0xff8a3a,[0,0.22,0]);return g},
 tees:()=>{const g=grp();part(g,'c',[0.03,0.03,1.8,6],C.metal,[0,0.9,0]);part(g,'c',[0.02,0.02,1.8,6],C.metal,[0,1.75,0],[0,0,PI/2]);
  [0xe8394a,0x2f6fd6,0xffd54f,0x3fae5b].forEach((c,i)=>{part(g,'b',[0.36,0.46,0.04],c,[-0.6+i*0.4,1.45,0]);part(g,'b',[0.56,0.12,0.04],c,[-0.6+i*0.4,1.62,0])});return g},
 antenna:()=>{const g=grp();part(g,'c',[0.35,0.5,2.2,10],C.white,[0,1.1,0]);part(g,'b',[0.9,0.5,0.9],0xe6e9ef,[0,2.4,0]);part(g,'s',[1.9,18,10],C.white,[0,3.9,0.35],[-0.9,0,0],[1,0.28,1]);part(g,'s',[1.5,16,8],0xdfe4ec,[0,4.05,0.5],[-0.9,0,0],[1,0.12,1]);
  part(g,'c',[0.04,0.04,1.4,6],C.metal,[0,4,1.1],[-1.1,0,0]);return g},
 vicuna:o=>{const g=grp();const c=o.c||0xc98a4a,b=o.b||0xfff3e0;part(g,'s',[0.4,10,8],c,[0,0.8,0],null,[0.8,0.72,1.35]);part(g,'s',[0.3,10,8],b,[0,0.68,0],null,[0.75,0.5,1.2]);
  part(g,'c',[0.1,0.12,0.7,8],c,[0,1.2,0.42],[0.4,0,0]);part(g,'s',[0.16,10,8],c,[0,1.56,0.6],null,[0.8,0.8,1.3]);[-1,1].forEach(s=>{part(g,'k',[0.05,0.18,6],c,[s*0.08,1.74,0.55]);part(g,'s',[0.03],C.black,[s*0.08,1.6,0.73])});
  [[-0.16,-0.32],[0.16,-0.32],[-0.16,0.32],[0.16,0.32]].forEach(([x,z])=>part(g,'c',[0.05,0.04,0.55,6],c,[x,0.28,z]));if(o.wool)part(g,'s',[0.45,10,8],b,[0,0.86,-0.05],null,[0.82,0.75,1.3]);if(o.ribbon)part(g,'b',[0.24,0.08,0.05],0xe8394a,[0,1.76,0.6]);return g},
 geyser:()=>{const g=grp();part(g,'c',[1.2,1.5,0.35,12],0xb8a48a,[0,0.17,0]);part(g,'c',[0.6,0.6,0.37,12],0x7ab8c8,[0,0.18,0]);const sg=grp();sg.scale.setScalar(2.4);sg.position.y=-2.4;g.add(sg);
  for(let i=0;i<3;i++){const p=part(sg,'s',[0.22,10,8],C.white,[0,1.3+i*0.4,0],null,null,{transparent:true,opacity:0.8});p.name='smoke';p.userData.i=i}return g},
 snowpeak:o=>{const g=grp();const r=o.r||14,h=o.h||22;part(g,'k',[r,h,10],o.c||0x8a6a5a,[0,h/2,0]);part(g,'k',[r*0.34,h*0.34,10],C.white,[0,h*0.83,0]);return g},
 talksign:()=>{const g=grp();[-0.85,0.85].forEach(x=>part(g,'c',[0.06,0.06,2.2,8],C.woodD,[x,1.1,0]));part(g,'b',[2,1.4,0.1],C.white,[0,1.6,0]);
  picture(g,1.8,1.2,TXT(['CHARLA','Historia de','los impuestos','19:00 h'],'#f4f1ea','#5a6070',0.3),[0,1.6,0.06]);return g},
 saltflat:o=>{const g=grp();part(g,'c',[o.r||14,o.r||14,0.04,28],0xf6f3ec,[0,0.03,0],null,[1,1,0.6]);part(g,'c',[(o.r||14)*0.35,(o.r||14)*0.35,0.05,24],0x9fd8e8,[3,0.05,-1],null,[1.4,1,0.7]);return g}
});
REGIONS.push({id:'valpo',es:'Valparaíso',env:'out',b:[1440,1560,-58,44]},
 {id:'casamer',es:'la casa de la tía',env:'in',b:[1073.4,1086.6,295.4,304.8]},
 {id:'atacama',es:'el desierto de Atacama',env:'desert',b:[1740,1860,-58,44],ground:0xd9a074});
[['valpo','Valparaíso','Valparaíso','valpo'],['once','La once','Die „Once“','casamer'],['caleta','La caleta','Der Fischerhafen','valpo'],['fonda','Fiestas Patrias','Die Nationalfeiertage','valpo'],
 ['atacama','El desierto de Atacama','Die Atacama-Wüste','atacama'],['cielo','Las estrellas del sur','Die Sterne des Südens','atacama']].forEach(a=>Z(...a));
const JAVI={ears:'dog',skin:0xc48a5a,hair:0x2a2230,shirt:0x2f6fd6,pants:0x4a4a6a,hat:'cap',hatc:0xe8394a};
NPCDEF.push(
 {id:'javi',name:'Javi',role:'el vecino',zone:'valpo',at:[1532,26,-PI/2],look:JAVI,lines:[['¡Hola!','Hallo!']]},
 {id:'mercedes',name:'Tía Mercedes',role:'la tía',zone:'once',at:[1083.6,297.6,0],look:{ears:'cat',skin:0xf2dcc8,hair:0xeeeeee,long:true,shirt:0x2f6fd6,pants:0x5a3a2a,glasses:true,scarf:0xffd23f},lines:[['¡Hola!','Hallo!']]},
 {id:'lucho',name:'Don Lucho',role:'el cocinero',zone:'caleta',at:[1488,31.4,PI],look:{ears:'bear',skin:0xa8784e,shirt:0xffffff,pants:0x2e3440,apron:0x2f6fd6,hat:'cap',hatc:0x2f6fd6},lines:[['¡Hola!','Hallo!']]},
 {id:'cata',name:'Cata',role:'la bailarina',zone:'fonda',at:[1536,-21.5,-PI/2],look:{ears:'rabbit',skin:0xe8b88f,hair:0x3a2020,long:true,shirt:0xffffff,pants:0xd8282f,skirt:0xd8282f,sleeve:0xffffff,scarf:0xd8282f},lines:[['¡Hola!','Hallo!']]},
 {id:'javi2',name:'Javi',role:'el vecino',zone:'fonda',at:[1530,-8,PI/2],look:JAVI,lines:[['¡Hola!','Hallo!']]},
 {id:'amaru',name:'Amaru',role:'el guía',zone:'atacama',at:[1838,26,-PI/2],look:{ears:'none',skin:0xa8724a,hair:0x1a1420,shirt:0xe8a33a,pants:0x5a4a3a,hat:'flat',hatc:0x8a5a3a,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'carolina',name:'Carolina',role:'la astrónoma',zone:'cielo',at:[1792,-26,0],look:{ears:'fox',skin:0xa8724a,hair:0x1a1420,long:true,shirt:0x3f5e9e,pants:0x2e3440,glasses:true},lines:[['¡Hola!','Hallo!']]});
// Flugziele (nach der Geschichte frei wählbar)
var FLY={ciudad:{x:1250,z:28,r:PI,k:'la ciudad'},valpo:{x:1552,z:31,r:-PI/2,k:'Valparaíso'},atacama:{x:1850,z:26,r:-PI/2,k:'el desierto de Atacama'}};
function buildWorld4(){
 const P=(t,bg,fg)=>({t,bg:bg||'#2f3e6a',fg:fg||'#ffffff'});
 // Flughafen-Schild in der Stadt
 Z('ciudad','La ciudad','Die Stadt','ciudad');
 O('post',1252,31.5,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 // ===== Valparaíso =====
 Z('valpo','Valparaíso','Valparaíso','valpo');
 ground(1500,-7,130,110,0xd6cfc2);rect(1500,22,124,7,0x7a7f8c,0.03);rect(1500,17.6,124,1.6,0xece6da,0.035);rect(1500,26.4,124,1.6,0xece6da,0.035);
 rect(1500,37,124,13,0xbfc2c8,0.025);D('sea',1500,150,{mo:{w:420,d:210},raw:true});
 // Hügel mit bunten Häusern
 const HC=[0xffd23f,0xe8394a,0x5ab0ea,0x8fd36a,0xff9f40,0xb07ad8,0x3fc0b0,0xff8ab8,0xfdfdf8];
 for(let r=0;r<7;r++)for(let i=0;i<16;i++){const x=1438+i*8.2+(r%2)*4,z=-52-r*8.5,y=r*3.4,h=4+((i*7+r*3)%3);if(r===0&&(i===3||i===4))continue;
  D('building',x,z,{y,ry:0,mo:{w:6.6,d:6,h,wall:HC[(i*5+r*3)%HC.length],roof:[0xd9774f,0x8a8f9a,0x5f93dc][(i+r)%3],pots:false},rect:r===0?[6.6,6]:null,solid:r===0})}
 D('hill',1500,-120,{mo:{r:90,c:0x9a8a6a,f:0.5},raw:true});
 O('funicular',1466,-46,'el ascensor',{act:'subir',rect:[3.2,2.6],h:3,tag:'funicular'});
 O('post',1478,-42,'el cerro',{mo:P('CERRO ALEGRE','#e8394a'),r:0.2,h:2.6});
 O('mural',1500,-36,'el mural',{rect:[9,0.6],h:4.8});D('mural',1530,-40,{ry:-0.3,rect:[9,0.6]});
 // Straße + Bus
 O('micro',1548,22,'la micro,el pasaje',{ry:PI/2,rect:[8.6,2.5],h:3});D('micro',1472,22.6,{ry:-PI/2,rect:[8.6,2.5]});
 O('post',1556,28.5,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 [[1448,16.6],[1490,16.6],[1520,16.6],[1458,-28],[1540,-30]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 [[1510,15.6],[1462,15.6]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:0x5fb87a}}));
 // Platz
 D('fountain',1500,-14,{r:2.9});[[1492,-6],[1508,-6]].forEach(([x,z])=>D('bench',x,z,{ry:PI,rect:[1.8,0.6]}));
 O('mobile',1508,-6.1,'el celular',{y:0.5,r:0.15,solid:false,h:1.2});
 O('tees',1486,6,'la polera',{rect:[1.8,0.4],h:2.2});D('foldtable',1486,7.4,{mo:{cols:[0xe8394a,0x2f6fd6,0xffd54f]},rect:[1.6,0.9]});O('post',1481.5,7,'',{mo:P('POLERAS','#3fae5b'),r:0.2,h:2.6});
 // Haus der Tante (blau) + Hund
 Z('once','La once','Die „Once“','casamer');
 O('building',1452,-20,'la casa',{mo:{w:9,d:7,h:6,wall:0x5ab0ea,roof:0xd9774f,door:0xffd23f,pots:true},rect:[9,7],h:7,front:true});
 O('none',1452,-15.9,'la puerta,entrar',{door:{to:[1080,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-casamer'});
 O('dog',1455.6,-14.6,'el quiltro',{ry:-0.6,mo:{c:0x9a7a5a},r:0.4,h:1.2});
 // Fischerhafen
 Z('caleta','La caleta','Der Fischerhafen','valpo');
 O('post',1462,32,'la caleta',{mo:P('CALETA PORTALES','#3f5e9e'),r:0.2,h:2.6});
 D('pier',1456,44,{mo:{l:14},pad:[3,14,0.21]});
 [[1466,52,0xe8394a],[1474,55,0xffd54f],[1448,56,0x3fae5b],[1482,51,0x2f6fd6],[1440,51,0xff9f40]].forEach(([x,z,c],i)=>D('boat',x,z,{ry:0.3*i,mo:{c},raw:true}));
 D('rock',1478,41.6,{mo:{r:1.3,c:0x6a6460},r:1});O('sealion',1478,41.4,'el lobo marino',{y:0.75,ry:-0.4,r:0.2,solid:false,h:1.7});D('sealion',1471,42.4,{ry:0.6});
 O('stall',1490,30,'la cocinería',{ry:PI,rect:[2.6,1.2],h:2.8});O('post',1494.2,29.6,'',{mo:P('COCINERÍA DON LUCHO','#d8282f'),r:0.2,h:2.6});
 O('plate',1489.1,30.05,'la empanada de pino',{y:0.96,mo:{food:0xd9a35a},r:0.15,solid:false,h:1.3});
 O('plate',1489.9,30.05,'la sopaipilla',{y:0.96,mo:{food:0xe8a33a},r:0.15,solid:false,h:1.3});
 O('bowl',1490.6,30.05,'el pebre',{y:0.96,mo:{c:0xd8402a,n:6,r:0.05},r:0.15,solid:false,h:1.3});
 O('glass',1491.2,30.1,'el mote con huesillo',{y:0.96,mo:{fill:0xe8b060},r:0.12,solid:false,h:1.3});
 O('coins',1488.4,30.1,'la luca,pagar',{y:0.96,r:0.12,solid:false,h:1.2});
 O('corn',1484.6,29.6,'el choclo',{r:0.4,h:1});O('crabbox',1495.8,32.8,'la jaiba',{r:0.4,h:0.9});
 for(let i=0;i<3;i++){D('table',1486+i*3,26.4,{mo:{sq:true,w:1.2,d:0.8},rect:[1.2,0.8]});D('chair',1486+i*3,25.6,{r:0.2})}
 // Fiestas Patrias
 Z('fonda','Fiestas Patrias','Die Nationalfeiertage','valpo');
 O('clflag',1524,-2,'las fiestas patrias',{r:0.15,h:3.6});[[1532,-2],[1540,-2],[1548,-2],[1556,-30],[1520,-30]].forEach(([x,z])=>D('clflag',x,z,{r:0.15}));
 O('caseta',1551,-12,'la fonda',{ry:-PI/2,mo:{c:0xd8282f},rect:[5,6],h:3.6,front:true});D('caseta',1551,-22,{ry:-PI/2,mo:{c:0x2f4fb8},rect:[5,6]});D('caseta',1551,-2,{ry:-PI/2,mo:{c:0xfdfdf8},rect:[5,6]});
 D('lanterns',1538,-12,{ry:PI/2,mo:{l:22}});
 O('tablao',1532,-30,'la cueca,bailar',{act:'bailar',solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 O('basket',1539.4,-24.6,'el pañuelo',{y:0,mo:{},r:0.3,h:0.9});
 O('standing',1544,-6,'el huaso',{ry:PI/2,mo:{look:{ears:'none',skin:0xd9a066,hair:0x2a2230,shirt:0xd8282f,pants:0x2e3440,hat:'flat',hatc:0xe8c88a,scarf:0xffffff}},r:0.4,h:2});
 O('hatstand',1546,-3.6,'la chupalla',{r:0.3,h:2.2});
 O('talksign',1520,-12,'fome',{rect:[2,0.3],h:2.6,ry:PI/2});
 [[1490,-50,0xe8394a],[1510,-56,0x2f6fd6],[1526,-48,0xffd54f],[1470,-58,0x3fae5b]].forEach(([x,z,c],i)=>{if(i===0)O('kite',x,z,'el volantín',{y:6,mo:{c},r:0.2,solid:false,h:12});else D('kite',x,z,{y:6+i*2,mo:{c}})});
 // ===== Haus der Tante (innen) =====
 Z('once','La once','Die „Once“','casamer');
 D('room',1080,300,{mo:{w:14,d:10,wall:0xe6f2ff,floor:0xc89a6a}});
 O('none',1080,304.5,'la puerta',{door:{to:[1452,-14.2,0]},r:0.6,solid:false,h:2.4});
 O('sofa',1075,297.4,'el living',{act:'sentarse',mo:{c:0x8a5ad6},rect:[2.2,0.9],h:1.3,face:[1075,300]});D('rug',1075,299.2,{});
 O('crib',1074.6,301.8,'la guagua',{ry:PI/2,rect:[0.6,1],h:1.1});
 O('fridge',1086,296.4,'el refrigerador',{rect:[0.85,0.7],h:2.1});
 D('table',1081,300.6,{mo:{sq:true,w:1.6,d:1},rect:[1.6,1]});[[1080.3,299.7],[1081.7,299.7]].forEach(([x,z])=>D('chair',x,z,{r:0.2}));
 O('kettle',1080.4,300.5,'el hervidor',{y:0.8,r:0.15,solid:false,h:1.2});
 O('bowl',1081.4,300.4,'la frutilla',{y:0.8,mo:{c:0xe8394a,n:6,r:0.05},r:0.15,solid:false,h:1.2});
 O('breadbasket',1080.9,301,'la marraqueta',{y:0.8,r:0.15,solid:false,h:1.2});
 O('bowl',1081.6,300.95,'la palta',{y:0.8,mo:{c:0x7ab84a,n:3,r:0.08,sc:[1,0.8,1.3]},r:0.15,solid:false,h:1.2});
 O('bowl',1080.2,301.1,'el durazno',{y:0.8,mo:{c:0xffa050,n:3,r:0.08},r:0.15,solid:false,h:1.2});
 O('none',1081,300.6,'la once',{r:0.8,solid:false,h:1.4});
 O('letter',1084,297.6,'la postal',{y:0.78,r:0.12,solid:false,h:1.2});D('table',1084,297.6,{mo:{w:0.7,d:0.5},r:0.3});
 D('window',1079,295.6,{y:1.8});D('lamp',1086.4,302.8,{});D('plant',1073.6,296,{});
 // ===== Atacama =====
 Z('atacama','El desierto de Atacama','Die Atacama-Wüste','atacama');
 ground(1800,-7,130,110,0xd9a074);rect(1800,32,124,5,0xc89a6a,0.03);
 O('post',1846,29,'',{mo:P('SAN PEDRO DE ATACAMA','#8a5a3a'),r:0.2,h:2.6});
 O('post',1855,30,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 D('snowpeak',1800,-110,{mo:{r:26,h:34},raw:true});
 [[1752,-100,18,26,0x9a6a5a],[1850,-104,22,30,0x8a5a4a],[1772,-130,30,42,0x7a5a4e],[1830,-140,26,36,0x8a6a5a]].forEach(([x,z,r,h,c])=>D('snowpeak',x,z,{mo:{r,h,c},raw:true}));
 O('none',1800,-54,'la cordillera',{r:1,solid:false,h:2});
 O('sunscreen',1832,27.4,'el bloqueador',{y:0.02,r:0.12,solid:false,h:0.8});D('backpack',1832.6,27.8,{});
 O('saltflat',1770,-14,'el salar',{mo:{r:16},solid:false,r:0,h:0.6});
 O('vicuna',1786,6,'la vicuña',{ry:0.8,r:0.5,h:2.1});D('vicuna',1790,9,{ry:2.2,s:0.8});
 O('vicuna',1812,14,'la llama',{ry:-1.2,mo:{c:0xf2ead8,b:0xffffff,wool:true,ribbon:true},r:0.5,h:2.2});
 O('geyser',1760,-34,'el géiser',{r:1.4,h:4.2});D('geyser',1752,-26,{s:0.7,r:1});
 O('rock',1806,-12,'el temblor',{mo:{r:1.2,c:0xa8704a},r:1,h:1.6});
 for(let i=0;i<6;i++){D('cliff',1846+(i%2)*3,-40+i*6,{ry:-PI/2+(i%2)*0.2,rect:[6,2.5]})}O('none',1838,-22,'la quebrada',{r:1.5,solid:false,h:1.6});
 [[1764,20],[1822,-2],[1778,30],[1840,8],[1760,0]].forEach(([x,z],i)=>D(i%2?'rock':'cactus',x,z,{r:0.5,mo:{r:0.9}}));
 // Sternwarte
 Z('cielo','Las estrellas del sur','Die Sterne des Südens','atacama');
 O('antenna',1800,-36,'la antena',{r:1,h:4.8});[[1810,-40],[1790,-42],[1820,-30],[1780,-32],[1830,-44]].forEach(([x,z])=>D('antenna',x,z,{r:1,ry:0.3}));
 D('observatory',1770,-46,{r:3.2});
 O('viewpoint',1790,-16,'la Vía Láctea,el hemisferio,austral,despejado',{rect:[4,2.5],h:1.6,pad:[4,2.5,0.3]});
 O('telescope',1796,-22,'la Cruz del Sur,la constelación',{r:0.4,h:1.8});
 O('letter',1786.4,-19.6,'la postal',{y:0.32,r:0.12,solid:false,h:1});
}
}
