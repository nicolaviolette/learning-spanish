// ===== Erweiterung: Küste, Feria, Sierra Nevada, Schule, Tapas-Bar, Zug =====
// ---------- Modelle ----------
Object.assign(MD,{
 sea:o=>{const g=grp();const m=part(g,'p',[o.w||320,o.d||220],0x3fa9e0,[0,0.02,0],[-PI/2,0,0]);m.castShadow=false;
  const f=grp();f.name='wave';g.add(f);const fm=part(f,'p',[o.w||320,1.2],0xeaf8ff,[0,0.04,(o.d||220)/2-0.6],[-PI/2,0,0],null,{transparent:true,opacity:0.8});fm.castShadow=false;return g},
 lifeguard:()=>{const g=grp();[[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5]].forEach(([x,z])=>part(g,'b',[0.1,2.2,0.1],C.white,[x,1.1,z]));part(g,'b',[1.3,0.12,1.3],0xe85a4a,[0,2.2,0]);
  part(g,'b',[1.1,0.6,0.1],0xe85a4a,[0,2.55,-0.6]);for(let i=0;i<5;i++)part(g,'b',[0.8,0.06,0.08],C.white,[0,0.4+i*0.4,0.62]);return g},
 flag:o=>{const g=grp();part(g,'c',[0.04,0.04,3,6],C.white,[0,1.5,0]);const f=part(g,'b',[0.9,0.55,0.03],o.c||0xe8394a,[0.47,2.7,0]);f.name='flagcloth';return g},
 shell:o=>{const g=grp();part(g,'h',[0.16,PI/2],o.c||0xffd9c9,[0,0,0],null,[1,0.35,0.8]);for(let i=0;i<5;i++)part(g,'b',[0.012,0.05,0.25],0xf2b8a0,[-0.1+i*0.05,0.03,0],[0,(i-2)*0.15,0]);return g},
 sandcastle:()=>{const g=grp();part(g,'c',[0.7,0.8,0.35,10],0xe9cf96,[0,0.17,0]);[[-0.45,-0.45],[0.45,-0.45],[-0.45,0.45],[0.45,0.45]].forEach(([x,z])=>{part(g,'c',[0.16,0.2,0.55,8],0xe9cf96,[x,0.55,z]);part(g,'k',[0.18,0.2,8],0xe2c07f,[x,0.92,z])});
  part(g,'c',[0.25,0.3,0.7,8],0xe9cf96,[0,0.7,0]);part(g,'k',[0.28,0.3,8],0xe2c07f,[0,1.2,0]);part(g,'c',[0.01,0.01,0.4,4],C.woodD,[0,1.5,0]);part(g,'b',[0.18,0.1,0.01],0xe8394a,[0.09,1.65,0]);return g},
 gull:()=>{const g=grp();part(g,'c',[0.08,0.1,1.1,6],C.woodD,[0,0.55,0]);part(g,'s',[0.17,10,8],C.white,[0,1.25,0],null,[0.8,0.8,1.4]);part(g,'s',[0.11,10,8],C.white,[0,1.42,0.18]);
  part(g,'k',[0.03,0.12,6],0xffc23d,[0,1.41,0.33],[PI/2,0,0]);[-1,1].forEach(s=>part(g,'b',[0.08,0.08,0.35],0x9aa4b4,[s*0.15,1.28,-0.02],[0,0,s*0.3]));part(g,'s',[0.02],C.black,[0.06,1.46,0.25]);return g},
 beachtowel:o=>{const g=grp();for(let i=0;i<4;i++){const m=part(g,'b',[0.9,0.02,0.45],i%2?C.white:(o.c||0x5ab0ea),[0,0.01,-0.67+i*0.45]);m.castShadow=false}
  part(g,'b',[0.35,0.06,0.25],0xff6f8a,[0.15,0.04,-0.3]);return g},
 palm:o=>{const g=grp();for(let i=0;i<7;i++)part(g,'c',[0.17-i*0.01,0.2-i*0.01,0.75,8],0x9a7a5a,[Math.sin(i*0.2)*0.4,0.37+i*0.72,0],[0,0,-0.05]);
  for(let i=0;i<7;i++){const a=i/7*PI*2;part(g,'s',[0.6,8,6],0x4fae5b,[0.6+Math.cos(a)*0.9,5.1,Math.sin(a)*0.9],[0,-a,0.5],[1.6,0.12,0.4])}
  for(let i=0;i<3;i++)part(g,'s',[0.13,8,6],0x7a5a3a,[0.6+Math.cos(i*2)*0.25,4.8,Math.sin(i*2)*0.25]);return g},
 chiringuito:()=>{const g=grp();part(g,'b',[4,2.2,3],0xf6e7c8,[0,1.1,0]);part(g,'k',[3.4,1.6,4],0xd9b56a,[0,3.0,0],[0,PI/4,0]);part(g,'b',[4.2,1.0,0.7],0xc99a5a,[0,1.0,1.8]);
  sign(g,'CHIRINGUITO',2.6,0.5,'#2f6fd6','#ffffff',[0,2.0,1.52],null,0.6);return g},
 balcony:()=>{const g=grp();part(g,'c',[4.5,4.8,0.5,28],0xd9cfbf,[0,0.25,0]);for(let i=0;i<20;i++){const a=-PI*0.1+i/19*PI*1.2;part(g,'c',[0.07,0.07,1,6],C.white,[Math.cos(a)*4.3,0.95,-Math.sin(a)*4.3])}
  part(g,'t',[4.3,0.06,6,40,PI*1.2],C.white,[0,1.45,0],[PI/2,0,-PI*0.1]);return g},
 pier:o=>{const g=grp();const L=o.l||14;for(let i=0;i<L/0.6;i++)part(g,'b',[3,0.12,0.5],0xa87a50,[0,0.15,-L/2+i*0.6+0.3]);[-1.45,1.45].forEach(x=>{for(let i=0;i<=L/3;i++)part(g,'c',[0.12,0.12,1.2,8],0x7a5a3a,[x,0,-L/2+i*3])});return g},
 boat:o=>{const g=grp();const c=o.c||0x2f6fd6,s=o.s||1;part(g,'b',[1.3*s,0.55*s,3.2*s],c,[0,0.35*s,0]);part(g,'k',[0.75*s,1.2*s,4],c,[0,0.35*s,2.1*s],[PI/2,PI/4,0],[1,1,0.7]);
  part(g,'b',[1.36*s,0.12*s,3.3*s],C.white,[0,0.62*s,0]);part(g,'b',[1.1*s,0.08*s,2.9*s],C.wood,[0,0.5*s,0]);
  if(o.big){part(g,'b',[1.1*s,0.9*s,1.1*s],C.white,[0,1.1*s,-0.5*s]);part(g,'b',[1.12*s,0.3*s,0.9*s],0xbfe6ff,[0,1.2*s,-0.5*s]);part(g,'c',[0.05*s,0.05*s,2.8*s,6],C.white,[0,1.9*s,0.6*s]);part(g,'b',[0.9*s,0.4*s,0.02],0xe8394a,[0.45*s,3.0*s,0.6*s])}return g},
 net:()=>{const g=grp();for(let i=0;i<6;i++)part(g,'t',[0.35+i*0.05,0.035,5,14],0x3f8e6a,[Math.sin(i)*0.15,0.05+i*0.05,Math.cos(i)*0.12],[PI/2,0,i]);for(let i=0;i<4;i++)part(g,'s',[0.06,6,4],0xffa040,[Math.cos(i*1.6)*0.45,0.08,Math.sin(i*1.6)*0.45]);return g},
 anchor:()=>{const g=grp();part(g,'c',[0.06,0.06,1.2,8],0x5a6070,[0,0.15,0],[0,0,PI/2]);part(g,'t',[0.14,0.04,6,14],0x5a6070,[0.7,0.15,0],[PI/2,0,0]);
  part(g,'t',[0.4,0.06,6,16,PI],0x5a6070,[-0.45,0.15,0],[PI/2,0,PI/2]);part(g,'b',[0.6,0.08,0.08],0x5a6070,[0.45,0.15,0],[0,PI/2,0]);return g},
 raft:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'c',[0.16,0.16,2.2,8],0xa8845a,[-0.64+i*0.32,0.16,0],[PI/2,0,0]);[-0.7,0.7].forEach(z=>part(g,'t',[0.8,0.03,4,12],0xd9c08a,[0,0.2,z],[0,PI/2,0],[1,0.25,1]));
  part(g,'c',[0.04,0.04,1.6,6],C.woodD,[0,1,0]);part(g,'b',[0.02,0.8,0.7],0xf2ead8,[0.03,1.2,0.3]);return g},
 island:()=>{const g=grp();part(g,'s',[16,18,10],0xe9cf96,[0,-11,0],null,[1.4,1,1]);part(g,'s',[9,14,8],0x6fae5b,[2,-4.5,-2],null,[1.4,1,1]);return g},
 lighthouse:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'c',[1.55-i*0.13,1.68-i*0.13,1.6,20],i%2?0xe8394a:C.white,[0,0.8+i*1.6,0]);
  part(g,'c',[1.4,1.4,0.15,20],C.dark,[0,8.1,0]);part(g,'t',[1.35,0.05,6,24],C.dark,[0,8.6,0],[PI/2,0,0]);part(g,'c',[0.9,0.9,1.2,16],0xfff4b0,[0,8.8,0],null,null,{transparent:true,opacity:0.75,emissive:0x665a10});
  const b=grp();b.name='beam';b.position.y=8.8;g.add(b);const bm=new THREE.Mesh(new THREE.ConeGeometry(1.6,14,16,1,true),new THREE.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide}));bm.rotation.z=PI/2;bm.position.x=7;b.add(bm);
  part(g,'k',[1.1,1.1,16],0xe8394a,[0,9.95,0]);part(g,'b',[0.9,1.8,0.12],C.woodD,[0,0.9,1.6]);
  for(let i=0;i<8;i++){const a=i/8*PI*2;part(g,'d',[0.9+(i%3)*0.3],0x8f8a80,[Math.cos(a)*2.6,0.3,Math.sin(a)*2.6],[i,i*2,0])}return g},
 steps:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'b',[1.2,0.18,0.4],0xd9d2c4,[0,0.09+i*0.18,-i*0.38]);return g},
 compass:()=>{const g=grp();part(g,'c',[0.4,0.4,0.05,14],C.wood,[0,0.75,0]);part(g,'c',[0.05,0.05,0.75,6],C.woodD,[0,0.37,0]);part(g,'c',[0.14,0.14,0.04,18],C.gold,[0,0.8,0]);part(g,'c',[0.12,0.12,0.01,18],C.white,[0,0.825,0]);
  part(g,'b',[0.02,0.01,0.2],0xe8394a,[0,0.835,0.04],[0,0.4,0]);return g},
 coinscope:()=>{const g=grp();part(g,'c',[0.08,0.12,1.1,8],0x3f8e6a,[0,0.55,0]);part(g,'c',[0.14,0.14,0.45,10],0x3f8e6a,[0,1.25,0.05],[PI/2-0.3,0,0]);[-0.08,0.08].forEach(x=>part(g,'c',[0.06,0.06,0.1,8],C.dark,[x,1.32,-0.18],[PI/2-0.3,0,0]));return g},
 // Feria
 portada:o=>{const g=grp();const s=o.s||1;[-1,1].forEach(x=>{part(g,'b',[1.6*s,7*s,1.6*s],0xfff6e6,[x*5*s,3.5*s,0]);part(g,'k',[1.3*s,1.6*s,4],0xe8a33a,[x*5*s,7.8*s,0],[0,PI/4,0])});
  part(g,'b',[11.6*s,1.6*s,1.2*s],0xfff6e6,[0,6.4*s,0]);part(g,'t',[4.2*s,0.35*s,8,24,PI],0xe8394a,[0,5.6*s,0]);
  const cols=[0xffe066,0xff6f8a,0x7fd3ff,0x9fe6a0];for(let i=0;i<28;i++){const a=i/27*PI;part(g,'s',[0.11*s,6,4],cols[i%4],[Math.cos(a)*4.6*s,5.6*s+Math.sin(a)*4.6*s,0.65*s],null,null,{emissive:cols[i%4]})}
  for(let i=0;i<14;i++)part(g,'s',[0.1*s,6,4],cols[(i+1)%4],[-5.4*s+i*0.83*s,7.3*s,0.62*s],null,null,{emissive:cols[(i+1)%4]});
  if(o.t)sign(g,o.t,5*s,0.8*s,'#e8394a','#ffffff',[0,6.4*s,0.62*s],null,0.6);return g},
 caseta:o=>{const g=grp();const c=o.c||0xe8394a;part(g,'b',[5,2.6,6],0xfffaf0,[0,1.3,0]);
  for(let i=0;i<8;i++)part(g,'b',[5/8,0.12,6.4],i%2?C.white:c,[-2.5+5/16+i*5/8,2.68,0]);part(g,'k',[3.6,1.1,4],c,[0,3.3,0],[0,PI/4,0],[1,1,1.25]);
  part(g,'b',[5.2,0.7,0.1],c,[0,2.3,3.06]);part(g,'b',[3.6,1.7,0.05],0x6a3a2a,[0,1.05,3.02]);for(let i=0;i<9;i++)part(g,'s',[0.12,6,4],C.white,[-2.4+i*0.6,1.95,3.12]);
  [-1.9,1.9].forEach(x=>part(g,'s',[0.2,8,6],0xff9fc9,[x,2.3,3.2],null,null,{emissive:0x803050}));[-1.2,1.2].forEach(x=>part(g,'c',[0.25,0.25,0.75,10],0xfff0d0,[x,0.37,3.7]));return g},
 schoolbell:()=>{const g=grp();part(g,'c',[0.06,0.06,0.3,6],C.dark,[0,0,0.15],[PI/2,0,0]);part(g,'h',[0.22,PI/2],0xe8394a,[0,-0.05,0.3],[PI,0,0]);part(g,'s',[0.05],C.gold,[0,-0.2,0.3]);return g},
 tunnel:()=>{const g=grp();[-1,1].forEach(s=>{part(g,'b',[2.4,5,10],0x5a5650,[s*2.9,2.5,0]);part(g,'s',[4,10,8],0x86bb66,[s*5.2,3.5,0],null,[1,1,1.5])});part(g,'t',[2.6,0.35,6,20,PI],0x8f8a80,[0,3.2,4.9]);return g},
 olive:o=>{const g=grp();part(g,'c',[0.12,0.2,1,6],0x7a6a5a,[0,0.5,0]);part(g,'s',[0.9,8,6],0x8aa060,[0,1.45,0],null,[1,0.7,1]);part(g,'s',[0.6,8,6],0x9ab070,[0.4,1.65,0.2],null,[1,0.7,1]);return g},
 lanterns:o=>{const g=grp();const L=o.l||28;[-L/2,L/2].forEach(x=>part(g,'c',[0.07,0.07,5,6],C.dark,[x,2.5,0]));part(g,'c',[0.012,0.012,L,4],C.dark,[0,4.7,0],[0,0,PI/2]);
  const cols=[0xff6f8a,0xffe066,0x7fd3ff,0x9fe6a0,0xffffff];for(let i=0;i<L/1.1;i++){part(g,'s',[0.2,10,8],cols[i%5],[-L/2+0.6+i*1.1,4.45,0],null,[1,1.15,1],{emissive:cols[i%5]})}return g},
 noria:()=>{const g=grp();[-1,1].forEach(z=>{part(g,'b',[0.25,7,0.25],0x5a6d8e,[-1.6,3.3,z*1.2],[0,0,-0.25]);part(g,'b',[0.25,7,0.25],0x5a6d8e,[1.6,3.3,z*1.2],[0,0,0.25])});
  const w=grp();w.name='rotz';w.position.y=6.6;g.add(w);[-0.9,0.9].forEach(z=>part(w,'t',[5,0.1,6,40],0xffd54f,[0,0,z],null,null,{emissive:0x806010}));
  for(let i=0;i<12;i++){const a=i/12*PI*2;const sp=part(w,'b',[0.08,5,0.08],0xffffff,[Math.cos(a)*2.5,Math.sin(a)*2.5,0],[0,0,a+PI/2]);const cab=part(w,'b',[0.9,0.8,1.2],[0xe8394a,0x5ab0ea,0x8fd36a,0xffa040][i%4],[Math.cos(a)*5,Math.sin(a)*5-0.4,0])}
  part(w,'s',[0.4,10,8],C.white);return g},
 churreria:()=>{const g=grp();part(g,'b',[3,1.1,1.6],0xffe0a8,[0,0.55,0]);part(g,'b',[3.2,0.1,1.8],C.white,[0,1.12,0]);[-1.4,1.4].forEach(x=>part(g,'c',[0.05,0.05,2.2,6],C.white,[x,2.2,0.7]));
  for(let i=0;i<6;i++)part(g,'b',[3.4/6,0.1,2],i%2?C.white:0xe8a33a,[-1.7+3.4/12+i*3.4/6,3.2,0.2],[0.2,0,0]);sign(g,'CHURROS',2,0.45,'#e8a33a','#ffffff',[0,2.7,0.85],null,0.6);
  for(let i=0;i<5;i++)part(g,'c',[0.04,0.04,0.45,6],0xd9963a,[-0.8+i*0.15,1.2,0.3],[0,0,PI/2]);part(g,'c',[0.09,0.07,0.12,10],0x6a3a1a,[0.6,1.2,0.3]);return g},
 tablao:()=>{const g=grp();part(g,'b',[8,0.4,5],0x9a6a44,[0,0.2,0]);for(let i=0;i<8;i++)part(g,'b',[0.02,0.01,5],0x7a5034,[-3.5+i,0.41,0]);part(g,'b',[8,3,0.2],0xe8394a,[0,1.9,-2.5]);
  for(let i=0;i<10;i++)part(g,'s',[0.09,6,4],0xfff3a0,[-3.6+i*0.8,3.3,-2.4],null,null,{emissive:0x806010});return g},
 guitar:()=>{const g=grp();part(g,'s',[0.2,10,8],0xd9963a,[0,0.75,0],null,[1,1,0.4]);part(g,'s',[0.16,10,8],0xd9963a,[0,1.02,0],null,[1,1,0.4]);part(g,'c',[0.05,0.05,0.02,10],C.dark,[0,0.85,0.08],[PI/2,0,0]);
  part(g,'b',[0.06,0.55,0.04],0x5a3a22,[0,1.38,0]);part(g,'b',[0.09,0.14,0.05],0x5a3a22,[0,1.7,0]);return g},
 // Schule & Bar
 blackboard:o=>{const g=grp();part(g,'b',[4.2,1.8,0.08],C.woodD,[0,0,0]);picture(g,4,1.6,(x,W,H)=>{x.fillStyle='#2f5a46';x.fillRect(0,0,W,H);x.strokeStyle='#f6f6f0';x.lineWidth=3;
   x.beginPath();x.moveTo(W*0.08,H*0.75);x.bezierCurveTo(W*0.16,H*0.72,W*0.18,H*0.25,W*0.26,H*0.24);x.bezierCurveTo(W*0.34,H*0.25,W*0.36,H*0.72,W*0.44,H*0.75);x.closePath();x.stroke();
   x.fillStyle='#f6f6f0';x.font='28px Caveat, cursive';x.fillText('¿Qué es?',W*0.55,H*0.35);x.fillText('a, e, i, o, u',W*0.55,H*0.7)},[0,0,0.05]);part(g,'b',[4,0.06,0.15],C.woodD,[0,-0.92,0.08]);return g},
 chalk:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.02,0.02,0.12,6],[C.white,0xfff3a0,0xffc9d9,C.white][i],[-0.1+i*0.07,0.02,0],[0,0,PI/2]);part(g,'b',[0.14,0.06,0.08],0x9aa0ae,[0.25,0.03,0]);return g},
 schooldesk:()=>{const g=grp();part(g,'b',[0.9,0.06,0.55],0xc99a5a,[0,0.72,0]);part(g,'b',[0.85,0.25,0.5],0x5a8fc4,[0,0.55,0]);[[-0.4,-0.22],[0.4,-0.22],[-0.4,0.22],[0.4,0.22]].forEach(([x,z])=>part(g,'b',[0.04,0.7,0.04],C.dark,[x,0.35,z]));
  part(g,'b',[0.45,0.05,0.42],0xc99a5a,[0,0.42,0.55]);part(g,'b',[0.45,0.4,0.05],0xc99a5a,[0,0.66,0.76]);[[-0.2,0.38],[0.2,0.38],[-0.2,0.72],[0.2,0.72]].forEach(([x,z])=>part(g,'b',[0.04,0.42,0.04],C.dark,[x,0.21,z]));return g},
 tapasbar:o=>{const g=grp();const w=o.w||9;part(g,'b',[w,1.05,0.8],0x8a4f2a,[0,0.52,0]);part(g,'b',[w+0.1,0.08,0.95],0xe9e2d2,[0,1.08,0]);for(let i=0;i<w;i++)part(g,'b',[0.9,0.5,0.02],i%2?0x2f6fd6:C.white,[-w/2+0.5+i,0.5,0.41]);return g},
 stool:()=>{const g=grp();part(g,'c',[0.22,0.22,0.08,12],0xc94f4f,[0,0.8,0]);part(g,'c',[0.04,0.04,0.8,6],C.metal,[0,0.4,0]);part(g,'t',[0.16,0.02,4,12],C.metal,[0,0.3,0],[PI/2,0,0]);return g},
 tortilla:()=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],C.white,[0,0.015,0]);part(g,'c',[0.15,0.15,0.08,3],0xf2c24a,[0,0.07,0]);part(g,'s',[0.04,6,4],0xd9963a,[0.03,0.12,0]);return g},
 gazpacho:()=>{const g=grp();part(g,'c',[0.07,0.06,0.16,12],0xdff6ff,[0,0.08,0],null,null,{transparent:true,opacity:0.5});part(g,'c',[0.06,0.055,0.13,12],0xe0503a,[0,0.07,0]);part(g,'c',[0.12,0.12,0.01,14],C.white,[0,0.002,0]);return g},
 olives:()=>{const g=grp();part(g,'c',[0.12,0.08,0.07,14],0xd9774f,[0,0.035,0]);for(let i=0;i<7;i++)part(g,'s',[0.035,6,4],0x7a9a3a,[Math.cos(i*0.9)*0.06,0.08,Math.sin(i*0.9)*0.06],null,[1,1,1.3]);return g},
 ham:()=>{const g=grp();part(g,'b',[0.4,0.1,0.25],C.wood,[0,0.05,0]);part(g,'k',[0.13,0.6,10],0x8a3a2a,[0,0.25,0],[0,0,PI/2.2]);part(g,'c',[0.03,0.03,0.25,6],C.white,[-0.35,0.32,0],[0,0,PI/2.6]);return g},
 croquetas:()=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],C.white,[0,0.015,0]);for(let i=0;i<5;i++)part(g,'s',[0.05,8,6],0xc9883a,[Math.cos(i*1.25)*0.09,0.05,Math.sin(i*1.25)*0.09],[0,i,0],[1.6,1,1]);return g},
 napkin:()=>{const g=grp();part(g,'b',[0.14,0.12,0.08],C.metal,[0,0.06,0]);part(g,'b',[0.12,0.12,0.005],C.white,[0,0.15,0.01],[-0.2,0,0]);return g},
 tiles:o=>{const g=grp();picture(g,o.w||2.4,o.h||1.2,(x,W,H)=>{const n=8;const s=W/n;for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(H/s);j++){x.fillStyle=(i+j)%2?'#2f6fd6':'#ffffff';x.fillRect(i*s,j*s,s,s);x.fillStyle=(i+j)%2?'#ffffff':'#e8a33a';x.beginPath();x.arc(i*s+s/2,j*s+s/2,s*0.22,0,7);x.fill()}},[0,0,0]);return g},
 // Zug & Berge
 rack:()=>{const g=grp();part(g,'b',[0.5,0.05,3.2],C.metal,[0,0,0]);for(let i=0;i<3;i++)part(g,'b',[0.4,0.35,0.6],[0x6a8fd6,0xe85a4a,0x8fd36a][i],[0,0.2,-1+i*1]);return g},
 peak:o=>{const g=grp();const r=o.r||18,h=o.h||30;part(g,'k',[r,h,7],0x8a8f9a,[0,h/2,0]);part(g,'k',[r*0.38,h*0.38,7],C.white,[0,h*0.81,0]);return g},
 cliff:()=>{const g=grp();part(g,'b',[6,5,2.5],0x8f8a80,[0,2.5,-1.2]);for(let i=0;i<5;i++)part(g,'d',[0.9],0x9a958a,[-2.5+i*1.2,4.6,-0.3],[i,i,0]);
  const wf=part(g,'p',[1.4,4.6],0xbfeaff,[0,2.4,0.06],null,null,{transparent:true,opacity:0.85});wf.castShadow=false;const w=grp();w.name='wave';g.add(w);
  part(w,'c',[1.6,1.6,0.08,20],0x7fd3ff,[0,0.05,1.2]);for(let i=0;i<5;i++)part(w,'s',[0.25,8,6],C.white,[-0.5+i*0.25,0.15,0.6],null,null,{transparent:true,opacity:0.8});return g},
 goat:o=>{const g=grp();const c=o.c||0x9a7a5a;part(g,'s',[0.3,10,8],c,[0,0.65,0],null,[0.85,0.8,1.4]);part(g,'s',[0.18,10,8],c,[0,0.95,0.42]);part(g,'s',[0.06],0xf2ead8,[0,0.75,0.56],null,[1,1.6,0.8]);
  [-1,1].forEach(s=>{part(g,'t',[0.14,0.035,6,10,PI],0x5a4a3a,[s*0.08,1.12,0.32],[0,PI/2,0]);part(g,'s',[0.025],C.black,[s*0.08,1.0,0.57])});
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.05,0.04,0.45,6],c,[a*0.15,0.22,b2*0.25]));return g},
 logcabin:()=>{const g=grp();part(g,'b',[5,3,4],0x9a6a44,[0,1.5,0]);for(let i=0;i<8;i++)part(g,'c',[0.12,0.12,5.1,6],0x7a5034,[0,0.25+i*0.37,2.02],[0,0,PI/2]);
  const r=2.8/1.732*1.6;part(g,'c',[r,r,5.6,3],0x5a3a22,[0,3+r*0.5,0],[-PI/2,0,PI/2]);part(g,'b',[1,1.9,0.1],0x5a3a22,[0,0.95,2.08]);part(g,'b',[0.8,0.7,0.1],0xbfe6ff,[1.5,1.8,2.07]);part(g,'b',[0.5,1.2,0.5],0x8f8a80,[1.6,4.2,-0.6]);return g},
 snow:o=>{const g=grp();const m=part(g,'s',[o.r||3,14,8],C.white,[0,-((o.r||3)*0.75),0],null,[1.4,1,1]);return g},
 viewpoint:()=>{const g=grp();part(g,'b',[4,0.3,2.5],0xb9a98a,[0,0.15,0]);for(let i=0;i<7;i++)part(g,'c',[0.05,0.05,1,6],C.woodD,[-1.9+i*0.63,0.8,-1.2]);part(g,'b',[4,0.08,0.08],C.woodD,[0,1.3,-1.2]);
  part(g,'c',[0.05,0.05,1.2,6],C.woodD,[1.6,0.9,0.9]);sign(g,'MIRADOR',1.4,0.4,'#3f8e6a','#ffffff',[1.6,1.6,0.95],null,0.6);return g},
 rockface:()=>{const g=grp();part(g,'d',[2.4],0x8f8a80,[0,1.8,0],[0.3,0.6,0.2],[1,1.5,0.8]);part(g,'c',[0.02,0.02,3.4,4],0xffa040,[0.6,1.9,1.2],[0.2,0,0.1]);for(let i=0;i<5;i++)part(g,'s',[0.08,6,4],[0xe8394a,0x5ab0ea,0xffd54f][i%3],[-0.6+i*0.3,0.8+i*0.55,1.5]);return g},
 cairn:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'d',[0.55-i*0.08],0x9a958a,[Math.sin(i)*0.1,0.3+i*0.42,0],[i,i,0]);part(g,'c',[0.03,0.03,1.6,6],C.dark,[0,2.6,0]);part(g,'b',[0.6,0.4,0.02],0xe8394a,[0.3,3.1,0]);return g},
 eagle:()=>{const g=grp();part(g,'d',[0.9],0x8f8a80,[0,0.45,0]);part(g,'s',[0.28,10,8],0x6a4a2a,[0,1.25,0],null,[1,1.3,0.9]);part(g,'s',[0.16,10,8],0xf2ead8,[0,1.65,0.05]);
  part(g,'k',[0.05,0.14,6],0xffc23d,[0,1.62,0.22],[PI/2+0.3,0,0]);[-1,1].forEach(s=>part(g,'s',[0.22,8,6],0x5a3a22,[s*0.25,1.25,-0.05],[0,0,s*0.3],[0.4,1.2,0.8]));part(g,'s',[0.02],C.black,[0.07,1.7,0.15]);return g},
 skyeagle:()=>{const g=grp();const f=grp();f.name='flock';g.add(f);const b=grp();b.position.set(9,6,0);f.add(b);part(b,'s',[0.3,8,6],0x6a4a2a,[0,0,0],null,[1,0.7,1.6]);[-1,1].forEach(s=>{const w=part(b,'b',[1.3,0.05,0.45],0x5a3a22,[s*0.75,0,0]);w.name='bw'});return g},
 halt:o=>{const g=grp();part(g,'b',[10,0.35,3],0xd6d1c6,[0,0.17,0]);part(g,'b',[10,0.05,0.3],0xffd24a,[0,0.36,1.3]);part(g,'c',[0.05,0.05,2.6,6],C.dark,[3.5,1.3,-0.8]);sign(g,o.t||'APEADERO',3,0.6,'#3f5e9e','#ffffff',[3.5,2.5,-0.75],null,0.55);
  part(g,'b',[1.8,0.1,0.5],C.wood,[-2,0.75,-0.9]);[-2.8,-1.2].forEach(x=>part(g,'b',[0.08,0.4,0.4],C.dark,[x,0.55,-0.9]));return g},
});
// ---------- Regionen ----------
REGIONS.push(
 {id:'costa',es:'la costa',env:'out',b:[540,660,-24,44]},
 {id:'montana',es:'la sierra',env:'out',b:[840,960,-58,44]},
 {id:'feria',es:'la feria',env:'out',b:[-660,-540,-58,44]},
 {id:'colegio',es:'el colegio',env:'in',b:[233.4,246.6,295.4,304.6]},
 {id:'bar',es:'el bar',env:'in',b:[293.4,306.6,296.4,303.6]},
 {id:'tren',es:'el tren',env:'bus',b:[-0.35,0.35,515.3,525]});
