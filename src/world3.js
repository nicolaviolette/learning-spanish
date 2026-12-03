// ===== Staffel 2: Die Stadt am Fluss + 12 Innenräume =====
const TXT=(lines,bg,fg,fs)=>(x,W,H)=>{lines=lines.map(l=>typeof SG==='function'?SG(l):l);if(typeof SIGNLOG!=='undefined')lines.forEach(l=>SIGNLOG.add(l));x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const n=lines.length;
 lines.forEach((l,i)=>{x.font=`700 ${Math.round((fs||0.3)*H/Math.max(1,n*0.6))}px Nunito, sans-serif`;x.fillText(l,W/2,H*(i+0.5)/n)})};
Object.assign(MD,{
 standing:o=>{const g=grp();g.add(chibi(o.look||{}));return g},
 liftdoor:()=>{const g=grp();part(g,'b',[1.6,2.5,0.12],0x9aa0ae,[0,1.25,0]);part(g,'b',[1.3,2.2,0.04],0xc9ced8,[0,1.1,0.07]);part(g,'b',[0.02,2.2,0.05],0x7a808e,[0,1.1,0.1]);
  part(g,'b',[0.3,0.12,0.04],C.dark,[0,2.38,0.08]);part(g,'s',[0.04],0x3ddc7b,[0,2.38,0.1],null,null,{emissive:0x1a6a3a});return g},
 radiator:()=>{const g=grp();for(let i=0;i<8;i++)part(g,'b',[0.1,0.6,0.12],C.white,[-0.42+i*0.12,0.45,0]);part(g,'b',[1,0.06,0.1],0xdfe7ee,[0,0.15,0]);part(g,'c',[0.03,0.03,0.12,6],C.metal,[0.5,0.3,0.06],[PI/2,0,0]);return g},
 door2:o=>{const g=grp();part(g,'b',[1,2.1,0.08],0xd9b48a,[0,1.05,0]);part(g,'s',[0.04],C.gold,[0.38,1.05,0.06]);sign(g,o.t||'LEO',0.6,0.22,'#fffaf0','#5a3e2b',[0,1.6,0.05],null,0.7);return g},
 window:o=>{const g=grp();part(g,'b',[1.6,1.3,0.06],C.white,[0,0,0]);picture(g,1.45,1.15,(x,W,H)=>{const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#8fd0ff');gr.addColorStop(1,'#fff4c0');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.fillStyle='#ffd23f';x.beginPath();x.arc(W*0.75,H*0.3,H*0.12,0,7);x.fill();x.fillStyle='#d9cfbf';for(let i=0;i<5;i++)x.fillRect(i*W/5+4,H*0.6-(i%3)*12,W/5-8,H);x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke()},[0,0,0.04]);return g},
 cardbox:o=>{const g=grp();const s=o.s||1;part(g,'b',[0.7*s,0.5*s,0.5*s],0xc9a26a,[0,0.25*s,0]);part(g,'b',[0.72*s,0.04*s,0.12*s],0xe8d8b0,[0,0.5*s,0]);if(o.books)for(let i=0;i<4;i++)part(g,'b',[0.12,0.3,0.36],[C.red,C.blue,C.yellow,0x8bd36a][i],[-0.2+i*0.13,0.6,0]);return g},
 flatpack:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'b',[1.6,0.04,0.45],0xe8d2a8,[0,0.02+i*0.045,0],[0,i*0.04,0]);part(g,'b',[0.3,0.005,0.4],C.white,[0.4,0.2,0.05],[0,0.3,0]);part(g,'b',[0.1,0.002,0.1],0x5a6d8e,[0.42,0.205,0.02]);return g},
 screwdriver:()=>{const g=grp();part(g,'c',[0.03,0.035,0.12,8],0xe8394a,[0,0.03,0],[0,0,PI/2]);part(g,'c',[0.008,0.008,0.14,6],C.metal,[0.13,0.03,0],[0,0,PI/2]);return g},
 socket:()=>{const g=grp();part(g,'b',[0.16,0.16,0.03],C.white,[0,0,0]);[-0.03,0.03].forEach(x=>part(g,'c',[0.012,0.012,0.02,6],C.dark,[x,0,0.02],[PI/2,0,0]));return g},
 frame:o=>{const g=grp();part(g,'b',[0.4,0.32,0.04],C.gold,[0,0.16,0],[-0.15,0,0]);picture(g,0.34,0.26,(x,W,H)=>{x.fillStyle='#ffe9c8';x.fillRect(0,0,W,H);x.fillStyle='#e8394a';x.beginPath();x.arc(W*0.4,H*0.55,H*0.25,0,7);x.fill();x.fillStyle='#8a5a3a';x.fillRect(W*0.62,H*0.3,W*0.12,H*0.5)},[0,0.16,0.025],[-0.15,0,0]);return g},
 goods:o=>{const g=grp();part(g,'b',[3,1.8,0.6],0xf2f2f2,[0,0.9,0]);const cols=o.cols||[0xe8394a,0xffd54f,0x5ab0ea,0x8fd36a,0xff9f40,0x8a5ad6];
  for(let r=0;r<3;r++)for(let i=0;i<10;i++)part(g,'b',[0.24,0.36,0.22],cols[(i+r*3)%cols.length],[-1.3+i*0.29,0.3+r*0.55,0.22]);if(o.t)sign(g,o.t,2,0.4,o.bg||'#3f8e6a','#ffffff',[0,2.25,0.1],null,0.6);return g},
 freezer:()=>{const g=grp();part(g,'b',[2.2,0.9,0.9],C.white,[0,0.45,0]);part(g,'b',[2.1,0.05,0.8],0xbfe6ff,[0,0.92,0],null,null,{transparent:true,opacity:0.6});for(let i=0;i<6;i++)part(g,'b',[0.25,0.08,0.3],[0xe8394a,0xffd54f,0x5ab0ea][i%3],[-0.8+i*0.32,0.82,0]);sign(g,'CONGELADOS',1.6,0.35,'#5ab0ea','#ffffff',[0,1.35,0],null,0.6);return g},
 cart:()=>{const g=grp();part(g,'b',[0.6,0.45,0.9],0xb8bcc6,[0,0.75,0],null,null,{transparent:true,opacity:0.7});part(g,'b',[0.6,0.04,0.9],C.metal,[0,0.53,0]);part(g,'c',[0.02,0.02,0.6,6],0xe8394a,[0,1.05,-0.5],[0,0,PI/2]);
  [[-0.25,-0.35],[0.25,-0.35],[-0.25,0.35],[0.25,0.35]].forEach(([x,z])=>{part(g,'c',[0.02,0.02,0.5,4],C.metal,[x,0.27,z]);part(g,'c',[0.05,0.05,0.04,8],C.dark,[x,0.04,z],[0,0,PI/2])});return g},
 passport:()=>{const g=grp();part(g,'b',[0.14,0.015,0.2],0x8a2a3a,[0,0.008,0]);part(g,'c',[0.03,0.03,0.003,10],C.gold,[0,0.017,0]);return g},
 certificate:()=>{const g=grp();part(g,'b',[0.22,0.005,0.3],C.white,[0,0.003,0]);part(g,'c',[0.035,0.035,0.004,12],0xe8394a,[0.06,0.007,0.09]);return g},
 folders:()=>{const g=grp();for(let i=0;i<9;i++)part(g,'b',[0.5,0.18,0.35],[0x5ab0ea,0xffd54f,0xe8394a,0x8fd36a][i%4],[Math.sin(i)*0.05,0.09+i*0.19,Math.cos(i*2)*0.04],[0,i*0.2,0]);return g},
 keypad:()=>{const g=grp();part(g,'b',[0.12,0.03,0.16],C.dark,[0,0.015,0]);for(let i=0;i<9;i++)part(g,'b',[0.025,0.01,0.025],C.white,[-0.03+(i%3)*0.03,0.033,-0.03+Math.floor(i/3)*0.035]);return g},
 card:o=>{const g=grp();part(g,'b',[0.14,0.006,0.09],o.c||0x2f6fd6,[0,0.004,0]);part(g,'b',[0.03,0.007,0.025],C.gold,[-0.03,0.005,0]);return g},
 atm:()=>{const g=grp();part(g,'b',[0.9,2,0.7],0x3f5e9e,[0,1,0]);part(g,'b',[0.5,0.35,0.05],0x9fd8ff,[0,1.45,0.36],null,null,{emissive:0x1a3a5a});part(g,'b',[0.4,0.2,0.1],0x2a2e3a,[0,1.05,0.38]);part(g,'b',[0.3,0.03,0.05],C.dark,[0,0.75,0.37]);sign(g,'24 H',0.6,0.2,'#ffd54f','#2a2e3a',[0,1.85,0.36],null,0.7);return g},
 piggy:()=>{const g=grp();part(g,'s',[0.12,10,8],0xff9fc9,[0,0.12,0],null,[1.2,1,1]);part(g,'c',[0.04,0.04,0.04,8],0xff8ab8,[0.15,0.12,0],[0,0,PI/2]);[-1,1].forEach(z=>part(g,'k',[0.03,0.05,6],0xff8ab8,[0.07,0.23,z*0.05]));part(g,'b',[0.06,0.005,0.01],C.dark,[0,0.24,0]);return g},
 bookstack:()=>{const g=grp();for(let i=0;i<6;i++)part(g,'b',[0.3,0.05,0.42],[C.red,C.blue,C.yellow,0x8bd36a,C.purple,C.orange][i],[(i%2)*0.04,0.025+i*0.05,0],[0,i*0.15,0]);return g},
 calc:()=>{const g=grp();part(g,'b',[0.12,0.02,0.18],0x2a2e3a,[0,0.01,0]);part(g,'b',[0.09,0.005,0.04],0x9fe6a0,[0,0.022,-0.05]);return g},
 metrocar:()=>{const g=grp();part(g,'b',[13,2.6,1.4],0xf2f2f2,[0,1.4,0]);part(g,'b',[13.02,0.35,1.42],0xe8394a,[0,0.6,0]);for(let i=0;i<6;i++)part(g,'b',[1.3,0.8,0.02],0x9fd8ff,[-5.4+i*2.16,1.9,0.71]);
  [-3.3,0,3.3].forEach(x=>{part(g,'b',[1.1,2.1,0.03],0xbfc6d2,[x,1.15,0.72]);part(g,'b',[0.02,2.1,0.04],C.dark,[x,1.15,0.74])});sign(g,'L1 · RÍO',1.4,0.32,'#e8394a','#ffffff',[5.6,2.45,0.72],null,0.6);return g},
 turnstile:()=>{const g=grp();part(g,'b',[0.3,1,0.6],0xb8bcc6,[0,0.5,0]);part(g,'b',[0.2,0.05,0.2],0x3ddc7b,[0,1.02,0.15],null,null,{emissive:0x1a6a3a});[0,2.1,4.2].forEach(a=>part(g,'c',[0.02,0.02,0.5,6],C.metal,[0.35,0.8,0],[0,a,PI/2]));return g},
 escalator:()=>{const g=grp();const s=part(g,'b',[1.2,0.15,3.4],0x5a6070,[0,0.9,0],[-0.5,0,0]);[-0.65,0.65].forEach(x=>{part(g,'b',[0.1,0.9,3.4],0xdfe7ee,[x,1.35,0],[-0.5,0,0]);part(g,'b',[0.1,0.08,3.5],C.dark,[x,1.85,0],[-0.5,0,0])});return g},
 rail:o=>{const g=grp();[-1.1,1.1].forEach(x=>part(g,'c',[0.03,0.03,1.9,6],C.metal,[x,0.95,0]));part(g,'c',[0.025,0.025,2.2,6],C.metal,[0,1.85,0],[0,0,PI/2]);
  const cs=o.cols||[0x5a4a3a,0x2f3e5a,0x8a3a3a,0x3f5e3e];for(let i=0;i<7;i++)part(g,'b',[0.2,1.1,0.55],cs[i%cs.length],[-0.9+i*0.3,1.25,0]);return g},
 foldtable:o=>{const g=grp();part(g,'b',[1.6,0.8,0.9],0xe8dcc8,[0,0.4,0]);const cs=o.cols||[0xe87878,0x6fa8e0,0xf2f2f2];for(let i=0;i<4;i++)for(let j=0;j<3;j++)part(g,'b',[0.32,0.07,0.3],cs[(i+j)%cs.length],[-0.55+i*0.37,0.84+j*0.07,0]);return g},
 fitting:()=>{const g=grp();part(g,'b',[1.4,2.3,0.08],0xf6e7d8,[0,1.15,-0.7]);[-0.7,0.7].forEach(x=>part(g,'b',[0.08,2.3,1.4],0xf6e7d8,[x,1.15,0]));part(g,'c',[0.02,0.02,1.4,6],C.metal,[0,2.25,0.7],[0,0,PI/2]);
  for(let i=0;i<6;i++)part(g,'b',[0.24,2,0.06],0xb85a8a,[-0.6+i*0.24,1.2,0.7+(i%2)*0.04]);sign(g,'PROBADOR',1,0.22,'#b85a8a','#ffffff',[0,2.45,0.72],null,0.7);return g},
 treadmill:()=>{const g=grp();part(g,'b',[0.8,0.15,1.8],C.dark,[0,0.12,0]);part(g,'b',[0.7,0.02,1.6],0x2a2e3a,[0,0.21,0.05]);[-0.35,0.35].forEach(x=>part(g,'c',[0.03,0.03,1.1,6],C.metal,[x,0.7,-0.8]));part(g,'b',[0.8,0.25,0.15],0x3f5e9e,[0,1.25,-0.8]);part(g,'b',[0.3,0.15,0.02],0x9fe6a0,[0,1.3,-0.72],null,null,{emissive:0x1a5a3a});return g},
 weights:()=>{const g=grp();part(g,'b',[1.4,0.5,0.4],C.dark,[0,0.25,0]);for(let i=0;i<4;i++){part(g,'c',[0.025,0.025,0.4,6],C.metal,[-0.5+i*0.33,0.55,0],[PI/2,0,0]);[-0.15,0.15].forEach(z=>part(g,'c',[0.07+i*0.01,0.07+i*0.01,0.06,12],0xe8394a,[-0.5+i*0.33,0.55,z],[PI/2,0,0]))}return g},
 wallet:()=>{const g=grp();part(g,'b',[0.18,0.04,0.12],0x7a4a2a,[0,0.02,0]);part(g,'b',[0.1,0.005,0.06],0xd9b48a,[0.02,0.042,0]);return g},
 onair:()=>{const g=grp();part(g,'b',[1.4,0.4,0.08],C.dark,[0,0,0]);sign(g,'EN EL AIRE',1.3,0.32,'#e8394a','#ffffff',[0,0,0.05],null,0.7);return g},
 mic:()=>{const g=grp();part(g,'c',[0.08,0.08,0.02,10],C.dark,[0,0.01,0]);part(g,'c',[0.01,0.01,0.3,6],C.metal,[0,0.16,0]);part(g,'c',[0.04,0.04,0.12,10],0x2a2e3a,[0,0.35,0.03],[0.4,0,0]);return g},
 phone:()=>{const g=grp();part(g,'b',[0.2,0.06,0.15],0xe8394a,[0,0.03,0]);part(g,'c',[0.025,0.025,0.22,8],0xe8394a,[0,0.08,0],[0,0,PI/2]);return g},
 board2:()=>{const g=grp();part(g,'b',[3.4,1.6,0.08],C.white,[0,0,0]);picture(g,3.2,1.4,TXT(['VENTAJAS  |  INCONVENIENTES','el barrio se une  |  mucho trabajo','vendemos libros  |  ¿y si llueve?'],'#fdfdf8','#2a3a5a',0.32),[0,0,0.05]);return g},
 ballot:()=>{const g=grp();part(g,'b',[0.6,0.6,0.6],0xdff6ff,[0,0.9,0],null,null,{transparent:true,opacity:0.55});part(g,'b',[0.2,0.01,0.04],C.dark,[0,1.21,0]);part(g,'b',[0.7,0.6,0.7],0x8e6040,[0,0.3,0]);for(let i=0;i<5;i++)part(g,'b',[0.1,0.005,0.14],C.white,[Math.sin(i)*0.15,0.62+i*0.02,Math.cos(i)*0.12],[0,i,0]);return g},
 container:o=>{const g=grp();const c=o.c||0xffd54f;part(g,'b',[1.6,1.3,1.1],c,[0,0.75,0]);part(g,'b',[1.65,0.12,1.15],C.dark,[0,1.45,0]);[[-0.6,-0.4],[0.6,-0.4],[-0.6,0.4],[0.6,0.4]].forEach(([x,z])=>part(g,'c',[0.07,0.07,0.06,8],C.dark,[x,0.07,z],[0,0,PI/2]));
  if(o.t)sign(g,o.t,1.2,0.3,'#ffffff','#2a2e3a',[0,1.0,0.56],null,0.65);return g},
 solarlamp:()=>{const g=grp();part(g,'c',[0.07,0.09,3.4,8],0x5a6070,[0,1.7,0]);part(g,'b',[1,0.05,0.7],0x2f3e6a,[0,3.6,0],[0.35,0,0]);part(g,'b',[0.95,0.02,0.65],0x5a8fd6,[0,3.63,0],[0.35,0,0],null,{emissive:0x1a2a4a});const b=part(g,'s',[0.16,10,8],0xfff1a8,[0.3,3.25,0.2],null,null,{emissive:0x000000});b.name='bulb';return g},
 metroent:()=>{const g=grp();part(g,'b',[3,0.3,4],0x8a8f9a,[0,0.15,0]);part(g,'b',[2.2,0.05,3.4],0x3a3f4a,[0,0.31,0]);[-1.3,1.3].forEach(x=>{part(g,'b',[0.08,1,3.6],0xdfe7ee,[x,0.8,0]);part(g,'c',[0.04,0.04,3.6,6],C.metal,[x,1.32,0],[PI/2,0,0])});
  part(g,'c',[0.06,0.06,3.2,8],C.dark,[1.6,1.6,1.8]);const s=part(g,'b',[0.9,0.9,0.1],0xe8394a,[1.6,3.3,1.8]);sign(g,'M',0.7,0.7,'#e8394a','#ffffff',[1.6,3.3,1.86],null,0.8);sign(g,'METRO',2.2,0.4,'#2a2e3a','#ffffff',[0,1.6,1.82],null,0.6);return g},
 display:()=>{const g=grp();part(g,'b',[2,0.7,0.6],0x2f6fd6,[0,0.35,0]);part(g,'b',[2.1,1.6,0.05],0xdff6ff,[0,1.2,0.32],null,null,{transparent:true,opacity:0.35});for(let i=0;i<5;i++)part(g,'b',[0.3,0.4,0.05],[C.yellow,C.red,0x8bd36a,C.white,C.blue][i],[-0.75+i*0.38,0.92,0.05],[-0.2,0,0]);return g},
});
// ---------- Regionen ----------
const IN3=[['piso',360],['super',420],['ayto',480],['banco',540],['libreria',600],['salud',660],['ropa',720],['gym',780],['comisaria',840],['radio',900],['metro',960],['civico',1020]];
const IN3ES={piso:'mi piso',super:'el supermercado',ayto:'el ayuntamiento',banco:'el banco',libreria:'la librería',salud:'el centro de salud',ropa:'la tienda de ropa',gym:'el gimnasio',comisaria:'la comisaría',radio:'la radio',metro:'el metro',civico:'el centro cívico'};
REGIONS.push({id:'ciudad',es:'la ciudad',env:'out',b:[1140,1260,-58,44]});
IN3.forEach(([id,x])=>REGIONS.push({id,es:IN3ES[id],env:'in',b:[x-6.6,x+6.6,295.4,304.8]}));
[['ciudad','La ciudad','Die Stadt','ciudad'],['piso','Mi piso','Meine Wohnung','piso'],['mudanza','La mudanza','Der Umzug','piso'],['cena','La cena','Das Abendessen','piso'],['super','El supermercado','Der Supermarkt','super'],
 ['ayto','El ayuntamiento','Das Rathaus','ayto'],['banco','El banco','Die Bank','banco'],['libreria','La librería','Die Buchhandlung','libreria'],['trabajo','El primer día','Der erste Arbeitstag','libreria'],['noticias','Malas noticias','Schlechte Nachrichten','libreria'],
 ['metro','El metro','Die U-Bahn','metro'],['salud','El centro de salud','Das Gesundheitszentrum','salud'],['ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa'],['gym','El gimnasio','Das Fitnessstudio','gym'],['radio','La radio','Das Radio','radio'],
 ['rio','El parque del río','Der Flusspark','ciudad'],['comisaria','La comisaría','Die Polizeiwache','comisaria'],['civico','El centro cívico','Das Bürgerzentrum','civico'],['fiesta','La fiesta del libro','Das Bücherfest','ciudad'],['barrio','Mi barrio','Mein Viertel','ciudad']].forEach(a=>Z(...a));
// ---------- Figuren ----------
const LEO={ears:'fox',skin:0xf08a3a,hair:0xc8603a,shirt:0x3f8e6a,pants:0x4a4a6a,tail:'fox'};
NPCDEF.push(
 {id:'leo',name:'Leo',role:'el compañero de piso',zone:'ciudad',at:[1204,30.5,PI],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'leo2',name:'Leo',role:'el compañero de piso',zone:'mudanza',at:[358.4,300.8,0],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'leo3',name:'Leo',role:'el compañero de piso',zone:'barrio',at:[1246.2,-39.4,-PI/2],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'pilar',name:'Doña Pilar',role:'la casera',zone:'piso',at:[356.6,297.8,0],look:{ears:'cat',skin:0xd9c4a8,hair:0xdddddd,shirt:0x8a5ad6,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'sam',name:'Sam',role:'la cajera',zone:'super',at:[424,300.3,0],look:{ears:'mouse',skin:0xf6f0ea,shirt:0x3f8e6a,pants:0x2e3440,apron:0x3f8e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'ruiz',name:'Señor Ruiz',role:'el funcionario',zone:'ayto',at:[480,297.2,0],look:{ears:'dog',skin:0xb8bcc6,shirt:0xdfe7ee,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'ana',name:'Ana',role:'la empleada',zone:'banco',at:[538,297.2,0],look:{ears:'rabbit',skin:0xffe0c8,shirt:0x3f5e9e,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'marta',name:'Marta',role:'la librera',zone:'libreria',at:[597.6,297.7,0],look:{ears:'cat',skin:0xc48a5a,hair:0x8a8a8a,long:true,shirt:0xe8a33a,pants:0x5a3a2a,glasses:true,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'dani',name:'Dani',role:'el compañero de trabajo',zone:'trabajo',at:[604.6,297.9,0],look:{ears:'none',skin:0xe8b88f,hair:0x2a2230,shirt:0x7cc6f0,pants:0x3d3d4c},lines:[['¡Hola!','Hallo!']]},
 {id:'cliente',name:'Don Ernesto',role:'el cliente',zone:'trabajo',at:[596.8,301.8,0.4],look:{ears:'bear',skin:0xb8bcc6,shirt:0x8a6a44,pants:0x4a4a6a,hat:'flat',hatc:0x5a4a3a},lines:[['¡Hola!','Hallo!']]},
 {id:'rocio',name:'Rocío',role:'el metro',zone:'metro',at:[955.2,300.4,0.3],look:{ears:'dog',skin:0x9a7a5a,shirt:0xe8394a,pants:0x2e3440,hat:'cap',hatc:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'molina',name:'Dra. Molina',role:'la médica',zone:'salud',at:[664.6,297.3,0],look:{ears:'none',skin:0xf6d6c0,hair:0x2a2230,long:true,shirt:0xffffff,pants:0x5ab0ea,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'iker',name:'Iker',role:'el dependiente',zone:'ropa',at:[715.6,297.3,0],look:{ears:'none',skin:0xe8b88f,hair:0xf0c75a,shirt:0xff9fc9,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'carla',name:'Carla',role:'la entrenadora',zone:'gym',at:[783.6,299,0],look:{ears:'rabbit',skin:0xc48a5a,shirt:0xe8394a,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'torres',name:'Agente Torres',role:'la agente',zone:'comisaria',at:[840,297.3,0],look:{ears:'dog',skin:0xd9a066,shirt:0x2f3e6a,pants:0x2e3440,hat:'cap',hatc:0x2f3e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'testigo',name:'Paquita',role:'el testigo',zone:'comisaria',at:[835,301.4,0.4],look:{ears:'sheep',skin:0xf6f0ea,shirt:0x8fd36a,pants:0x4a4a6a},lines:[['¡Hola!','Hallo!']]},
 {id:'sofia',name:'Sofía',role:'la periodista',zone:'radio',at:[902.8,297.6,0],look:{ears:'fox',skin:0xffe0c8,hair:0x1a1420,long:true,shirt:0xffd54f,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'nico',name:'Nico',role:'el voluntario',zone:'rio',at:[1236,-30,0.6],look:{ears:'bear',skin:0x8d5a3b,shirt:0x8fd36a,pants:0x5a4a3a,hat:'cap',hatc:0x3f8e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'julian',name:'Don Julián',role:'el vecino',zone:'civico',at:[1020,296.6,0],look:{ears:'walrus',skin:0xb8bcc6,shirt:0x5a6d8e,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'elena',name:'Elena Sol',role:'la autora',zone:'fiesta',at:[1186,-9.6,0],look:{ears:'cat',skin:0xf6d6c0,hair:0x8a3a2a,long:true,shirt:0x8a5ad6,pants:0x2e3440,scarf:0xffd23f},lines:[['¡Hola!','Hallo!']]},
 {id:'marta2',name:'Marta',role:'la librera',zone:'fiesta',at:[1194,-6,0],look:{ears:'cat',skin:0xc48a5a,hair:0x8a8a8a,long:true,shirt:0xe8a33a,pants:0x5a3a2a,glasses:true,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]});
// ---------- Platzierung ----------
function buildWorld3(){
 ground(700,300,760,40,0xe8dcc8,'__in').position.y=-0.08;
 const P=(lines,bg,fg)=>({draw:TXT(lines,bg||'#fffaf0',fg||'#2a3a5a',0.34)});
 const doors=(id,bx,fz,tag)=>{const ix=IN3.find(a=>a[0]===id)[1];O('none',bx,fz+0.6,'la puerta,entrar',{door:{to:[ix,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-'+id});O('none',ix,304.5,'la puerta',{door:{to:[bx,fz+1.8,0]},r:0.6,solid:false,h:2.4})};
 const room=(id,wall,floor)=>{const ix=IN3.find(a=>a[0]===id)[1];D('room',ix,300,{mo:{w:14,d:10,wall,floor}});return ix};
 // ===== Stadt =====
 Z('ciudad','La ciudad','Die Stadt','ciudad');
 ground(1200,-7,130,110,0xdcd6c8);rect(1200,22,124,7,0x7a7f8c,0.03);for(let x=1142;x<1260;x+=5)rect(x,22,2.2,0.22,C.white,0.035);
 rect(1200,14.2,124,8,0xece6da,0.025);rect(1200,28.1,124,2.6,0xece6da,0.025);
 D('rails',1200,40.6,{mo:{l:124}});O('halt',1200,35.5,'la estación',{travel:'train',mo:{t:'ESTACIÓN CENTRAL'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 O('cartel',1192,31,'el plano,el mapa',{rect:[2,0.3],h:2.6});
 O('car',1182,20.6,'el atasco,el tráfico',{ry:PI/2,rect:[1.9,3.5],h:2,mo:{c:0xe8394a}});
 [[1146,20.6],[1154,20.6],[1162,20.6],[1170,20.6],[1214,20.6],[1222,20.6],[1238,20.6],[1150,23.6],[1158,23.6],[1174,23.6],[1186,23.6],[1218,23.6],[1230,23.6],[1246,23.6]].forEach(([x,z],i)=>D('car',x,z,{ry:z<22?PI/2:-PI/2,rect:[1.9,3.5],mo:{c:[0x7fb2ff,0xffd54f,0x8fd36a,0xffffff,0xff9f40][i%5]}}));
 O('crosswalk',1200,22,'el peatón,el paso de peatones',{r:2.6,solid:false,h:0.6});
 O('semaforo',1203.8,18.4,'el cruce,el semáforo',{r:0.25,h:3.9,semaforo:true});D('semaforo',1196.2,25.7,{r:0.25,semaforo:true,ry:PI});
 O('post',1212,17.4,'la avenida',{mo:{t:'AVENIDA DEL RÍO',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 O('post',1186,16.8,'el barrio',{mo:{t:'BARRIO DEL RÍO',bg:'#e8a33a',fg:'#ffffff'},r:0.2,h:2.6});
 O('none',1224,14.2,'la acera',{r:1,solid:false,h:0.8});
 [[1144,17],[1160,17],[1228,17],[1252,17],[1170,-24],[1230,-4]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 [[1156,16.6],[1236,16.6],[1244,16.6]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:0x5fb87a}}));
 // Häuserzeile Süd (Eingänge zur Allee)
 O('building',1148,6,'el edificio',{mo:{w:10,d:8,h:10,wall:0xf3e6d0,roof:0xb0644a,sign:'Nº 12',door:0x2f8a6a},rect:[10,8],h:11,front:true});doors('piso',1148,10);
 Z('super','El supermercado','Der Supermarkt','super');
 O('building',1162,6,'el supermercado',{mo:{w:11,d:8,h:5,wall:0xfdfdf8,roof:0x8a8f9a,sign:'SUPERMERCADO',awning:0x3f8e6a,pots:false},rect:[11,8],h:6.6,front:true});doors('super',1162,10);
 Z('banco','El banco','Die Bank','banco');
 O('building',1176,6,'el banco',{mo:{w:9,d:8,h:6,wall:0xdfe7ee,roof:0x5a6d8e,sign:'BANCO DEL RÍO',door:0x3f5e9e,pots:false},rect:[9,8],h:7.4,front:true});doors('banco',1176,10);
 Z('ayto','El ayuntamiento','Das Rathaus','ayto');
 O('townhall',1196,3,'el ayuntamiento',{rect:[12,8],h:13,front:true});doors('ayto',1196,7);
 Z('libreria','La librería','Die Buchhandlung','libreria');
 O('building',1216,6,'la librería',{mo:{w:10,d:8,h:5,wall:0xfff4e0,roof:0xd9774f,sign:'LIBRERÍA EL ASTEROIDE',awning:0x2f6fd6},rect:[10,8],h:6.6,front:true});doors('libreria',1216,10);
 O('display',1212.4,10.7,'el escaparate',{r:0.6,solid:false,h:1.9});
 Z('ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa');
 O('building',1231,6,'la tienda de ropa',{mo:{w:9,d:8,h:5,wall:0xfdf0f4,roof:0xb85a8a,sign:'MODA',awning:0xff9fc9,pots:false},rect:[9,8],h:6.6,front:true});doors('ropa',1231,10);
 Z('salud','El centro de salud','Das Gesundheitszentrum','salud');
 O('building',1246,6,'el centro de salud',{mo:{w:10,d:8,h:6,wall:0xe8f4ee,roof:0x3f8e6a,sign:'CENTRO DE SALUD',cross:true,pots:false},rect:[10,8],h:7.4,front:true});doors('salud',1246,10);
 // Häuserzeile Nord (zum Platz)
 Z('gym','El gimnasio','Das Fitnessstudio','gym');
 O('building',1150,-30,'el gimnasio',{mo:{w:10,d:8,h:5,wall:0xf0f2f6,roof:0x5a6070,sign:'GIMNASIO',awning:0xe8394a,pots:false},rect:[10,8],h:6.6,front:true});doors('gym',1150,-26);
 Z('comisaria','La comisaría','Die Polizeiwache','comisaria');
 O('building',1166,-30,'la comisaría,la policía',{mo:{w:10,d:8,h:6,wall:0xe6ecf4,roof:0x2f3e6a,sign:'POLICÍA',signbg:'#2f3e6a',signfg:'#ffffff',door:0x2f3e6a,pots:false},rect:[10,8],h:7.4,front:true});doors('comisaria',1166,-26);
 Z('radio','La radio','Das Radio','radio');
 O('building',1182,-30,'la emisora',{mo:{w:9,d:8,h:5,wall:0xfff0d8,roof:0xe8a33a,sign:'RADIO BARRIO',awning:0xe8394a,pots:false},rect:[9,8],h:6.6,front:true});doors('radio',1182,-26);
 Z('metro','El metro','Die U-Bahn','metro');
 O('metroent',1199,-23,'el metro',{rect:[3,4],solid:false,h:3.8});doors('metro',1199,-21);
 Z('civico','El centro cívico','Das Bürgerzentrum','civico');
 O('building',1214,-30,'el centro cívico',{mo:{w:10,d:8,h:5,wall:0xf4efe2,roof:0x8a6a44,sign:'CENTRO CÍVICO',pots:true},rect:[10,8],h:6.6,front:true});doors('civico',1214,-26);
 // Platz + Bücherfest
 Z('fiesta','La fiesta del libro','Das Bücherfest','ciudad');
 O('portada',1185,2,'la entrada',{mo:{s:0.42,t:'FIESTA DEL LIBRO'},r:0.6,solid:false,h:3.4});
 O('post',1182,-2,'organizar,el evento',{mo:{t:'FIESTA DEL LIBRO · SÁBADO',bg:'#2f6fd6',fg:'#ffffff'},r:0.2,h:2.6});
 O('tablao',1166,-15,'el escenario',{solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=1162+i*2,z=-8.6+r*1.6;D('chair',x,z,{ry:PI,r:0.25});if((i+r)%2===0)D('passenger',x,z,{ry:PI,y:0.12,mo:{look:{ears:['cat','dog','bear','rabbit','none'][i],skin:[0xffe0c8,0xc48a5a,0xb8bcc6,0xf6f0ea,0xe8b88f][(i+r)%5],shirt:[0xe8394a,0x5ab0ea,0xffd54f,0x8fd36a][(i+r)%4],pants:0x4a4a6a}}})}
 O('none',1166,-6,'el público',{r:1.2,solid:false,h:1.6});
 O('stall',1196,-14,'el evento,el libro',{mo:{c:0x2f6fd6},rect:[2.6,1.2],h:2.8});D('stall',1206,-14,{mo:{c:0xe8394a},rect:[2.6,1.2]});D('bookstack',1196.3,-14,{y:0.96});D('bookstack',1205.6,-14,{y:0.96});
 D('table',1186,-8.6,{mo:{sq:true,w:1.6,d:0.8},rect:[1.6,0.8]});D('bookstack',1185.6,-8.6,{y:0.8});D('bookstack',1186.4,-8.5,{y:0.8});
 D('lanterns',1186,-3,{mo:{l:20}});
 // Flusspark (Vorbild Jardín del Turia)
 Z('rio','El parque del río','Der Flusspark','ciudad');
 rect(1240,-33,38,50,0x9fd07a,0.02);rect(1251,-33,7,50,0x5ab0ea,0.04);rect(1247.2,-33,0.6,50,0xd9d2c4,0.05);rect(1254.8,-33,0.6,50,0xd9d2c4,0.05);rect(1243,-34,2,44,0xc9584a,0.03);
 O('post',1230,-11.5,'el medio ambiente,el río',{mo:{t:'PARQUE DEL RÍO',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 O('bottles',1250.5,-24,'la contaminación',{y:0.04,r:0.6,solid:false,h:0.9,mo:{n:4}});
 O('container',1230.5,-20,'el contenedor,el plástico',{mo:{c:0xffd54f,t:'PLÁSTICO'},rect:[1.6,1.1],h:1.9});
 O('container',1232.4,-20,'el vidrio',{mo:{c:0x3f8e6a,t:'VIDRIO'},rect:[1.6,1.1],h:1.9});
 O('container',1234.3,-20,'reciclar,el cartón,el papel',{mo:{c:0x2f6fd6,t:'PAPEL'},rect:[1.6,1.1],h:1.9});
 O('container',1236.2,-20,'la basura',{mo:{c:0x8a8f9a,t:'RESTO'},rect:[1.6,1.1],h:1.9});
 O('solarlamp',1239.6,-26,'la energía,sostenible',{r:0.3,h:3.9,lamp:true});
 O('bike',1243,-36,'el carril bici,la bicicleta',{r:0.5,h:1.4});
 O('post',1229,-36,'el cambio climático',{mo:{t:'¡ACTÚA POR EL CLIMA!',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 [[1229,-16],[1229,-44],[1236,-50],[1232,-26],[1238,-40],[1257,-20],[1257,-46],[1237,-14],[1229,-54]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:[C.leaf,0x7ccf6e,0x5fb87a][Math.abs(Math.round(x+z))%3]}}));
 [[1234,-44],[1234,-32]].forEach(([x,z])=>D('bench',x,z,{ry:PI/2,rect:[0.6,1.8]}));
 Z('barrio','Mi barrio','Mein Viertel','ciudad');
 D('bridge',1251,-40,{});O('none',1251,-41.2,'el hogar',{r:0.8,solid:false,h:1.8});
 // ===== Innenräume =====
 // Wohnung (auch Umzug und Abendessen)
 Z('piso','Mi piso','Meine Wohnung','piso');let x=room('piso',0xfff4e6,0xc99a6a);
 O('liftdoor',x-6.85,298.6,'el ascensor',{ry:PI/2,r:0.6,solid:false,h:2.7});
 O('radiator',x+6.8,298.8,'la calefacción',{ry:-PI/2,r:0.3,solid:false,h:1.1});
 O('door2',x-2.4,295.12,'el compañero de piso',{mo:{t:'LEO'},r:0.5,solid:false,h:2.4});
 O('window',x+4.4,295.22,'luminoso',{y:1.7,r:0.6,solid:false,h:2.6});
 O('wardrobe',x+6,296,'amueblado,el armario',{rect:[1.4,0.6],h:2.4});
 O('sofa',x-4,301.8,'el salón,el piso',{rect:[2.2,0.9],h:1.2});
 D('table',x+2,299.4,{mo:{sq:true,w:1.6,d:1},rect:[1.6,1]});[[x+1.4,300.2],[x+2.6,300.2]].forEach(([a,b])=>D('chair',a,b,{ry:PI,r:0.25}));
 O('papers',x+1.5,299.25,'el contrato',{y:0.8,r:0.12,solid:false,h:1.3});O('pencil',x+2.1,299.5,'firmar',{y:0.82,r:0.1,solid:false,h:1.2});O('letter',x+2.6,299.2,'la fianza,el alquiler',{y:0.8,r:0.12,solid:false,h:1.2});
 Z('mudanza','La mudanza','Der Umzug','piso');
 O('cardbox',x-4.8,297.4,'la caja de cartón,la mudanza',{r:0.45,h:1.1});D('cardbox',x-5.4,298.4,{r:0.35,mo:{s:0.8}});D('cardbox',x-4.8,297.4,{y:0.5,mo:{s:0.8}});
 O('cardbox',x+3.6,303.2,'pesado',{mo:{books:true},r:0.45,h:1.2});
 O('flatpack',x-0.8,302.6,'el mueble,montar,las instrucciones',{r:0.7,h:0.8});
 O('screwdriver',x+0.5,303.3,'el destornillador',{r:0.12,solid:false,h:0.6});
 O('painting',x,295.25,'colgar,el cuadro',{y:1.8,mo:{draw:(c,W,H)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,W,H);c.strokeStyle='#4a3a2c';c.lineWidth=5;c.beginPath();c.moveTo(W*0.1,H*0.75);c.bezierCurveTo(W*0.3,H*0.72,W*0.32,H*0.25,W*0.5,H*0.24);c.bezierCurveTo(W*0.68,H*0.25,W*0.7,H*0.72,W*0.9,H*0.75);c.closePath();c.fillStyle='#b98a5a';c.fill();c.stroke()}},r:0.5,solid:false,h:2.6});
 O('lamp',x-5.6,296.6,'la bombilla,la lámpara',{r:0.25,h:2.1});
 O('socket',x+5.8,295.17,'el enchufe',{y:0.35,r:0.15,solid:false,h:0.7});
 Z('cena','La cena','Das Abendessen','piso');
 O('tortilla',x+1.7,299.65,'la cena',{y:0.8,r:0.12,solid:false,h:1.2});O('glass',x+2.4,299.75,'el brindis,¡Salud!',{y:0.8,mo:{fill:0xb83a5a},r:0.1,solid:false,h:1.2});
 O('fridge',x+6.3,302.6,'invitar,la nevera',{ry:-PI/2,rect:[0.85,0.7],h:2.2});
 O('passenger',x+3.1,300.5,'el invitado',{ry:PI*0.85,mo:{look:{ears:'dog',skin:0xd9a066,shirt:0xffd54f,pants:0x3d3d4c}},r:0.1,solid:false,h:1.5});D('passenger',x+0.9,300.5,{ry:-PI*0.85,mo:{look:{ears:'none',skin:0xe8b88f,hair:0x1a1420,long:true,shirt:0xff9fc9,pants:0x4f6fa8}}});
 D('shelf',x-5.2,295.4,{mo:{w:2,h:1.6},rect:[2,0.4]});O('frame',x-5.2,295.55,'el recuerdo',{y:1.2,r:0.15,solid:false,h:1.8});
 // Supermarkt
 Z('super','El supermercado','Der Supermarkt','super');x=room('super',0xf6f8f2,0xd9dcd2);
 O('goods',x-4,295.8,'la sección,la fruta',{mo:{t:'FRUTA Y VERDURA',cols:[0xe8394a,0xffa040,0x8fd36a,0xffd54f]},rect:[3,0.6],h:2.6});
 O('goods',x,295.8,'la marca,el café',{mo:{t:'CAFÉ',bg:'#8a5a3a',cols:[0x8a5a3a,0xe8a33a,0x2a2e3a,0xc9a26a]},rect:[3,0.6],h:2.6});
 O('goods',x+3.6,295.8,'el producto',{mo:{t:'DESAYUNO',bg:'#e8a33a'},rect:[3,0.6],h:2.6});
 O('poster',x-0.2,295.25,'la oferta',{y:2.9,mo:{w:2,h:0.6,...P(['¡OFERTA 2×1!'],'#e8394a','#ffffff')},r:0.4,solid:false,h:3.4});
 D('counter',x-6.1,299.4,{ry:PI/2,mo:{w:1.6},rect:[1.6,0.7]});O('milk',x-6.1,299.2,'la fecha de caducidad,la leche',{y:0.96,r:0.12,solid:false,h:1.4});
 O('freezer',x+5.6,298.6,'congelado',{ry:-PI/2,rect:[2.2,0.9],h:1.8});
 O('cart',x-3,302.4,'el carro',{ry:0.3,r:0.5,h:1.4});
 D('shopcounter',x+4,301.2,{mo:{w:2.2,c:0x3f8e6a},rect:[2.2,0.8]});O('register',x+4.6,301.2,'el tique,pagar',{y:1.08,r:0.2,solid:false,h:1.6});O('bag',x+3.3,301.25,'la bolsa',{y:1.08,r:0.15,solid:false,h:1.6});
 O('standing',x+2,302.6,'la cola',{ry:PI*0.6,mo:{look:{ears:'bear',skin:0xb8bcc6,shirt:0x8a5ad6,pants:0x4a4a6a}},r:0.35,h:1.9});D('standing',x+1.2,303.3,{ry:PI*0.6,mo:{look:{ears:'cat',skin:0xffe0c8,shirt:0x5ab0ea,pants:0x3d3d4c}},r:0.35});
 // Rathaus
 Z('ayto','El ayuntamiento','Das Rathaus','ayto');x=room('ayto',0xf2efe6,0xb8a98a);
 D('desk',x,298.2,{rect:[1.4,0.75]});D('computer',x-0.3,298.0,{y:0.8});
 O('passport',x+0.15,298.55,'el pasaporte,el documento',{y:0.8,r:0.1,solid:false,h:1.3});O('pencil',x-0.35,298.6,'la firma',{y:0.81,r:0.1,solid:false,h:1.2});O('certificate',x+0.5,298.45,'el certificado',{y:0.8,r:0.1,solid:false,h:1.3});
 O('ticketm',x+5.8,302.4,'la cita previa',{r:0.35,h:1.7});
 O('post',x-5,302.6,'el trámite',{mo:{t:'TRÁMITES →',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 D('table',x-3.5,299.6,{mo:{sq:true,w:1.2,d:0.7},rect:[1.2,0.7]});O('papers',x-3.7,299.6,'el formulario',{y:0.8,r:0.12,solid:false,h:1.3});O('pencil',x-3.2,299.7,'rellenar',{y:0.81,r:0.1,solid:false,h:1.2});
 O('poster',x+3.5,295.25,'el plazo',{y:1.8,mo:{w:1.6,h:0.9,...P(['PLAZO:','3 MESES'],'#fffaf0','#b83a3a')},r:0.4,solid:false,h:2.6});
 O('folders',x-6,296.2,'la burocracia',{r:0.4,h:2.1});
 [[x-1.5,302.2],[x-0.7,302.2],[x+0.1,302.2],[x+0.9,302.2]].forEach(([a,b])=>D('chair',a,b,{ry:PI,r:0.25}));
 // Bank
 Z('banco','El banco','Die Bank','banco');x=room('banco',0xe8eef6,0xcfd6de);
 D('desk',x-2,298.2,{rect:[1.4,0.75]});O('computer',x-2.3,298.0,'la transferencia',{y:0.8,r:0.2,solid:false,h:1.5});
 O('keypad',x-1.55,298.6,'la contraseña',{y:0.8,r:0.1,solid:false,h:1.2});O('card',x-2.5,298.6,'la tarjeta',{y:0.8,r:0.1,solid:false,h:1.2});
 O('atm',x+6.6,298.2,'el cajero automático,sacar dinero,ingresar',{ry:-PI/2,rect:[0.9,0.7],h:2.3});
 D('table',x-5.4,299.8,{mo:{sq:true,w:1.2,d:0.7},rect:[1.2,0.7]});O('piggy',x-5.7,299.8,'ahorrar,el sueldo',{y:0.8,r:0.15,solid:false,h:1.3});O('papers',x-5.1,299.8,'gastar',{y:0.8,r:0.12,solid:false,h:1.2});
 O('poster',x+1.5,295.25,'la cuenta bancaria',{y:1.8,mo:{w:2,h:0.9,...P(['CUENTA JOVEN','0 € comisiones'],'#3f5e9e','#ffffff')},r:0.5,solid:false,h:2.6});
 O('poster',x+4.2,295.25,'el préstamo,la comisión',{y:1.8,mo:{w:1.6,h:0.9,...P(['PRÉSTAMOS','para tu piso'],'#fffaf0','#3f5e9e')},r:0.4,solid:false,h:2.6});
 // Buchhandlung (auch erster Arbeitstag + schlechte Nachrichten)
 Z('libreria','La librería','Die Buchhandlung','libreria');x=room('libreria',0xfff4e0,0xb98a5a);
 D('shelf',x-5,295.4,{mo:{w:2.6,h:2.4},rect:[2.6,0.4]});D('shelf',x-1,295.4,{mo:{w:2.6,h:2.4},rect:[2.6,0.4]});O('shelf',x+2.8,295.4,'la estantería,el libro',{mo:{w:2.6,h:2.4},rect:[2.6,0.4],h:2.6});
 D('shopcounter',x+4.6,298.8,{mo:{w:2.4,c:0xb98a5a},rect:[2.4,0.8]});D('register',x+5.2,298.8,{y:1.04});
 O('papers',x+3.8,298.85,'el currículum',{y:1.08,r:0.12,solid:false,h:1.6});
 O('poster',x-6.8,302,'el puesto de trabajo,a tiempo parcial',{ry:PI/2,y:1.6,mo:{w:1,h:1.3,...P(['SE BUSCA','LIBRERO/A','tiempo parcial'],'#fffaf0','#2f6fd6')},r:0.4,solid:false,h:2.4});
 O('poster',x+6.8,301.6,'la jornada,el horario',{ry:-PI/2,y:1.6,mo:{w:1,h:0.8,...P(['HORARIO','10 – 14 h'],'#2f6fd6','#ffffff')},r:0.4,solid:false,h:2.4});
 Z('trabajo','El primer día','Der erste Arbeitstag','libreria');
 D('table',x-0.5,300.4,{mo:{sq:true,w:1.8,d:1},rect:[1.8,1]});O('bookstack',x-0.9,300.4,'la novedad',{y:0.8,r:0.2,solid:false,h:1.4});
 O('cardbox',x+5.9,302.4,'el pedido',{mo:{books:true},r:0.45,h:1.2});
 O('book',x-1,295.7,'equivocarse',{y:1.22,mo:{c:0xe8394a},r:0.3,solid:false,h:1.8});
 D('table',x-5.2,299.6,{mo:{sq:true,w:0.8,d:0.6},rect:[0.8,0.6]});D('chair',x-5.9,299.6,{ry:PI/2,r:0.25});O('cup',x-5.2,299.6,'el descanso',{y:0.8,r:0.1,solid:false,h:1.3});
 Z('noticias','Malas noticias','Schlechte Nachrichten','libreria');
 O('letter',x+4.4,298.85,'el aumento',{y:1.06,r:0.12,solid:false,h:1.6});
 D('desk',x+5.6,296.4,{rect:[1.4,0.75]});O('papers',x+5.2,296.55,'los gastos,los ingresos,la deuda',{y:0.8,r:0.12,solid:false,h:1.3});O('calc',x+5.9,296.55,'el presupuesto,el beneficio',{y:0.8,r:0.1,solid:false,h:1.3});
 O('papers',x-0.1,300.45,'la crisis,el periódico',{y:0.8,r:0.12,solid:false,h:1.3});
 O('post',x+2.6,302.8,'el cierre',{mo:{t:'¿CIERRE?',bg:'#b83a3a',fg:'#ffffff'},r:0.2,h:2.6});
 // Metro
 Z('metro','El metro','Die U-Bahn','metro');x=room('metro',0xdfe7ee,0x9aa0ae);
 O('metrocar',x,295.6,'el vagón',{rect:[13,1.4],h:3});rect(x,296.75,14,0.35,0xffd24a,0.01);
 O('none',x,296.9,'la puerta,subir',{door:{to:[1236,-16,PI]},r:0.6,solid:false,h:2.3,tag:'metro-tren'});
 [x-2,x,x+2].forEach((a,i)=>i===1?O('turnstile',a,300.6,'el torno',{r:0.3,h:1.4}):D('turnstile',a,300.6,{r:0.3}));
 O('ticketm',x-5.6,302.6,'la máquina,el abono,recargar',{r:0.35,h:1.7});
 O('escalator',x+5.6,302,'la escalera mecánica',{rect:[1.4,3.4],h:2.2});
 O('poster',x-6.8,298.8,'la línea,la dirección,el transbordo',{ry:PI/2,y:1.6,mo:{w:1.8,h:1.1,draw:(c,W,H)=>{c.fillStyle='#ffffff';c.fillRect(0,0,W,H);[['#e8394a',0.3],['#2f6fd6',0.65]].forEach(([col,y])=>{c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(W*0.08,H*y);c.lineTo(W*0.92,H*(1-y));c.stroke()});
   [[0.2,0.38],[0.5,0.5],[0.8,0.62]].forEach(([a,b])=>{c.fillStyle='#fff';c.strokeStyle='#2a2e3a';c.lineWidth=4;c.beginPath();c.arc(W*a,H*b,9,0,7);c.fill();c.stroke()});c.fillStyle='#2a2e3a';c.font='700 18px Nunito, sans-serif';c.fillText('L1 → RÍO',12,22)}},r:0.4,solid:false,h:2.4});
 O('standing',x+2.6,298.2,'la hora punta,empujar',{mo:{look:{ears:'bear',skin:0xb8bcc6,shirt:0x2f3e6a,pants:0x4a4a6a}},r:0.35,h:1.9});
 [[x+3.5,298.5,'cat',0xe8394a],[x-1.5,298.2,'none',0xffd54f],[x-3.3,298.4,'rabbit',0x8fd36a],[x+0.9,297.9,'dog',0xff9fc9]].forEach(([a,b,e,s])=>D('standing',a,b,{ry:PI,mo:{look:{ears:e,skin:0xffe0c8,shirt:s,pants:0x3d3d4c}},r:0.35}));
 // Gesundheitszentrum
 Z('salud','El centro de salud','Das Gesundheitszentrum','salud');x=room('salud',0xeef6f2,0xdde6e2);
 D('shopcounter',x-5,298.6,{mo:{w:2,c:0xdfe7ee},rect:[2,0.8]});O('card',x-4.6,298.6,'la tarjeta sanitaria',{y:1.08,mo:{c:0x3f8e6a},r:0.12,solid:false,h:1.6});
 O('poster',x-1.5,295.25,'la cita,la consulta',{y:2.2,mo:{w:1.8,h:0.7,...P(['CONSULTA 3 · 9:15'],'#2a2e3a','#9fe6a0')},r:0.4,solid:false,h:2.8});
 O('chair',x-5,302.2,'la sala de espera',{ry:PI,r:0.25,h:1.3});[x-4.2,x-3.4,x-2.6].forEach(a=>D('chair',a,302.2,{ry:PI,r:0.25}));D('plant',x-6.2,302.4,{r:0.25});
 D('desk',x+4.5,298.4,{rect:[1.4,0.75]});O('thermo',x+4,298.8,'la fiebre,el termómetro',{y:0.8,r:0.1,solid:false,h:1.2});O('papers',x+4.9,298.8,'recetar,la receta',{y:0.8,r:0.12,solid:false,h:1.2});O('syrup',x+5.4,298.6,'el jarabe',{y:0.8,r:0.1,solid:false,h:1.3});
 O('poster',x+6.8,301,'el síntoma',{ry:-PI/2,y:1.6,mo:{w:1.1,h:1.3,draw:(c,W,H)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,W,H);c.strokeStyle='#3f8e6a';c.lineWidth=5;c.beginPath();c.arc(W/2,H*0.2,H*0.09,0,7);c.stroke();c.beginPath();c.moveTo(W/2,H*0.3);c.lineTo(W/2,H*0.62);c.moveTo(W*0.3,H*0.4);c.lineTo(W*0.7,H*0.4);c.moveTo(W/2,H*0.62);c.lineTo(W*0.35,H*0.88);c.moveTo(W/2,H*0.62);c.lineTo(W*0.65,H*0.88);c.stroke();c.fillStyle='#e8394a';c.fillText('SÍNTOMAS',W*0.27,H*0.97)}},r:0.4,solid:false,h:2.4});
 // Kleidung
 Z('ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa');x=room('ropa',0xfdf0f4,0xe6d6c6);
 D('shopcounter',x-4.4,298.2,{mo:{w:2,c:0xff9fc9},rect:[2,0.8]});O('bag',x-3.9,298.2,'devolver',{y:1.08,r:0.15,solid:false,h:1.7});
 O('rail',x+0.8,296.4,'el abrigo',{mo:{cols:[0x5a4a3a,0x2f3e5a,0x8a3a3a,0x3f5e3e]},rect:[2.4,0.6],h:2.2});
 O('rail',x+4.2,296.4,'la chaqueta',{mo:{cols:[0xe8a33a,0x5ab0ea,0x2a2e3a]},rect:[2.4,0.6],h:2.2});
 O('foldtable',x+0.4,300.4,'el jersey',{rect:[1.6,0.9],h:1.3});O('foldtable',x+3.4,300.4,'los vaqueros',{mo:{cols:[0x3f5e9e,0x2f3e6a,0x6fa8e0]},rect:[1.6,0.9],h:1.3});
 O('fitting',x+5.8,302.6,'el probador,probarse',{ry:-PI/2,rect:[1.4,1.4],h:2.6});
 O('mirror',x-6.85,301,'quedar bien,el espejo',{ry:PI/2,y:1.4,r:0.4,solid:false,h:2.2});
 O('poster',x-2,295.25,'las rebajas,el descuento',{y:2,mo:{w:2,h:0.8,...P(['REBAJAS','-30 %'],'#e8394a','#ffffff')},r:0.4,solid:false,h:2.6});
 O('poster',x-6.85,298,'la talla',{ry:PI/2,y:1.7,mo:{w:0.9,h:0.5,...P(['S · M · L · XL'],'#fffaf0','#b85a8a')},r:0.3,solid:false,h:2.3});
 // Fitnessstudio
 Z('gym','El gimnasio','Das Fitnessstudio','gym');x=room('gym',0xf0f2f6,0x5a6070);
 O('treadmill',x-4,297,'entrenar,correr',{rect:[0.8,1.8],h:1.7});D('treadmill',x-2.6,297,{rect:[0.8,1.8]});
 O('weights',x+5.4,297,'el esfuerzo',{rect:[1.4,0.4],h:1.2});
 O('rug',x-1.6,301.6,'estirar',{mo:{c:0x5ab0ea,r:0.9},r:0.7,solid:false,h:0.6});
 O('standing',x+1.2,296.6,'la espalda,el hombro,la rodilla,la pierna,el cuerpo',{mo:{look:{ears:'none',skin:0xd9cfbf,hair:0xd9cfbf,shirt:0xd9cfbf,pants:0xd9cfbf}},r:0.35,h:2.1});
 O('bottles',x-5.8,300.6,'sudar,el agua',{mo:{n:2,full:true},r:0.2,solid:false,h:0.9});
 O('poster',x+3.2,295.25,'la salud,estar en forma',{y:1.8,mo:{w:1.8,h:0.9,...P(['EN FORMA','SALUD = VIDA'],'#e8394a','#ffffff')},r:0.4,solid:false,h:2.6});
 // Polizeiwache
 Z('comisaria','La comisaría','Die Polizeiwache','comisaria');x=room('comisaria',0xe6ecf4,0xa8b0bc);
 D('shopcounter',x,298.2,{mo:{w:3,c:0x3f5e9e},rect:[3,0.8]});O('papers',x-0.7,298.2,'la denuncia',{y:1.08,r:0.12,solid:false,h:1.6});O('wallet',x+0.8,298.2,'la cartera',{y:1.08,r:0.12,solid:false,h:1.6});
 O('poster',x-4,295.25,'el ladrón,describir',{y:1.8,mo:{w:1,h:1.2,draw:(c,W,H)=>{c.fillStyle='#fff6e0';c.fillRect(0,0,W,H);c.fillStyle='#e8394a';c.fillRect(W*0.3,H*0.18,W*0.4,H*0.1);c.fillStyle='#4a3a2c';c.beginPath();c.arc(W/2,H*0.42,H*0.14,0,7);c.fill();c.fillRect(W*0.32,H*0.58,W*0.36,H*0.28);c.font='700 20px Nunito, sans-serif';c.textAlign='center';c.fillText('¿LO HAS VISTO?',W/2,H*0.96)}},r:0.4,solid:false,h:2.6});
 O('poster',x,295.25,'la policía',{y:2.6,mo:{w:2.4,h:0.5,...P(['POLICÍA'],'#2f3e6a','#ffffff')},r:0.4,solid:false,h:3.2});
 D('desk',x+4.6,298,{rect:[1.4,0.75]});O('computer',x+4.4,297.8,'la pista,sospechar',{y:0.8,r:0.2,solid:false,h:1.5});D('chair',x-4.2,302.4,{ry:PI,r:0.25});
 // Radio
 Z('radio','La radio','Das Radio','radio');x=room('radio',0x4a4f66,0x5a5f6e);
 D('table',x+1,298.6,{mo:{sq:true,w:2.6,d:1,c:0x2a2e3a},rect:[2.6,1]});O('mic',x+0.3,298.8,'el micrófono',{y:0.8,r:0.12,solid:false,h:1.4});D('mic',x+1.8,298.6,{y:0.8});
 O('phone',x-0.1,298.5,'el oyente,el teléfono',{y:0.8,r:0.12,solid:false,h:1.3});
 O('onair',x,295.25,'la emisora',{y:2.4,r:0.5,solid:false,h:2.9});
 O('poster',x+4.6,295.25,'la campaña',{y:1.7,mo:{w:1.8,h:1,...P(['SALVEMOS','EL ASTEROIDE'],'#ffd54f','#2a2e3a')},r:0.4,solid:false,h:2.5});
 D('table',x-4.5,299.4,{mo:{sq:true,w:1,d:0.7},rect:[1,0.7]});O('computer',x-4.5,299.3,'las redes sociales',{y:0.8,r:0.2,solid:false,h:1.5});
 D('table',x+5.2,301,{mo:{sq:true,w:1,d:0.7},rect:[1,0.7]});O('papers',x+5.2,301,'el artículo,el titular,publicar,el periódico',{y:0.8,r:0.12,solid:false,h:1.3});
 O('poster',x-6.85,301.8,'el anuncio',{ry:PI/2,y:1.6,mo:{w:1,h:0.7,...P(['ANUNCIO','GRATIS'],'#fffaf0','#e8394a')},r:0.3,solid:false,h:2.3});
 // Bürgerzentrum
 Z('civico','El centro cívico','Das Bürgerzentrum','civico');x=room('civico',0xf4efe2,0xc9b48a);
 D('table',x,297.6,{mo:{sq:true,w:2.4,d:0.9},rect:[2.4,0.9]});O('papers',x-0.6,297.7,'la propuesta',{y:0.8,r:0.12,solid:false,h:1.3});
 O('board2',x-4.2,295.3,'la ventaja,el inconveniente',{y:1.7,r:0.6,solid:false,h:2.7});
 O('ballot',x+4.6,298.4,'votar',{r:0.45,h:1.5});
 O('poster',x+4.2,295.25,'la mayoría',{y:2.1,mo:{w:1.6,h:0.8,...P(['SÍ 42','NO 9'],'#fffaf0','#3f8e6a')},r:0.4,solid:false,h:2.7});
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){const a=x-2.4+i*1.2,b=300.6+r*1.5;D('chair',a,b,{ry:PI,r:0.25});if((i*3+r)%3!==0)D('passenger',a,b,{ry:PI,y:0.12,mo:{look:{ears:['cat','dog','bear','rabbit','sheep'][i],skin:[0xffe0c8,0xc48a5a,0xb8bcc6,0xf6f0ea,0xe8b88f][(i+r)%5],shirt:[0xe8394a,0x5ab0ea,0xffd54f,0x8fd36a][(i+r)%4],pants:0x4a4a6a}}})}
 O('standing',x-5.6,301,'discutir',{ry:PI/2,mo:{look:{ears:'dog',skin:0xd9a066,shirt:0xe8394a,pants:0x4a4a6a}},r:0.35,h:1.9});D('standing',x-4.6,301.3,{ry:-PI/2,mo:{look:{ears:'cat',skin:0xf6f0ea,shirt:0x5ab0ea,pants:0x3d3d4c}},r:0.35});
}