// Zonen vorab, damit Figuren ihnen zugeordnet werden
[['colegio','El colegio','Die Schule','colegio'],['bar','El bar de tapas','Die Tapas-Bar','bar'],['feria','La feria','Das Volksfest','feria'],['playa','La playa','Der Strand','costa'],['puerto','El puerto','Der Hafen','costa'],['faro','El faro','Der Leuchtturm','costa'],['tren','El tren','Der Zug','tren'],['montana','La sierra','Das Gebirge','montana'],['cima','La cima','Der Gipfel','montana']].forEach(a=>Z(...a));
// ---------- Neue Figuren ----------
NPCDEF.push(
 {id:'ines',name:'Doña Inés',role:'la maestra',zone:'colegio',at:[238.4,297.4,0],look:{ears:'cat',skin:0xd9c4a8,shirt:0x8a5ad6,pants:0x4a4a6a,glasses:true},lines:[['Bienvenido a mi clase.','Willkommen in meiner Klasse.']]},
 {id:'manolo',name:'Manolo',role:'el camarero',zone:'bar',at:[301,296.95,0],look:{ears:'bear',skin:0x8a5a3a,shirt:0xffffff,pants:0x2e3440,apron:0x2e3440},lines:[['¡Buenas noches!','Guten Abend!']]},
 {id:'lola',name:'Lola',role:'la bailaora',zone:'feria',at:[-596.5,-38.6,0],y:0.4,look:{skin:0xe8b88f,hair:0x1a1420,long:true,shirt:0xe8394a,pants:0xe8394a,skirt:0xe8394a,sleeve:0xe8394a},lines:[['¡Olé!','Olé!']]},
 {id:'pablo',name:'Pablo',role:'el socorrista',zone:'playa',at:[584.5,-5.2,PI],look:{ears:'dog',skin:0xd9a066,shirt:0xe8394a,pants:0xffd54f,hat:'cap',hatc:0xe8394a},lines:[['¡Cuidado con las olas!','Vorsicht mit den Wellen!']]},
 {id:'ramon',name:'Tío Ramón',role:'el pescador',zone:'puerto',at:[645.5,-20.6,PI],look:{ears:'bear',skin:0xb8bcc6,shirt:0x3f5e9e,pants:0xffd54f,hat:'cap',hatc:0xffd54f},lines:[['Hoy el mar está tranquilo.','Heute ist das Meer ruhig.']]},
 {id:'faustino',name:'Faustino',role:'el farero',zone:'faro',at:[555.6,-10.4,0.3],look:{ears:'mouse',skin:0xf2ead8,shirt:0x2e3a6a,pants:0x2e3440,hat:'cap',hatc:0x2e3a6a},lines:[['La luz del faro nunca duerme.','Das Licht des Leuchtturms schläft nie.']]},
 {id:'ernesto',name:'Don Ernesto',role:'el revisor',zone:'tren',at:[-0.95,516.6,0],look:{ears:'walrus',skin:0x9a7a5a,shirt:0x7a2a5a,pants:0x2e3440,hat:'cap',hatc:0x7a2a5a},lines:[['¿Su billete, por favor?','Ihre Fahrkarte, bitte?']]},
 {id:'nuria',name:'Nuria',role:'la guía',zone:'montana',at:[904.5,19.5,0.3],look:{ears:'rabbit',skin:0xf6f0ea,shirt:0x3f8e6a,pants:0x8a6a44,hat:'cap',hatc:0xe8a33a,scarf:0xe8394a},lines:[['¡Buen camino!','Gute Wanderung!']]},
 {id:'andres',name:'Andrés',role:'el montañero',zone:'cima',at:[895.5,-47.5,0.6],look:{ears:'bear',skin:0xc48a5a,shirt:0xe8a33a,pants:0x4a4a6a,hat:'cap',hatc:0x3f5e9e},lines:[['¡Qué vista!','Was für eine Aussicht!']]});
// ---------- Platzierung ----------
function buildWorld2(){
 // Böden
 // --- Im Dorf: Schule, Bar, Tor zur Feria ---
 Z('colegio','El colegio','Die Schule','colegio');
 O('building',40,-12,'el colegio',{ry:-PI/2,mo:{w:10,d:8,h:5,wall:0xfdf9f2,roof:0xd9774f,sign:'COLEGIO',door:0x2f8a6a},rect:[10,8],h:7.2,front:true});
 O('none',35.4,-12,'la puerta,entrar',{door:{to:[240,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-colegio'});
 Z('bar','El bar de tapas','Die Tapas-Bar','bar');
 O('building',-40,-6,'el bar',{ry:PI/2,mo:{w:9,d:8,h:4.6,wall:0xfdf9f2,roof:0xd9774f,sign:'BAR · TAPAS',awning:0x3f8e6a,door:0x8a4f2a},rect:[9,8],h:6.8,front:true});
 O('none',-35.4,-6,'la puerta,entrar',{door:{to:[300,302.6,PI]},r:0.6,solid:false,h:2.6,tag:'door-bar'});
 Z('feria','La feria','Das Volksfest','feria');
 O('portada',54,20,'la feria',{ry:-PI/2,mo:{s:0.42,t:'FERIA'},door:{to:[-551,20,-PI/2]},r:1.2,solid:false,h:3.8,tag:'door-feria'});
 // --- Innen: Schule ---
 Z('colegio','El colegio','Die Schule','colegio');
 D('room',240,300,{mo:{w:14,d:10,wall:0xf2f6e8,floor:0xd9b48a}});
 O('blackboard',240,295.25,'la pizarra',{y:1.7,r:0.2,solid:false,h:2.8});
 O('chalk',240.8,295.42,'la tiza,dibujar',{act:'dibujar',y:0.85,r:0.1,solid:false,h:1.3});
 D('desk',240,297.6,{ry:PI,rect:[1.4,0.75]});
 O('schooldesk',236,299.6,'el pupitre',{rect:[0.9,1.2],h:1.4});[[240,299.6],[244,299.6],[236,301.8],[240,301.8],[244,301.8]].forEach(([x,z])=>D('schooldesk',x,z,{rect:[0.9,1.2]}));
 O('passenger',244,300.2,'el alumno',{mo:{look:{ears:'rabbit',skin:0xffe0c8,shirt:0xffd54f,pants:0x4f6fa8}},r:0.1,solid:false,h:1.5,s:0.8});D('passenger',240,302.4,{s:0.8,mo:{look:{ears:'none',skin:0xe8b88f,hair:0x2a2230,shirt:0xff9fc9,pants:0x3d3d4c}}});
 O('none',238,298.6,'la clase',{r:0.4,solid:false,h:2.4});O('schoolbell',246.8,298.6,'el recreo',{ry:-PI/2,y:2.2,r:0.3,solid:false,h:2.6});
 O('poster',233.65,300,'el dibujo',{ry:PI/2,y:1.7,r:0.1,solid:false,h:2.6,mo:{w:2,h:1,draw:(x,W,H)=>{x.fillStyle='#fffdf6';x.fillRect(0,0,W,H);const cs=['#e8394a','#5ab0ea','#ffd54f','#3fa66b'];for(let i=0;i<4;i++){x.fillStyle=cs[i];x.beginPath();x.arc(30+i*62,H/2,20,0,7);x.fill()}}}});
 D('globe',245.6,296,{});D('shelf',235,295.4,{mo:{w:2.2,h:2},rect:[2.2,0.4]});
 O('none',240,304.5,'la puerta',{door:{to:[34.2,-12,-PI/2]},r:0.6,solid:false,h:2.4});
 // --- Innen: Bar ---
 Z('bar','El bar de tapas','Die Tapas-Bar','bar');
 D('room',300,300,{mo:{w:14,d:8,wall:0xfdf6e6,floor:0xa86a3a}});
 O('tapasbar',300,297.8,'el bar,la tapa',{mo:{w:9},rect:[9,0.9],h:1.9});
 D('shelf',300,296.25,{mo:{w:5,h:1.8,books:false,c:0x8a4f2a},rect:[5,0.4]});for(let i=0;i<4;i++)D('bottles',298+i*1.3,296.3,{y:0.48+(i%2)*0.45,mo:{full:true,n:3}});
 O('tortilla',297,297.75,'la tortilla',{y:1.12,r:0.1,solid:false,h:1.7});O('gazpacho',298.2,297.75,'el gazpacho',{y:1.12,r:0.1,solid:false,h:1.7});
 O('olives',299.4,297.8,'la aceituna',{y:1.12,r:0.1,solid:false,h:1.6});O('croquetas',300.6,297.75,'la croqueta',{y:1.12,r:0.1,solid:false,h:1.6});
 O('napkin',301.7,297.85,'la servilleta',{y:1.12,r:0.1,solid:false,h:1.6});O('ham',303.6,297.8,'el jamón',{y:1.12,r:0.15,solid:false,h:1.8});
 [296,297.5,299,300.5,302,303.5].forEach(x=>D('stool',x,298.9,{r:0.2}));
 O('table',297,301.6,'compartir',{mo:{sq:true,w:1.4,d:1},rect:[1.4,1],h:1.4});D('plate',296.8,301.5,{y:0.8,mo:{food:0xf2c24a}});D('plate',297.3,301.7,{y:0.8,mo:{food:0x7a9a3a}});
 D('chair',296.6,302.4,{ry:PI,r:0.25});D('chair',297.4,302.4,{ry:PI,r:0.25});D('table',303,301.6,{mo:{sq:true,w:1.4,d:1},rect:[1.4,1]});
 O('tiles',293.55,300,'¡Que aproveche!',{ry:PI/2,y:1.4,r:0.1,solid:false,h:2.3,mo:{w:2.8,h:1.4}});
 O('none',300,303.4,'la puerta',{door:{to:[-34.2,-6,PI/2]},r:0.6,solid:false,h:2.4});
 // --- Feria (Nacht, Albero) ---
 Z('feria','La feria','Das Volksfest','feria');
 ground(-600,-7,130,110,0xe9c46a);rect(-600,-5,10,90,0xf0d27e,0.03);
 O('portada',-546,20,'la portada,la feria',{ry:PI/2,mo:{s:1,t:'FERIA DE ABRIL'},r:0.5,solid:false,h:7.6});
 O('none',-542,20,'la puerta',{door:{to:[51,20,-PI/2]},r:1.2,solid:false,h:2.6});
 const cc=[0xe8394a,0x2f8a6a,0x2f6fd6,0xe8a33a,0x8a5ad6];
 for(let i=0;i<6;i++){const z=24-i*11;D('caseta',-586,z,{ry:-PI/2,mo:{c:cc[i%5]},rect:[5,6]});if(i!==1)D('caseta',-614,z,{ry:PI/2,mo:{c:cc[(i+2)%5]},rect:[5,6]})}
 O('caseta',-614,13,'la caseta',{ry:PI/2,mo:{c:cc[3]},rect:[5,6],h:3.6,front:true});
 for(let i=0;i<4;i++){const z=30-i*16.5;D('lanterns',-600,z,{mo:{l:20}})}
 O('none',-600,13.5,'el farolillo',{r:1,solid:false,h:4.9});
 O('noria',-634,-38,'la noria',{r:3,h:12});
 O('churreria',-572,-30,'el churro,el chocolate',{ry:-PI/2,rect:[3,1.6],h:3.4});
 O('tablao',-600,-40,'bailar',{act:'bailar',solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 O('guitar',-603.6,-40.6,'la guitarra',{y:0.4,r:0.2,solid:false,h:2});D('chair',-603.6,-41,{y:0.4,ry:0});
 O('post',-593,-35,'el flamenco',{mo:{t:'TABLAO FLAMENCO',bg:'#e8394a',fg:'#ffffff'},r:0.2,h:2.6});
 [[-560,32],[-560,-10],[-640,20],[-645,0],[-556,-45]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 // --- Küste (Vorbild Nerja) ---
 Z('playa','La playa','Der Strand','costa');
 ground(600,30,130,28,C.grass);ground(600,-7,130,34,0xf0d9a0);rect(600,15,124,12,0xe6ddd0,0.03);
 rect(600,33,124,7,0x7a7f8c,0.03);rect(600,28.9,124,1.3,0xe9e4da,0.04);rect(600,37.1,124,1.3,0xe9e4da,0.04);
 D('sea',600,-134,{mo:{w:400,d:220},raw:true});
 O('busstop',614,28.6,'la parada de autobús,el autobús,esperar',{travel:'bus',act:'esperar',rect:[3.6,1.5],h:3.6,front:true});
 O('post',600,8,'la playa,el mar,el sol',{mo:{t:'PLAYA',bg:'#2f6fd6',fg:'#ffffff'},r:0.2,h:2.6});
 O('none',600,-22.6,'la ola,nadar',{r:3,solid:false,h:1});
 O('shell',592,-16,'la concha',{s:2,r:0.3,solid:false,h:0.8});D('shell',607,-19,{s:2,mo:{c:0xfff3e0}});D('shell',586,-20,{s:2,mo:{c:0xffc9a0}});
 O('sandcastle',612,-12,'el castillo de arena',{r:0.8,h:2});
 O('lifeguard',582,-8,'el socorrista',{rect:[1.3,1.3],h:3.2});O('flag',579.4,-6.5,'la bandera',{mo:{c:0x3fae5b},r:0.1,h:3.3});
 O('gull',622,-20,'la gaviota',{r:0.2,h:1.9});
 O('beachtowel',596,-9,'el bañador,la toalla',{r:0.4,solid:false,h:0.8});D('beachtowel',603,-6,{mo:{c:0xff9fc9}});D('sombrilla',597.5,-9.5,{mo:{c:0x5ab0ea}});D('sombrilla',604.5,-6.5,{mo:{c:0xffd54f}});
 O('palm',588,14,'la palmera',{r:0.4,h:6});[[572,14],[604,14],[620,14],[636,14],[556,22]].forEach(([x,z])=>D('palm',x,z,{r:0.4}));
 O('chiringuito',640,2,'el chiringuito',{rect:[4,3],h:3.8});
 O('balcony',562,6,'el balcón',{solid:false,r:4.5,h:1.8});[[566,18],[580,18],[596,18],[612,18]].forEach(([x,z])=>D('bench',x,z,{ry:PI,rect:[1.8,0.6]}));
 [[552,40],[566,41],[580,40],[630,41],[646,40]].forEach(([x,z],i)=>D('building',x,z,{ry:PI,mo:{w:8,d:6,h:4+i%2,wall:0xfdf9f2,roof:0xd9774f},rect:[8,6]}));
 D('island',640,-95,{raw:true});
 Z('puerto','El puerto','Der Hafen','costa');
 O('post',638,-4,'el puerto',{mo:{t:'PUERTO',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 D('pier',646,-24,{mo:{l:16},pad:[3,16,0.21]});
 O('net',637.5,-11,'la red',{r:0.5,h:0.9});O('anchor',651,-9,'el ancla',{r:0.6,h:0.8});
 O('boat',632,-17,'la barca',{ry:0.4,mo:{c:0xe8a33a},rect:[1.4,3.4],h:1.6});O('raft',625,-20.5,'la balsa,el náufrago',{ry:-0.3,rect:[1.6,2.2],h:1.5});
 O('none',646,-23.4,'pescar',{act:'pescar',r:0.6,solid:false,h:1.2});
 O('boat',655,-27.5,'el barco',{ry:0.1,mo:{c:0x3f5e9e,big:true,s:1.4},r:2,solid:false,h:4.4});D('boat',668,-34,{mo:{c:0xe8394a,s:0.9}});
 O('coinscope',652.5,-22.8,'la isla',{r:0.2,h:1.9});
 Z('faro','El faro','Der Leuchtturm','costa');
 O('lighthouse',549,-16,'el faro,iluminar',{r:2.2,h:10.8,beam:true});
 O('steps',552.4,-13.2,'la escalera,subir',{act:'subir',ry:-0.6,r:0.6,solid:false,h:1.2});
 O('compass',558.6,-13.4,'la brújula',{r:0.4,h:1.3});
 O('none',546,-22.4,'el horizonte,la niebla',{r:0.8,solid:false,h:1.5});
 // --- Zug (Waggon innen) ---
 Z('tren','El tren','Der Zug','tren');
 for(let i=0;i<5;i++){const z=518.4+i*1.4;D('bseat',-0.85,z,{ry:0,rect:[0.9,0.5]});D('bseat',0.85,z,{ry:0,rect:[0.9,0.5]})}
 O('rack',-1.05,520.5,'el equipaje',{y:1.95,r:0.1,solid:false,h:2.5});D('rack',1.05,520.5,{y:1.95});
 O('none',-1.2,518.2,'el paisaje',{r:0.4,solid:false,h:1.9});O('none',1.2,522.2,'el túnel',{r:0.4,solid:false,h:1.9});
 O('none',0,522.8,'el pasillo',{r:0.3,solid:false,h:1.2});O('none',0,525.2,'el vagón',{r:0.4,solid:false,h:2.3});
 O('none',-0.3,515.4,'la puerta,bajar',{travel:'train',r:0.4,solid:false,h:2.2,tag:'door-tren'});
 // --- Sierra Nevada ---
 Z('montana','La sierra','Das Gebirge','montana');
 ground(900,-7,130,110,0x86bb66);
 [[860,-82,24,40],[900,-92,30,52],[945,-80,22,36],[818,-62,18,26],[985,-55,20,30],[878,-70,12,20]].forEach(([x,z,r,h])=>D('peak',x,z,{mo:{r,h},raw:true}));
 D('rails',900,40,{mo:{l:160}});O('halt',900,35.5,'la estación',{travel:'train',tag:'train-montana',mo:{t:'SIERRA NEVADA'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 [[900,14,3,22,0],[896,-8,3,24,0.25],[902,-32,3,26,-0.2]].forEach(p=>rect(p[0],p[1],p[2],p[3],0xd9c09a,0.03,p[4]));
 O('post',899,24,'el sendero,la sierra',{mo:{t:'SENDERO → CIMA',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 O('pine',885,6,'el pino',{r:0.5,h:3.6});const keep=[[868,-8],[924,-4],[934,16],[941,-26],[916,-31],[894,-41],[910,-48],[884,-52],[900,-51],[889,-49],[904.5,19.5],[885,6],[907,-44],[896,-47]];for(let i=0;i<40;i++){const x=848+((i*37)%104),z=-50+((i*53)%78);if(Math.abs(x-900)<7||z>26||keep.some(([a,b])=>Math.hypot(a-x,b-z)<6))continue;D('pine',x,z,{r:0.5,s:0.8+(i%4)*0.2})}
 O('cliff',868,-8,'la cascada',{rect:[6,2.5],h:5.4});
 O('goat',924,-2,'la cabra',{ry:-1,r:0.4,h:1.4});D('goat',928,-6,{ry:2,mo:{c:0x7a6a5a}});D('goat',920,-9,{ry:0.5,mo:{c:0xb8a888}});
 O('logcabin',934,16,'la cabaña',{ry:-PI/2,rect:[5,4],h:5.6});
 O('viewpoint',941,-26,'el mirador',{ry:-PI/2,rect:[4,2.5],h:2.2,solid:false,pad:[2.5,4,0.3]});
 O('rockface',916,-31,'escalar',{act:'escalar',r:1.8,h:4.4});
 O('snow',894,-41,'la nieve',{mo:{r:3},solid:false,r:2.5,h:0.9});D('snow',910,-48,{mo:{r:4}});D('snow',884,-52,{mo:{r:3.5}});
 O('post',907,-44,'el pico',{mo:{t:'MULHACÉN · 3479 m',bg:'#ffffff',fg:'#3f5e9e'},r:0.2,h:2.6});
 Z('cima','La cima','Der Gipfel','montana');
 O('cairn',900,-51,'la cima,gritar,el eco,repetir',{act:'gritar',say:'¡Buenos días!',r:0.7,h:3.6,echo:true});
 O('eagle',889,-49,'el águila',{r:0.9,h:2.1});D('skyeagle',900,-40,{y:5});
 Z('montana','La sierra','Das Gebirge','montana');
 O('none',944,-29.5,'el valle',{r:1,solid:false,h:1.6});
 // --- Haltepunkt in der Wüste ---
 Z('avion','El avión','Das Flugzeug','desierto');
 D('rails',-300,42.6,{mo:{l:104}});O('halt',-258,38,'la estación',{travel:'train',mo:{t:'TABERNAS'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 // --- Waggon-Hülle + Landschaft ---
 const sh=grp();sh.position.set(0,0,520);scene.add(sh);sh.userData.reg='tren';const TC=0x7a2a5a;
 [-1,1].forEach(s=>{part(sh,'b',[0.15,1.0,12],0xf2ede4,[s*1.45,0.5,0]);part(sh,'b',[0.16,0.18,12],TC,[s*1.45,1.05,0]);part(sh,'b',[0.15,0.35,12],0xf2ede4,[s*1.45,2.3,0]);for(let i=0;i<6;i++)part(sh,'b',[0.12,1.1,0.25],0xf2ede4,[s*1.45,1.6,-6+i*2.4]);
  const gl=part(sh,'b',[0.05,1.1,12],0xcdefff,[s*1.45,1.6,0],null,null,{transparent:true,opacity:0.22});gl.castShadow=false});
 part(sh,'b',[3,2.5,0.15],0xf2ede4,[-0,1.25,-6.05]);part(sh,'b',[0.9,2.0,0.06],0x9aa4b4,[-0.3,1.0,-5.96]);part(sh,'b',[0.4,0.5,0.03],0xcdefff,[-0.3,1.55,-5.92]);
 part(sh,'b',[3,2.5,0.15],0xf2ede4,[0,1.25,6.05]);sign(sh,'RENFE · 612',1.6,0.35,'#7a2a5a','#ffffff',[0.3,2.15,-5.95],null,0.6);
 const fl=part(sh,'b',[2.9,0.06,12],0x5a5f6e,[0,0.01,0]);fl.castShadow=false;
 trainScenery=grp();scene.add(trainScenery);trainScenery.userData.reg='tren';
 // ruhig vorbeiziehend: wenige Dinge, weit weg vom Fenster, langsam (weniger als 1 pro Sekunde je Seite – kein Flackern)
 for(let i=0;i<12;i++){const s=i%2?1:-1;let t;if(i===5)t=MD.tunnel({});else if(i%4===0)t=MD.building({w:5,d:4,h:3.6,wall:C.white,roof:0xd9774f});else t=MD.olive({});
  t.position.set(i===5?0:s*(9+(i%3)*2.5),0,495+i*4.4);if(i%4===0)t.rotation.y=s>0?-PI/2:PI/2;trainScenery.add(t)}
 [[-26,488,22,30],[24,470,18,26],[-10,455,26,40]].forEach(([x,z,r,h])=>{const m=MD.peak({r,h});m.position.set(x,0,z);trainScenery.add(m);m.userData.fixed=true});
 ground(0,520,80,80,0xc9b37a,'tren');rect(0,520,3,80,0x8a7a6a,0.01).userData.reg='tren';
}
let trainScenery=null;
function animate2(t,dt){if(curReg.id==='tren'&&trainScenery)trainScenery.children.forEach(o=>{if(o.userData.fixed)return;o.position.z+=dt*5;if(o.position.z>548)o.position.z-=52.8})}
