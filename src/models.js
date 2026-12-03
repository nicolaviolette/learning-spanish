// ===== 3D-Bausteine =====
const C={grass:0x9bd770,grass2:0x86c95e,path:0xf3e1b5,stone:0xdcd6c8,stoneD:0xb9b2a2,wood:0xc08a5a,woodD:0x8e6040,roofR:0xe9735f,roofB:0x5f93dc,roofG:0x6fbb7f,
 wall:0xfff6e6,wallY:0xffe7a6,wallP:0xffd7de,wallB:0xd7ecff,wallG:0xdff3d2,leaf:0x62c16a,leaf2:0x4fae5b,trunk:0x93633f,water:0x74cdf2,metal:0xa7b0bc,dark:0x3d3d4c,
 white:0xffffff,red:0xec5b5b,yellow:0xffd54f,orange:0xffa040,pink:0xff9fc9,purple:0xa97fdb,blue:0x5ab0ea,sand:0xf3d79e,sand2:0xe7c27f,gold:0xf6c744,black:0x26262e,cream:0xfff2d6,green:0x55b86a,brown:0x9a6a44,grey:0xb8bcc6};
let GRAD;function gradTex(){if(GRAD)return GRAD;const d=new Uint8Array([110,110,110,255,170,170,170,255,225,225,225,255,255,255,255,255]);GRAD=new THREE.DataTexture(d,4,1,THREE.RGBAFormat);GRAD.minFilter=GRAD.magFilter=THREE.NearestFilter;GRAD.needsUpdate=true;return GRAD}
const MATS={};
function M(col,o){const k=col+(o?JSON.stringify(o):'');if(MATS[k])return MATS[k];const m=new THREE.MeshToonMaterial(Object.assign({color:col,gradientMap:gradTex()},o||{}));return MATS[k]=m}
const GEO={};
function geo(t,a){const k=t+a.join(',');if(GEO[k])return GEO[k];let g;const P=Math.PI;
 switch(t){case'b':g=new THREE.BoxGeometry(a[0],a[1],a[2]);break;
 case'c':g=new THREE.CylinderGeometry(a[0],a[1],a[2],a[3]||18);break;
 case's':g=new THREE.SphereGeometry(a[0],a[1]||18,a[2]||14);break;
 case'h':g=new THREE.SphereGeometry(a[0],20,12,0,P*2,0,a[1]||P/2);break;
 case'k':g=new THREE.ConeGeometry(a[0],a[1],a[2]||18);break;
 case't':g=new THREE.TorusGeometry(a[0],a[1],a[2]||8,a[3]||22,a[4]||P*2);break;
 case'd':g=new THREE.DodecahedronGeometry(a[0],0);break;
 case'o':g=new THREE.OctahedronGeometry(a[0],0);break;
 case'p':g=new THREE.PlaneGeometry(a[0],a[1]);break;
 case'q':g=new THREE.CircleGeometry(a[0],a[1]||28);break;}
 return GEO[k]=g}
function part(g,t,a,col,p,r,s,o){const m=new THREE.Mesh(geo(t,a),typeof col==='object'?col:M(col,o));if(p)m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);if(s)m.scale.set(s[0],s[1],s[2]);
 m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
const grp=()=>new THREE.Group();
const PI=Math.PI;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function sign(g,text,w,h,bg,fg,p,r,fs){text=typeof SG==='function'?SG(text):text;if(typeof SIGNLOG!=='undefined')SIGNLOG.add(text);const tex=canvasTex(Math.round(w*128),Math.round(h*128),(x,W,H)=>{x.fillStyle=bg;const R=Math.min(W,H)*0.25;x.beginPath();x.moveTo(R,0);x.arcTo(W,0,W,H,R);x.arcTo(W,H,0,H,R);x.arcTo(0,H,0,0,R);x.arcTo(0,0,W,0,R);x.fill();
 x.fillStyle=fg;x.font='800 '+Math.round(H*(fs||0.55))+'px "Baloo 2", "Nunito", sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,W/2,H*0.54)});
 const m=new THREE.Mesh(geo('p',[w,h]),new THREE.MeshBasicMaterial({map:tex,transparent:true}));if(p)m.position.set(...p);if(r)m.rotation.set(...r);g.add(m);return m}
function picture(g,w,h,draw,p,r){const tex=canvasTex(256,Math.round(256*h/w),draw);const m=new THREE.Mesh(geo('p',[w,h]),new THREE.MeshBasicMaterial({map:tex}));if(p)m.position.set(...p);if(r)m.rotation.set(...r);g.add(m);return m}
// ---------- Figur (Chibi) ----------
function chibi(o){o=Object.assign({skin:0xffd9b8,hair:0x6b4a32,shirt:0x7cc6f0,pants:0x4f6fa8,shoe:0x6b4a3a,ears:'none',eye:0x2a2230},o||{});
 // Schwarze Katze: ganzer Körper im Fell, goldene Augen, Schnurrhaare, langer Schwanz
 const BC=o.ears==='blackcat';if(BC){const F=0x24222b;Object.assign(o,{skin:F,shirt:F,pants:F,shoe:F,sleeve:F,eye:0xf2c230,tail:'blackcat',muzzle:0x34313c})}
 const g=grp(),b=grp();g.add(b);const R={root:g,body:b};
 const leg=x=>{const l=grp();l.position.set(x,0.34,0);part(l,'c',[0.085,0.075,0.3,10],o.pants,[0,-0.15,0]);part(l,'s',[0.1,10,8],o.shoe,[0,-0.31,0.035],null,[1,0.6,1.35]);b.add(l);return l};
 R.legL=leg(-0.12);R.legR=leg(0.12);
 const torso=part(b,'c',[0.19,0.27,0.44,16],o.shirt,[0,0.56,0]);
 if(o.skirt)part(b,'k',[0.33,0.32,16],o.skirt,[0,0.47,0]);
 const arm=x=>{const a=grp();a.position.set(x,0.72,0);part(a,'c',[0.065,0.06,0.3,8],o.sleeve||o.shirt,[0,-0.14,0]);part(a,'s',[0.075,10,8],o.skin,[0,-0.3,0]);a.rotation.z=x>0?0.25:-0.25;b.add(a);return a};
 R.armL=arm(-0.25);R.armR=arm(0.25);
 const head=grp();head.position.set(0,1.08,0);b.add(head);R.head=head;
 part(head,'s',[0.43,24,18],o.skin,[0,0,0],null,[1.08,0.96,1]);
 const eye=x=>{part(head,'s',[0.058,12,10],o.eye,[x,0.02,0.39],null,BC?[1.15,1.35,0.55]:[1,1.4,0.55]);if(BC)part(head,'s',[0.02,8,6],0x111014,[x,0.02,0.425],null,[0.7,2.6,0.4]);part(head,'s',[0.02,8,6],0xffffff,[x+0.018,0.06,0.43])};eye(-0.14);eye(0.14);
 part(head,'s',[0.065,10,8],0xffa3a3,[-0.25,-0.1,0.32],null,[1,0.6,0.4]);part(head,'s',[0.065,10,8],0xffa3a3,[0.25,-0.1,0.32],null,[1,0.6,0.4]);
 part(head,'t',[0.045,0.014,6,10,PI],0x8a3d3d,[0,-0.11,0.41],[0,0,PI]);
 const e=o.ears;
 if(e==='none'||e==='human'){part(head,'h',[0.455,1.35],o.hair,[0,0.02,-0.03],[-0.5,0,0],[1.08,1,1.04]);part(head,'s',[0.16,12,10],o.hair,[-0.2,0.28,0.25],null,[1.3,0.7,0.8]);part(head,'s',[0.15,12,10],o.hair,[0.14,0.3,0.27],null,[1.3,0.65,0.8]);
  if(o.long)part(head,'s',[0.3,12,10],o.hair,[0,-0.15,-0.25],null,[1.3,1.2,0.8])}
 const snout=(c,nose)=>{part(head,'s',[0.16,14,10],c,[0,-0.1,0.36],null,[1.15,0.75,0.8]);part(head,'s',[0.05,10,8],nose||0x3a2a2a,[0,-0.04,0.48],null,[1.3,0.9,0.9])};
 if(BC){[-1,1].forEach(s=>{part(head,'k',[0.14,0.27,4],o.skin,[s*0.24,0.42,0],[0,PI/4,s*-0.3]);part(head,'k',[0.075,0.15,4],0xd98aa0,[s*0.24,0.41,0.05],[0,PI/4,s*-0.3]);
  [-0.04,0.03].forEach(dy=>part(head,'c',[0.005,0.005,0.3,4],0xe8e6ee,[s*0.3,-0.07+dy,0.4],[0,0,PI/2+s*dy*3]))});snout(o.muzzle,0xff8fa3)}
 if(e==='cat'){[-1,1].forEach(s=>{part(head,'k',[0.13,0.24,4],o.skin,[s*0.24,0.4,0],[0,PI/4,s*-0.3]);part(head,'k',[0.07,0.14,4],0xffb3c1,[s*0.24,0.39,0.05],[0,PI/4,s*-0.3])});snout(o.muzzle||0xfff3e6,0xff8fa3)}
 if(e==='bear'){[-1,1].forEach(s=>{part(head,'s',[0.13],o.skin,[s*0.3,0.34,-0.05]);part(head,'s',[0.07],o.inner||0xf2c9a0,[s*0.3,0.34,0.03],null,[1,1,0.5])});snout(o.muzzle||0xf5dcc0)}
 if(e==='rabbit'){[-1,1].forEach(s=>{part(head,'s',[0.1],o.skin,[s*0.13,0.62,-0.05],[0,0,s*-0.15],[0.8,2.6,0.6]);part(head,'s',[0.05],0xffb3c1,[s*0.13,0.62,0.0],[0,0,s*-0.15],[0.8,2.4,0.4])});snout(o.muzzle||0xffffff,0xff8fa3)}
 if(e==='dog'){[-1,1].forEach(s=>part(head,'s',[0.13],o.ear||0x7a5236,[s*0.42,0.05,0],[0,0,s*0.4],[0.7,1.6,0.9]));snout(o.muzzle||0xfff3e6)}
 if(e==='fox'){[-1,1].forEach(s=>{part(head,'k',[0.14,0.32,4],o.skin,[s*0.24,0.45,0],[0,PI/4,s*-0.25]);part(head,'k',[0.07,0.12,4],0x3a2a2a,[s*0.29,0.58,0],[0,PI/4,s*-0.25])});
  part(head,'k',[0.17,0.32,12],0xfff6ea,[0,-0.1,0.42],[PI/2,0,0]);part(head,'s',[0.05],0x2a2020,[0,-0.1,0.6])}
 if(e==='owl'){[-1,1].forEach(s=>part(head,'k',[0.08,0.2,4],o.skin,[s*0.3,0.42,0],[0,0,s*-0.4]));part(head,'k',[0.06,0.14,8],0xffb347,[0,-0.08,0.45],[PI/2+0.4,0,0]);
  [-1,1].forEach(s=>part(head,'t',[0.11,0.018,6,16],0x5a4632,[s*0.14,0.02,0.42]))}
 if(e==='duck'){part(head,'s',[0.14],0xffa833,[0,-0.1,0.42],null,[1.3,0.45,1])}
 if(e==='sheep'){for(let i=0;i<7;i++){const a=i/7*PI*2;part(head,'s',[0.17,10,8],0xffffff,[Math.cos(a)*0.32,0.25+Math.sin(a)*0.12,-0.05+Math.sin(a*2)*0.05])}}
 if(e==='mouse'){[-1,1].forEach(s=>{part(head,'c',[0.2,0.2,0.04,16],o.skin,[s*0.32,0.38,0],[PI/2,0,s*0.3]);part(head,'c',[0.13,0.13,0.045,16],0xffb3c1,[s*0.32,0.38,0.01],[PI/2,0,s*0.3])});snout(o.muzzle||0xffffff,0xff8fa3)}
 if(e==='lion'){part(head,'t',[0.44,0.16,10,20],o.mane||0xc8803a,[0,0,-0.05]);[-1,1].forEach(s=>part(head,'s',[0.1],o.skin,[s*0.3,0.36,0]));snout(o.muzzle||0xfff0d6)}
 if(e==='penguin'){part(head,'s',[0.33],0xffffff,[0,-0.06,0.18],null,[1.1,1,0.7]);part(head,'k',[0.06,0.16,8],0xffb347,[0,-0.06,0.48],[PI/2,0,0])}
 if(e==='turtle'){part(b,'s',[0.42,16,12],0x6f9e4f,[0,0.6,-0.22],null,[1,1,0.6]);part(b,'s',[0.3,8,6],0x8fbf6a,[0,0.75,-0.4],null,[1,1,0.4])}
 if(e==='giraffe'){[-1,1].forEach(s=>{part(head,'c',[0.03,0.03,0.25,6],o.skin,[s*0.13,0.5,0]);part(head,'s',[0.05],0x7a5236,[s*0.13,0.64,0])});snout(o.muzzle||0xf5dcc0)}
 if(e==='walrus'){snout(o.muzzle||0xc49a7c,0x3a2a2a);[-1,1].forEach(s=>part(head,'k',[0.03,0.25,6],0xffffff,[s*0.07,-0.3,0.42],[PI,0,0]))}
 if(o.tail){const tl=grp();tl.position.set(0,0.45,-0.22);b.add(tl);R.tail=tl;
  if(o.tail==='fox'){part(tl,'s',[0.16],o.skin,[0,0.05,-0.18],[0.6,0,0],[0.9,0.9,2]);part(tl,'s',[0.1],0xffffff,[0,0.18,-0.45])}
  else if(o.tail==='blackcat'){part(tl,'c',[0.045,0.04,0.42,8],o.skin,[0,0.12,-0.16],[-0.9,0,0]);part(tl,'c',[0.04,0.03,0.3,8],o.skin,[0,0.38,-0.3],[-0.2,0,0]);part(tl,'s',[0.04],o.skin,[0,0.53,-0.33])}
  else if(o.tail==='cat')part(tl,'c',[0.04,0.04,0.5,8],o.skin,[0,0.2,-0.15],[-0.7,0,0]);
  else part(tl,'s',[0.08],o.skin,[0,0,-0.05])}
 if(o.scarf){part(b,'t',[0.2,0.07,8,16],o.scarf,[0,0.8,0],[PI/2,0,0]);const sc=part(b,'b',[0.1,0.35,0.05],o.scarf,[0.12,0.55,-0.22],[0.3,0,0.2]);R.scarf=sc}
 if(o.hat==='crown'){const h=grp();h.position.set(0,0.42,0);head.add(h);part(h,'c',[0.2,0.2,0.14,12],C.gold);for(let i=0;i<6;i++){const a=i/6*PI*2;part(h,'k',[0.05,0.12,4],C.gold,[Math.cos(a)*0.17,0.12,Math.sin(a)*0.17])}part(h,'s',[0.04],C.red,[0,0.02,0.2])}
 if(o.hat==='top'){part(head,'c',[0.4,0.4,0.03,20],o.hatc||0x7a3fb0,[0,0.32,0],[-0.1,0,0]);part(head,'c',[0.25,0.25,0.42,20],o.hatc||0x7a3fb0,[0,0.54,-0.02],[-0.1,0,0]);part(head,'c',[0.255,0.255,0.08,20],C.gold,[0,0.38,-0.01],[-0.1,0,0])}
 if(o.hat==='cap')part(head,'h',[0.44,1.1],o.hatc||0x4f8a4f,[0,0.08,0],[-0.2,0,0],[1.1,0.9,1.1]);
 if(o.hat==='flat'){part(head,'c',[0.5,0.5,0.03,20],o.hatc||0xe8c070,[0,0.33,0]);part(head,'c',[0.27,0.3,0.16,20],o.hatc||0xe8c070,[0,0.42,0])}
 if(o.glasses){[-1,1].forEach(s=>part(head,'t',[0.08,0.012,6,14],0x333333,[s*0.14,0.02,0.42]))}
 if(o.cape)part(b,'c',[0.25,0.55,0.75,16,],o.cape,[0,0.45,-0.03],null,null);
 if(o.apron)part(b,'b',[0.36,0.4,0.05],o.apron,[0,0.5,0.22]);
 g.userData.rig=R;return g}
function animChar(c,t,spd,extra,ph){const R=c.userData.rig;if(!R)return;R.armL.rotation.set(0,0,-0.25);R.armR.rotation.set(0,0,0.25);R.armL.scale.setScalar(1);R.armR.scale.setScalar(1);R.body.rotation.set(0,0,0);R.head.rotation.set(0,0,0);const s=Math.min(1,spd);const w=Math.sin(t*(spd>1.2?14:9))*0.65*s;
 R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w*0.9;R.armR.rotation.x=w*0.9;
 R.body.position.y=Math.abs(Math.sin(t*(spd>1.2?14:9)))*0.06*s+(s<0.05?Math.sin(t*2)*0.012:0);
 R.head.rotation.z=Math.sin(t*4.5)*0.04*s;if(R.tail)R.tail.rotation.y=Math.sin(t*3)*0.4;
 if(extra==='talk'){R.head.rotation.x=Math.sin(t*8)*0.05;R.armR.rotation.z=0.4+Math.sin(t*5)*0.25}
 if(extra==='wave'){R.armR.rotation.z=1.9+Math.sin(t*12)*0.35;R.armR.rotation.x=-0.3}
 if(extra==='sit'){R.legL.rotation.x=R.legR.rotation.x=-1.4;R.body.position.y=-0.18}
 if(extra&&extra!=='talk'&&extra!=='wave'&&extra!=='sit'&&typeof applyPose==='function')applyPose(R,extra,ph||0,t)}
// ---------- Modellbibliothek ----------
const MD={
 letter:()=>{const g=grp();part(g,'b',[0.3,0.012,0.2],0xfff6e0,[0,0.006,0]);part(g,'b',[0.3,0.013,0.01],0xe0c9a0,[0,0.007,0],[0,0.6,0]);part(g,'c',[0.03,0.03,0.015,10],0xc94f4f,[0,0.016,0]);return g},
 key:()=>{const g=grp();part(g,'b',[0.3,0.06,0.04],C.woodD,[0,0,0]);part(g,'t',[0.05,0.015,6,12],C.gold,[0,-0.09,0.03]);part(g,'b',[0.02,0.12,0.012],C.gold,[0,-0.2,0.03]);part(g,'b',[0.05,0.02,0.012],C.gold,[0.02,-0.24,0.03]);return g},
 pots:()=>{const g=grp();for(let i=0;i<3;i++){part(g,'c',[0.16,0.11,0.24,10],0x2f6fd6,[i*0.5-0.5,0.12,0]);part(g,'s',[0.16,8,6],[0xe8394a,0xff7aa8,0xffffff][i],[i*0.5-0.5,0.3,0],null,[1,0.7,1]);part(g,'s',[0.12,8,6],0x4fae5b,[i*0.5-0.45,0.26,0.05],null,[1.2,0.6,1])}return g},
 tree:o=>{const g=grp();const lc=o.c||C.leaf;part(g,'c',[0.2,0.3,1.7,10],C.trunk,[0,0.85,0]);part(g,'s',[1.25,14,12],lc,[0,2.4,0]);part(g,'s',[0.85,12,10],lc,[0.75,2.0,0.3]);part(g,'s',[0.8,12,10],o.c2||C.leaf2,[-0.65,2.1,-0.3]);
  if(o.fruit)for(let i=0;i<9;i++){const a=i*2.4;part(g,'s',[0.13,8,6],o.fruit,[Math.cos(a)*1.1,2.0+Math.sin(i)*0.7,Math.sin(a)*1.1])}return g},
 pine:o=>{const g=grp();part(g,'c',[0.18,0.25,1,8],C.trunk,[0,0.5,0]);part(g,'k',[1.2,1.8,10],0x4aa35c,[0,1.8,0]);part(g,'k',[0.9,1.4,10],0x55b268,[0,2.7,0]);return g},
 bush:o=>{const g=grp();part(g,'s',[0.7,12,10],o.c||C.leaf2,[0,0.45,0],null,[1.2,0.8,1]);if(o.f)for(let i=0;i<5;i++)part(g,'s',[0.09,8,6],o.f,[Math.cos(i*1.3)*0.6,0.7+Math.sin(i)*0.15,Math.sin(i*1.3)*0.5]);return g},
 fountain:()=>{const g=grp();part(g,'c',[2.7,2.9,0.6,28],C.stone,[0,0.3,0]);part(g,'c',[2.4,2.4,0.06,28],C.water,[0,0.6,0]);part(g,'c',[0.35,0.45,1.7,12],C.stone,[0,1.2,0]);
  part(g,'c',[1.05,0.6,0.28,20],C.stone,[0,2.0,0]);part(g,'c',[0.9,0.9,0.04,20],C.water,[0,2.13,0]);const w=part(g,'s',[0.28,12,10],0xbfeaff,[0,2.4,0]);w.name='bob';
  for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'k',[0.08,0.5,6],0xbfeaff,[Math.cos(a)*1.2,0.85,Math.sin(a)*1.2],[Math.sin(a)*0.4,0,-Math.cos(a)*0.4])}return g},
 farola:()=>{const g=grp();part(g,'c',[0.08,0.11,3.2,8],C.dark,[0,1.6,0]);part(g,'b',[0.48,0.55,0.48],C.dark,[0,3.35,0]);const b=part(g,'s',[0.2,10,8],0xfff1a8,[0,3.32,0],null,null,{emissive:0x000000});b.name='bulb';
  part(g,'k',[0.42,0.32,4],C.dark,[0,3.78,0],[0,PI/4,0]);return g},
 bench:o=>{const g=grp();part(g,'b',[1.8,0.12,0.55],o.c||C.wood,[0,0.5,0]);part(g,'b',[1.8,0.42,0.1],o.c||C.wood,[0,0.85,-0.25]);[-0.75,0.75].forEach(x=>part(g,'b',[0.1,0.5,0.5],C.dark,[x,0.25,0]));return g},
 statue:()=>{const g=grp();part(g,'b',[1.6,1.3,1.6],C.stoneD,[0,0.65,0]);const k=chibi({skin:0xd8d2c4,hair:0xd8d2c4,shirt:0xd8d2c4,pants:0xd8d2c4,shoe:0xd8d2c4,hat:'crown',eye:0x9b9484});k.scale.setScalar(1.3);k.position.y=1.3;g.add(k);return g},
 building:o=>{const g=grp();const w=o.w||9,d=o.d||8,h=o.h||5;part(g,'b',[w,h,d],o.wall||C.wall,[0,h/2,0]);
  const r=(d+1)/1.732;part(g,'c',[r,r,w+0.6,3],o.roof||C.roofR,[0,h+r*0.5,0],[-PI/2,0,PI/2]);
  if(o.chimney)part(g,'b',[0.8,1.8,0.8],0xb0644a,[w*0.28,h+1.4,-d*0.15]);
  part(g,'b',[1.5,2.4,0.14],o.door||0x2f6fd6,[0,1.2,d/2+0.04]);part(g,'b',[1.7,0.16,0.18],0xfdf9f2,[0,2.48,d/2+0.06]);part(g,'s',[0.07],C.gold,[0.5,1.2,d/2+0.14]);
  [-1,1].forEach(s=>{part(g,'b',[1.4,1.2,0.12],0xbfe6ff,[s*w*0.3,2.3,d/2+0.05]);part(g,'b',[1.6,0.14,0.2],C.white,[s*w*0.3,1.65,d/2+0.1]);
   if(h>6)part(g,'b',[1.4,1.2,0.12],0xbfe6ff,[s*w*0.3,5.2,d/2+0.05])});
  if(o.pots!==false)[-1,1].forEach(s=>{for(let i=0;i<3;i++){const px=s*w*0.3-0.45+i*0.45;part(g,'c',[0.11,0.08,0.18,10],0x2f6fd6,[px,1.85,d/2+0.12]);part(g,'s',[0.1,8,6],[0xe8394a,0xff7aa8,0xe8394a][i],[px,2.0,d/2+0.12],null,[1,0.7,1]);part(g,'s',[0.08,8,6],0x4fae5b,[px+0.05,1.97,d/2+0.16],null,[1,0.5,1])}});
  if(o.awning){for(let i=0;i<6;i++)part(g,'b',[w*0.8/6,0.1,1.3],i%2?C.white:o.awning,[-w*0.4+w*0.8/6*(i+0.5),3.3,d/2+0.6],[0.35,0,0])}
  if(o.sign)sign(g,o.sign,Math.min(w*0.75,o.sign.length*0.55+1),0.9,o.signbg||'#fffaf0',o.signfg||'#5a3e2b',[0,o.awning?4.05:3.4,d/2+0.12]);
  if(o.cross){const cr=grp();cr.position.set(w/2-0.6,h-0.6,d/2+0.25);part(cr,'b',[0.9,0.3,0.12],0x3ccf6e,null,null,null,{emissive:0x1a7a3a});part(cr,'b',[0.3,0.9,0.12],0x3ccf6e,null,null,null,{emissive:0x1a7a3a});g.add(cr)}
  return g},
 townhall:()=>{const g=grp();part(g,'b',[12,6,8],C.wallY,[0,3,0]);part(g,'b',[12.6,0.6,8.6],C.roofB,[0,6.3,0]);part(g,'b',[3.2,4,3.2],C.wallY,[0,8.6,0]);part(g,'k',[2.7,2.6,4],C.roofB,[0,11.9,0],[0,PI/4,0]);
  part(g,'c',[1.15,1.15,0.12,24],C.white,[0,8.8,1.62],[PI/2,0,0]);part(g,'b',[0.08,0.8,0.06],C.black,[0,9.1,1.72]);part(g,'b',[0.6,0.08,0.06],C.black,[0.25,8.8,1.72]);
  part(g,'b',[1.8,2.8,0.14],C.woodD,[0,1.4,4.05]);for(const x of [-4.2,-2.2,2.2,4.2]){part(g,'b',[1.2,1.6,0.12],0xbfe6ff,[x,3.6,4.05]);part(g,'c',[0.3,0.3,6,10],C.white,[x>0?x+1:x-1,3,4.2])}
  sign(g,'AYUNTAMIENTO',6,0.8,'#fffaf0','#3f5e9e',[0,5.4,4.1]);const f=grp();f.position.set(0,6.6,3.8);part(f,'c',[0.04,0.04,2.4,6],C.dark,[0,1.2,0]);part(f,'b',[1.1,0.36,0.03],0xe8443a,[0.55,2.1,0]);part(f,'b',[1.1,0.3,0.035],0xffd24a,[0.55,2.1,0]);g.add(f);return g},
 kiosk:()=>{const g=grp();part(g,'c',[1.3,1.3,2.3,6],0x5fb07a,[0,1.15,0]);part(g,'k',[1.9,1.1,6],C.roofR,[0,2.85,0]);part(g,'b',[1.6,0.8,0.5],C.white,[0,1.1,1.2]);
  for(let i=0;i<4;i++)part(g,'b',[0.34,0.04,0.45],[0xffffff,0xf2f2f2,0xffe0e0,0xe0f0ff][i],[-0.6+i*0.4,1.53,1.2],[0,0.1*i,0]);return g},
 buzon:()=>{const g=grp();part(g,'c',[0.07,0.07,0.6,8],C.dark,[0,0.3,0]);part(g,'b',[0.6,0.85,0.5],0xffd21f,[0,1.0,0]);part(g,'c',[0.3,0.3,0.6,16,],0xffd21f,[0,1.42,0],[0,0,PI/2],[1,1,1]);part(g,'b',[0.36,0.05,0.04],C.black,[0,1.15,0.26]);return g},
 papelera:()=>{const g=grp();part(g,'c',[0.3,0.25,0.85,14],0x4f9e64,[0,0.43,0]);part(g,'t',[0.3,0.04,6,16],0x3f7e50,[0,0.86,0],[PI/2,0,0]);return g},
 cartel:o=>{const g=grp();[-0.85,0.85].forEach(x=>part(g,'c',[0.06,0.06,2.2,8],C.woodD,[x,1.1,0]));part(g,'b',[2,1.4,0.1],C.wood,[0,1.6,0]);
  picture(g,1.8,1.2,(x,W,H)=>{x.fillStyle='#bfe8a4';x.fillRect(0,0,W,H);x.fillStyle='#f3e1b5';x.fillRect(0,H*0.6,W,H*0.12);x.fillRect(W*0.46,0,W*0.08,H);x.fillStyle='#74cdf2';x.beginPath();x.arc(W/2,H*0.45,14,0,7);x.fill();
   x.fillStyle='#5a3e2b';x.font='bold 15px Nunito, sans-serif';x.fillText('Plaza',W/2-18,H*0.33);x.fillText('Mercado',8,22);x.fillText('Parque',8,H*0.45);x.fillText('Bus',W-40,H*0.9);x.fillText('Casa',10,H*0.88);x.fillText('Café',W-48,24);
   x.fillStyle='#ec5b5b';x.beginPath();x.arc(W*0.38,H*0.4,6,0,7);x.fill()},[0,1.6,0.06]);return g},
 paloma:()=>{const g=grp();part(g,'s',[0.16,10,8],0xb9bcc8,[0,0.18,0],null,[1,0.85,1.4]);part(g,'s',[0.1,10,8],0x8f93a6,[0,0.34,0.17]);part(g,'k',[0.03,0.08,6],C.orange,[0,0.33,0.29],[PI/2,0,0]);part(g,'s',[0.03,6,6],C.black,[0.06,0.37,0.23]);return g},
 dog:o=>{const g=grp();const c=o.c||0xd9a066;part(g,'s',[0.3,12,10],c,[0,0.45,0],null,[1,0.85,1.45]);part(g,'s',[0.26,12,10],c,[0,0.75,0.4]);part(g,'s',[0.12,10,8],0xfff3e6,[0,0.68,0.6],null,[1.1,0.8,1]);part(g,'s',[0.05],C.black,[0,0.72,0.7]);
  [-1,1].forEach(s=>{part(g,'s',[0.1],0x7a5236,[s*0.22,0.82,0.36],null,[0.6,1.4,0.8]);part(g,'s',[0.04],C.black,[s*0.1,0.82,0.6])});[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.07,0.07,0.3,8],c,[a*0.14,0.15,b2*0.25]));
  const t=part(g,'c',[0.04,0.03,0.3,6],c,[0,0.6,-0.45],[-0.7,0,0]);t.name='wag';return g},
 table:o=>{const g=grp();if(o.sq){part(g,'b',[o.w||1.4,0.08,o.d||0.9],o.c||C.wood,[0,0.76,0]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'b',[0.08,0.76,0.08],o.c||C.woodD,[a*((o.w||1.4)/2-0.1),0.38,b2*((o.d||0.9)/2-0.1)]))}
  else{part(g,'c',[0.6,0.6,0.06,20],o.c||C.white,[0,0.76,0]);part(g,'c',[0.05,0.05,0.76,8],C.dark,[0,0.38,0]);part(g,'c',[0.3,0.3,0.04,12],C.dark,[0,0.02,0])}return g},
 chair:o=>{const g=grp();const c=o.c||C.wood;part(g,'b',[0.46,0.06,0.46],c,[0,0.46,0]);part(g,'b',[0.46,0.5,0.06],c,[0,0.72,-0.2]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'b',[0.05,0.46,0.05],C.dark,[a*0.19,0.23,b2*0.19]));return g},
 sombrilla:o=>{const g=grp();part(g,'c',[0.04,0.04,2.4,6],C.white,[0,1.2,0]);part(g,'k',[1.5,0.6,8],o.c||0xff8a7a,[0,2.4,0]);part(g,'k',[1.52,0.3,8],C.white,[0,2.25,0],[0,PI/8,0]);return g},
 cup:o=>{const g=grp();part(g,'c',[0.075,0.06,0.1,12],o.c||C.white,[0,0.05,0]);part(g,'c',[0.065,0.065,0.01,12],o.fill||0x8a5a3a,[0,0.095,0]);part(g,'t',[0.035,0.012,6,10],o.c||C.white,[0.08,0.05,0]);part(g,'c',[0.12,0.12,0.012,14],C.white,[0,0.003,0]);return g},
 glass:o=>{const g=grp();part(g,'c',[0.06,0.05,0.16,12],0xdff6ff,[0,0.08,0],null,null,{transparent:true,opacity:0.6});part(g,'c',[0.052,0.048,o.full===false?0.01:0.12,12],o.fill||0xbfeaff,[0,o.full===false?0.01:0.065,0]);return g},
 spoon:()=>{const g=grp();part(g,'b',[0.02,0.01,0.16],C.metal,[0,0.01,0]);part(g,'s',[0.025,8,6],C.metal,[0,0.01,0.09],null,[1,0.3,1.4]);return g},
 plate:o=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],o.c||C.white,[0,0.015,0]);if(o.food)part(g,'s',[0.09,10,8],o.food,[0,0.06,0],null,[1.4,0.6,1]);return g},
 sandwich:()=>{const g=grp();part(g,'c',[0.07,0.07,0.34,10],0xe9b872,[0,0.08,0],[0,0,PI/2]);part(g,'b',[0.3,0.03,0.1],0x7ac46a,[0,0.07,0]);return g},
 sugar:()=>{const g=grp();part(g,'c',[0.07,0.07,0.1,12],C.white,[0,0.05,0]);part(g,'s',[0.06,8,6],C.white,[0,0.11,0],null,[1,0.5,1]);return g},
 stall:o=>{const g=grp();part(g,'b',[2.6,0.12,1.2],C.wood,[0,0.9,0]);part(g,'b',[2.6,0.8,0.08],C.woodD,[0,0.45,0.58]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'c',[0.05,0.05,2.4,6],C.white,[a*1.25,1.2,b2*0.55]));
  for(let i=0;i<6;i++)part(g,'b',[2.8/6,0.08,1.6],i%2?C.white:(o.c||C.red),[-1.4+2.8/6*(i+0.5),2.45,0.1],[0.2,0,0]);return g},
 crate:o=>{const g=grp();part(g,'b',[0.75,0.25,0.55],C.wood,[0,0.125,0]);const f=FRUIT[o.f]||FRUIT.apple;f(g);return g},
 balanza:()=>{const g=grp();part(g,'b',[0.4,0.15,0.3],C.white,[0,0.075,0]);part(g,'c',[0.04,0.04,0.15,8],C.metal,[0,0.22,0]);part(g,'c',[0.2,0.18,0.03,16],C.metal,[0,0.3,0]);part(g,'b',[0.15,0.08,0.01],0x9fe6a0,[0,0.08,0.151]);return g},
 basket:()=>{const g=grp();part(g,'c',[0.3,0.22,0.28,14],0xc9965a,[0,0.14,0]);part(g,'t',[0.25,0.025,6,16,PI],0xa87a45,[0,0.28,0]);for(let i=0;i<4;i++)part(g,'s',[0.08,8,6],[C.red,C.orange,C.yellow,0x8bd36a][i],[Math.cos(i*1.6)*0.13,0.3,Math.sin(i*1.6)*0.1]);return g},
 car:o=>{const g=grp();const c=o.c||0xff7f7f;part(g,'b',[1.8,0.6,3.4],c,[0,0.6,0]);part(g,'b',[1.6,0.6,1.8],c,[0,1.15,-0.2]);part(g,'b',[1.62,0.45,1.5],0xcdefff,[0,1.17,-0.2]);
  [[-1,1.1],[1,1.1],[-1,-1.1],[1,-1.1]].forEach(([a,b2])=>part(g,'c',[0.36,0.36,0.25,14],C.black,[a*0.88,0.36,b2],[0,0,PI/2]));part(g,'s',[0.12,8,6],0xfff3a0,[-0.6,0.65,1.7]);part(g,'s',[0.12,8,6],0xfff3a0,[0.6,0.65,1.7]);return g},
 bike:o=>{const g=grp();[-0.55,0.55].forEach(z=>part(g,'t',[0.33,0.04,6,18],C.black,[0,0.36,z],[0,PI/2,0]));part(g,'b',[0.05,0.05,1.0],o.c||0x3fa9f5,[0,0.6,0],[0.25,0,0]);part(g,'b',[0.05,0.5,0.05],o.c||0x3fa9f5,[0,0.6,-0.2]);
  part(g,'b',[0.1,0.05,0.25],C.black,[0,0.88,-0.22]);part(g,'b',[0.5,0.04,0.04],C.dark,[0,0.95,0.45]);part(g,'c',[0.025,0.025,0.55,6],C.dark,[0,0.68,0.5]);return g},
 semaforo:()=>{const g=grp();part(g,'c',[0.07,0.07,3,8],C.dark,[0,1.5,0]);part(g,'b',[0.42,1.15,0.32],0x2e3440,[0,3.1,0]);
  [['r',0xff4d4d,3.45],['y',0xffc83d,3.1],['g',0x3ddc7b,2.75]].forEach(([n,c,y])=>{const m=part(g,'s',[0.13,10,8],c,[0,y,0.16],null,[1,1,0.5],{emissive:0x000000});m.material=m.material.clone();m.name='L'+n});return g},
 senal:()=>{const g=grp();part(g,'c',[0.05,0.05,2.4,8],C.metal,[0,1.2,0]);sign(g,'P',0.7,0.7,'#2f6fd6','#ffffff',[0,2.35,0.03],null,0.7);part(g,'b',[0.75,0.06,0.02],0xe84040,[0,2.35,0.045],[0,0,-PI/4]);return g},
 busstop:()=>{const g=grp();part(g,'b',[3.6,0.12,1.6],0x3cb4a8,[0,2.6,0]);[-1.7,1.7].forEach(x=>part(g,'b',[0.1,2.6,0.1],C.dark,[x,1.3,-0.7]));part(g,'b',[3.4,1.8,0.06],0xd6f3ff,[0,1.5,-0.72],null,null,{transparent:true,opacity:0.55});
  part(g,'b',[2.4,0.1,0.45],C.wood,[0,0.55,-0.4]);part(g,'c',[0.05,0.05,3.2,8],C.dark,[2.1,1.6,0.6]);sign(g,'BUS 612',1.2,0.5,'#3cb4a8','#ffffff',[2.1,3.0,0.65],null,0.5);
  picture(g,0.9,1.1,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#3cb4a8';x.fillRect(0,0,W,40);x.fillStyle='#fff';x.font='bold 22px Nunito';x.fillText('HORARIO',20,28);x.fillStyle='#333';x.font='18px Nunito';['Pueblo  :00','Campo  :10','Desierto :20','Pueblo  :30'].forEach((t,i)=>x.fillText(t,16,74+i*44))},[-1.0,1.5,-0.68]);return g},
 crosswalk:()=>{const g=grp();for(let i=0;i<6;i++){const m=part(g,'p',[0.6,6.4],C.white,[-1.75+i*0.7,0.02,0],[-PI/2,0,0]);m.castShadow=false}return g},
 bus:()=>{const g=grp();part(g,'b',[2.6,2.4,9],0x3cb4a8,[0,1.6,0]);part(g,'b',[2.64,0.8,8.2],0xd8f4ff,[0,2.1,-0.2]);part(g,'b',[2.4,0.9,0.06],0xd8f4ff,[0,2.1,4.52]);part(g,'b',[2.66,0.25,9.04],C.white,[0,1.45,0]);
  [[-1,3],[1,3],[-1,-3],[1,-3]].forEach(([a,b2])=>part(g,'c',[0.5,0.5,0.35,16],C.black,[a*1.25,0.5,b2],[0,0,PI/2]));sign(g,'612 · PUEBLO ESTRELLA',2.2,0.35,'#20302e','#ffe680',[0,2.75,4.53],null,0.6);
  part(g,'s',[0.15,8,6],0xfff3a0,[-0.9,0.9,4.5]);part(g,'s',[0.15,8,6],0xfff3a0,[0.9,0.9,4.5]);return g},
 rosebush:o=>{const g=grp();part(g,'s',[0.65,12,10],0x4c9e57,[0,0.5,0],null,[1.2,0.85,1]);for(let i=0;i<8;i++){const a=i*0.8;part(g,'s',[0.12,8,6],o.c||0xe8475f,[Math.cos(a)*0.55,0.65+Math.sin(i*1.7)*0.2,Math.sin(a)*0.45])}return g},
 rose:o=>{const g=grp();part(g,'c',[0.025,0.03,0.6,6],0x3f8e4a,[0,0.3,0]);part(g,'s',[0.07,8,6],0x5bb062,[0.06,0.3,0],null,[1.6,0.5,0.8]);
  const h=grp();h.position.y=0.66;g.add(h);part(h,'s',[0.13,12,10],o.c||0xe23b52,[0,0,0]);for(let i=0;i<5;i++){const a=i/5*PI*2;part(h,'s',[0.09,8,6],o.c||0xe23b52,[Math.cos(a)*0.1,0.02,Math.sin(a)*0.1],null,[1,1.2,0.6])}
  if(o.face){part(h,'s',[0.022],C.black,[-0.05,0.0,0.13]);part(h,'s',[0.022],C.black,[0.05,0.0,0.13])}g.userData.head=h;return g},
 dome:()=>{const g=grp();part(g,'h',[0.4],0xdff6ff,[0,0,0],null,[1,1.4,1],{transparent:true,opacity:0.35});part(g,'s',[0.06],0xdff6ff,[0,0.58,0],null,null,{transparent:true,opacity:0.6});return g},
 screen:()=>{const g=grp();[-0.42,0,0.42].forEach((x,i)=>part(g,'b',[0.42,1.0,0.04],[0xfbe7c6,0xf6d6a8,0xfbe7c6][i],[x,0.55,Math.abs(x)*0.25],[0,i===0?0.6:i===2?-0.6:0,0]));return g},
 wateringcan:()=>{const g=grp();part(g,'c',[0.16,0.18,0.28,14],0x6ab0e6,[0,0.14,0]);part(g,'c',[0.025,0.04,0.35,8],0x6ab0e6,[0.2,0.22,0],[0,0,-0.9]);part(g,'t',[0.1,0.02,6,12,PI],0x4f8fc4,[0,0.3,0]);return g},
 caterpillar:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'s',[0.07,8,6],i%2?0x9be15d:0x7cc84a,[0,0.07,-i*0.11]);part(g,'s',[0.02],C.black,[0.03,0.11,0.06]);part(g,'s',[0.02],C.black,[-0.03,0.11,0.06]);return g},
 butterfly:o=>{const g=grp();const w=grp();w.name='wings';g.add(w);[-1,1].forEach(s=>{const x=part(w,'s',[0.16,8,6],o.c||0xffb3e0,[s*0.15,0,0],null,[1,0.15,0.8]);x.name='w'+s});part(g,'c',[0.02,0.02,0.2,6],C.dark,[0,0,0],[PI/2,0,0]);return g},
 pond:()=>{const g=grp();const m=part(g,'q',[3.2,32],C.water,[0,0.03,0],[-PI/2,0,0]);m.castShadow=false;part(g,'t',[3.2,0.25,6,32],C.stone,[0,0.05,0],[PI/2,0,0]);for(let i=0;i<3;i++)part(g,'c',[0.3,0.3,0.03,10],0x5fb062,[Math.cos(i*2)*2,0.05,Math.sin(i*2)*1.8]);return g},
 duck:()=>{const g=grp();part(g,'s',[0.22,10,8],C.white,[0,0.15,0],null,[1,0.7,1.3]);part(g,'s',[0.14,10,8],C.white,[0,0.38,0.2]);part(g,'b',[0.1,0.05,0.14],C.orange,[0,0.36,0.36]);part(g,'s',[0.025],C.black,[0.07,0.42,0.28]);return g},
 swing:()=>{const g=grp();[-1.2,1.2].forEach(x=>{part(g,'c',[0.06,0.06,2.6,8],0xec7a5a,[x,1.25,0.4],[-0.15,0,0]);part(g,'c',[0.06,0.06,2.6,8],0xec7a5a,[x,1.25,-0.4],[0.15,0,0])});part(g,'c',[0.06,0.06,2.5,8],0xec7a5a,[0,2.5,0],[0,0,PI/2]);
  const s=grp();s.name='seat';s.position.set(0,2.5,0);g.add(s);[-0.25,0.25].forEach(x=>part(s,'c',[0.015,0.015,1.8,4],C.dark,[x,-0.9,0]));part(s,'b',[0.6,0.06,0.3],0x5ab0ea,[0,-1.8,0]);return g},
 slide:()=>{const g=grp();part(g,'b',[0.8,0.08,3],0xffc94d,[0,1.0,0.6],[-0.55,0,0]);part(g,'b',[0.8,1.6,0.8],0x5ab0ea,[0,0.8,-1.4]);for(let i=0;i<4;i++)part(g,'b',[0.6,0.06,0.15],C.white,[0,0.3+i*0.4,-1.9]);return g},
 shovel:()=>{const g=grp();part(g,'c',[0.025,0.025,1.0,6],C.wood,[0,0.6,0],[0.2,0,0]);part(g,'b',[0.22,0.28,0.03],C.metal,[0,0.12,-0.1],[0.2,0,0]);return g},
 seedbag:()=>{const g=grp();part(g,'b',[0.3,0.4,0.15],0xe8d2a0,[0,0.2,0]);for(let i=0;i<4;i++)part(g,'s',[0.03,6,4],0x7a5236,[0.2+i*0.04,0.03,0.1-i*0.05]);return g},
 bee:()=>{const g=grp();part(g,'s',[0.08,8,6],C.yellow,[0,0,0],null,[1,0.9,1.3]);part(g,'t',[0.07,0.015,4,12],C.black,[0,0,0.02]);[-1,1].forEach(s=>part(g,'s',[0.05,6,4],0xffffff,[s*0.06,0.07,0],null,[1,0.3,0.7],{transparent:true,opacity:0.7}));return g},
 flowerbed:o=>{const g=grp();part(g,'b',[o.w||3,0.3,o.d||1.2],0x8a5a3b,[0,0.15,0]);for(let i=0;i<14;i++)part(g,'s',[0.1,8,6],[0xff8fb1,C.yellow,0xffffff,0xb48bff][i%4],[(Math.random()-0.5)*(o.w||3)*0.9,0.4,(Math.random()-0.5)*(o.d||1.2)*0.8]);return g},
 // Innenraum
 room:o=>{const g=grp();const w=o.w,d=o.d;const fl=part(g,'b',[w,0.2,d],o.floor||0xe9c9a0,[0,-0.1,0]);fl.castShadow=false;part(g,'b',[w,o.h||3.2,0.3],o.wall||C.wall,[0,(o.h||3.2)/2,-d/2-0.15]);
  [-1,1].forEach(s=>part(g,'b',[0.3,o.h||3.2,d],o.wall||C.wall,[s*(w/2+0.15),(o.h||3.2)/2,0]));part(g,'b',[w+0.6,0.4,0.3],o.trim||C.wood,[0,0.2,-d/2-0.1]);return g},
 wall:o=>{const g=grp();part(g,'b',[o.w||0.2,o.h||2.4,o.d||4],o.c||C.wall,[0,(o.h||2.4)/2,0]);return g},
 fridge:()=>{const g=grp();part(g,'b',[0.85,1.9,0.7],0xf4f8fb,[0,0.95,0]);part(g,'b',[0.86,0.03,0.71],0xc9d3de,[0,1.25,0]);part(g,'b',[0.05,0.4,0.05],C.metal,[0.33,1.5,0.37]);part(g,'b',[0.05,0.3,0.05],C.metal,[0.33,0.9,0.37]);
  part(g,'s',[0.05],C.red,[-0.2,1.6,0.36]);part(g,'s',[0.05],C.yellow,[-0.05,1.45,0.36]);return g},
 stove:()=>{const g=grp();part(g,'b',[0.85,0.9,0.7],0xf4f8fb,[0,0.45,0]);part(g,'b',[0.86,0.04,0.71],C.dark,[0,0.92,0]);[[-0.2,-0.15],[0.2,-0.15],[-0.2,0.15],[0.2,0.15]].forEach(([x,z])=>part(g,'t',[0.1,0.02,6,14],C.black,[x,0.95,z],[PI/2,0,0]));
  part(g,'b',[0.6,0.4,0.03],0x333344,[0,0.45,0.36]);return g},
 pan:()=>{const g=grp();part(g,'c',[0.2,0.17,0.06,16],C.dark,[0,0.03,0]);part(g,'c',[0.025,0.025,0.35,6],C.woodD,[0.33,0.05,0],[0,0,PI/2]);part(g,'s',[0.06,8,6],C.white,[0,0.06,0],null,[1.4,0.3,1.4]);part(g,'s',[0.03,8,6],C.yellow,[0,0.08,0]);return g},
 pot:()=>{const g=grp();part(g,'c',[0.18,0.18,0.24,16],0xd04848,[0,0.12,0]);part(g,'c',[0.19,0.19,0.03,16],0xb83a3a,[0,0.25,0]);part(g,'s',[0.03],C.dark,[0,0.28,0]);return g},
 counter:o=>{const g=grp();part(g,'b',[o.w||1.6,0.9,0.7],o.c||0xe6d2b5,[0,0.45,0]);part(g,'b',[(o.w||1.6)+0.05,0.06,0.75],o.top||0xf7f3ec,[0,0.93,0]);if(o.sink){part(g,'b',[0.6,0.04,0.45],C.metal,[0,0.965,0]);part(g,'c',[0.03,0.03,0.3,6],C.metal,[0,1.1,-0.25]);part(g,'c',[0.025,0.025,0.18,6],C.metal,[0,1.25,-0.17],[PI/2,0,0])}return g},
 knife:()=>{const g=grp();part(g,'b',[0.03,0.01,0.12],C.dark,[0,0.01,-0.06]);part(g,'b',[0.035,0.005,0.16],C.metal,[0,0.01,0.08]);return g},
 fork:()=>{const g=grp();part(g,'b',[0.02,0.01,0.16],C.metal,[0,0.01,0]);for(let i=0;i<3;i++)part(g,'b',[0.006,0.008,0.06],C.metal,[-0.012+i*0.012,0.01,0.1]);return g},
 egg:()=>{const g=grp();part(g,'c',[0.12,0.1,0.06,12],0xc9965a,[0,0.03,0]);for(let i=0;i<3;i++)part(g,'s',[0.045,8,6],0xfff8ec,[-0.05+i*0.05,0.08,0],null,[1,1.3,1]);return g},
 milk:()=>{const g=grp();part(g,'b',[0.12,0.25,0.12],C.white,[0,0.125,0]);part(g,'b',[0.122,0.08,0.122],0x5ab0ea,[0,0.12,0]);part(g,'k',[0.09,0.06,4],C.white,[0,0.28,0],[0,PI/4,0]);return g},
 cheese:()=>{const g=grp();part(g,'c',[0.16,0.16,0.1,3],0xffd75e,[0,0.05,0]);part(g,'s',[0.02],0xe8b840,[0.05,0.1,0]);return g},
 microwave:()=>{const g=grp();part(g,'b',[0.55,0.32,0.38],0x5a5f6e,[0,0.16,0]);part(g,'b',[0.35,0.22,0.02],0x2a2e3a,[-0.06,0.16,0.2]);part(g,'b',[0.08,0.2,0.02],0x9fe6a0,[0.19,0.16,0.2]);return g},
 sofa:o=>{const g=grp();const c=o.c||0x8fb8e8;part(g,'b',[2.2,0.45,0.9],c,[0,0.3,0]);part(g,'b',[2.2,0.6,0.25],c,[0,0.7,-0.35]);[-1,1].forEach(s=>part(g,'b',[0.25,0.55,0.9],c,[s*1.1,0.45,0]));part(g,'s',[0.2,8,6],0xffd0e0,[-0.6,0.65,-0.1],null,[1,1,0.5]);return g},
 tv:()=>{const g=grp();part(g,'b',[1.6,0.5,0.4],C.woodD,[0,0.25,0]);part(g,'b',[1.3,0.78,0.06],C.black,[0,0.95,0]);part(g,'b',[1.2,0.68,0.01],0x6fd0ff,[0,0.95,0.035]);return g},
 armchair:o=>{const g=grp();const c=o.c||0xf2a65a;part(g,'b',[0.9,0.45,0.85],c,[0,0.3,0]);part(g,'b',[0.9,0.65,0.22],c,[0,0.75,-0.32]);[-1,1].forEach(s=>part(g,'b',[0.18,0.55,0.85],c,[s*0.45,0.45,0]));return g},
 lamp:()=>{const g=grp();part(g,'c',[0.2,0.2,0.04,12],C.dark,[0,0.02,0]);part(g,'c',[0.025,0.025,1.5,6],C.dark,[0,0.77,0]);const s=part(g,'c',[0.15,0.28,0.32,14,],0xfff1c4,[0,1.55,0],null,null,{emissive:0x332a10});return g},
 rug:o=>{const g=grp();const m=part(g,'c',[o.r||1.2,o.r||1.2,0.02,28],o.c||0xf6b6c8,[0,0.01,0]);m.castShadow=false;part(g,'t',[(o.r||1.2)*0.75,0.03,4,28],C.white,[0,0.02,0],[PI/2,0,0]);return g},
 shelf:o=>{const g=grp();const w=o.w||2,h=o.h||2.2;part(g,'b',[w,h,0.4],o.c||C.wood,[0,h/2,0]);for(let i=1;i<4;i++)part(g,'b',[w-0.1,0.05,0.38],C.woodD,[0,i*h/4,0.03]);
  if(o.books!==false)for(let r=0;r<3;r++)for(let i=0;i<Math.floor(w*5);i++)if(Math.random()>0.2)part(g,'b',[0.12,0.34+Math.random()*0.1,0.28],[C.red,C.blue,C.yellow,0x8bd36a,C.purple,C.orange][(i+r)%6],[-w/2+0.15+i*0.19,r*h/4+0.24,0.05]);return g},
 book:o=>{const g=grp();part(g,'b',[0.35,0.06,0.48],o.c||0x3f6fd6,[0,0.03,0]);part(g,'b',[0.33,0.05,0.46],C.cream,[0.01,0.03,0]);return g},
 plant:()=>{const g=grp();part(g,'c',[0.2,0.15,0.35,12],0xd9774f,[0,0.175,0]);for(let i=0;i<5;i++)part(g,'s',[0.16,8,6],C.leaf,[Math.cos(i*1.3)*0.12,0.5+i*0.08,Math.sin(i*1.3)*0.12],null,[0.7,1.3,0.7]);return g},
 painting:o=>{const g=grp();part(g,'b',[1.3,1.0,0.06],C.gold,[0,0,0]);picture(g,1.15,0.85,o.draw,[0,0,0.04]);return g},
 bed:o=>{const g=grp();part(g,'b',[1.3,0.35,2.1],C.wood,[0,0.25,0]);part(g,'b',[1.3,0.9,0.1],C.wood,[0,0.55,-1.0]);part(g,'b',[1.2,0.2,1.95],C.white,[0,0.5,0]);return g},
 pillow:()=>{const g=grp();part(g,'s',[0.3,10,8],0xfff6f0,[0,0.08,0],null,[1.3,0.35,0.7]);return g},
 blanket:o=>{const g=grp();part(g,'b',[1.25,0.08,1.2],o.c||0x8fd0b0,[0,0.04,0]);return g},
 wardrobe:()=>{const g=grp();part(g,'b',[1.4,2.2,0.6],0xd9b48a,[0,1.1,0]);part(g,'b',[0.02,2.0,0.02],C.woodD,[0,1.1,0.31]);[-0.1,0.1].forEach(x=>part(g,'s',[0.04],C.gold,[x,1.1,0.32]));return g},
 clothes:()=>{const g=grp();part(g,'b',[0.4,0.08,0.35],0xe87878,[0,0.04,0]);part(g,'b',[0.38,0.07,0.3],0x6fa8e0,[0.02,0.11,0]);part(g,'b',[0.35,0.06,0.3],0xf2f2f2,[-0.02,0.17,0]);return g},
 scarfhook:()=>{const g=grp();part(g,'b',[0.5,0.08,0.06],C.woodD,[0,1.6,0]);part(g,'b',[0.12,0.9,0.04],0xffd23f,[0,1.15,0.05]);part(g,'b',[0.12,0.7,0.04],0xffd23f,[0.08,1.2,0.07],[0,0,0.1]);return g},
 alarm:()=>{const g=grp();part(g,'c',[0.1,0.1,0.06,14],C.red,[0,0.12,0],[PI/2,0,0]);part(g,'c',[0.08,0.08,0.01,14],C.white,[0,0.12,0.035],[PI/2,0,0]);[-1,1].forEach(s=>part(g,'s',[0.04,8,6],C.gold,[s*0.07,0.21,0]));return g},
 shower:()=>{const g=grp();part(g,'b',[1,0.1,1],C.white,[0,0.05,0]);part(g,'c',[0.03,0.03,2.1,6],C.metal,[0.4,1.05,-0.4]);part(g,'c',[0.12,0.08,0.06,12],C.metal,[0.25,2.05,-0.25]);part(g,'b',[0.02,1.8,1],0xdff6ff,[-0.5,1,0],null,null,{transparent:true,opacity:0.4});return g},
 bathtub:()=>{const g=grp();part(g,'b',[1.7,0.6,0.8],C.white,[0,0.3,0]);part(g,'b',[1.5,0.05,0.6],0xbfeaff,[0,0.56,0]);part(g,'duck'==='x'?'s':'s',[0.07],C.yellow,[0.3,0.62,0]);return g},
 sink:()=>{const g=grp();part(g,'c',[0.1,0.14,0.8,10],C.white,[0,0.4,0]);part(g,'c',[0.3,0.2,0.18,16],C.white,[0,0.88,0]);part(g,'c',[0.02,0.02,0.15,6],C.metal,[0,1.02,-0.15]);return g},
 mirror:()=>{const g=grp();part(g,'b',[0.7,0.9,0.05],C.wood,[0,0,0]);part(g,'b',[0.6,0.8,0.02],0xcfeeff,[0,0,0.03]);return g},
 soap:()=>{const g=grp();part(g,'b',[0.12,0.05,0.08],0xff9fc9,[0,0.025,0]);for(let i=0;i<3;i++)part(g,'s',[0.025,6,4],0xffffff,[0.03*i,0.07,0],null,null,{transparent:true,opacity:0.7});return g},
 towel:()=>{const g=grp();part(g,'b',[0.6,0.04,0.04],C.metal,[0,1.3,0]);part(g,'b',[0.5,0.7,0.05],0x6ab0e6,[0,1.0,0.03]);return g},
 toothbrush:()=>{const g=grp();part(g,'c',[0.04,0.04,0.12,8],0xdff6ff,[0,0.06,0]);part(g,'b',[0.015,0.2,0.015],0x5ab0ea,[0.01,0.18,0],[0,0,0.15]);return g},
 toilet:()=>{const g=grp();part(g,'c',[0.22,0.17,0.4,14],C.white,[0,0.2,0.1]);part(g,'c',[0.25,0.25,0.05,14],C.white,[0,0.42,0.1]);part(g,'b',[0.45,0.5,0.2],C.white,[0,0.6,-0.2]);return g},
 desk:o=>{const g=grp();part(g,'b',[1.4,0.08,0.75],o.c||C.wood,[0,0.76,0]);part(g,'b',[0.45,0.72,0.7],o.c||C.wood,[0.45,0.36,0]);[-1,1].forEach(z=>part(g,'b',[0.06,0.72,0.06],C.woodD,[-0.62,0.36,z*0.3]));part(g,'s',[0.03],C.gold,[0.45,0.5,0.36]);return g},
 drawing:o=>{const g=grp();picture(g,0.42,0.3,o.draw,[0,0.005,0],[-PI/2,0,0]);return g},
 pencil:()=>{const g=grp();part(g,'c',[0.012,0.012,0.18,6],C.yellow,[0,0.012,0],[0,0,PI/2]);part(g,'k',[0.012,0.03,6],0xf2d2a9,[0.105,0.012,0],[0,0,-PI/2]);return g},
 paper:()=>{const g=grp();part(g,'b',[0.3,0.01,0.4],C.white,[0,0.005,0]);return g},
 sheepbox:()=>{const g=grp();part(g,'b',[0.5,0.32,0.36],0xd8b27a,[0,0.16,0]);[-0.12,0,0.12].forEach(x=>part(g,'c',[0.03,0.03,0.01,8],C.dark,[x,0.2,0.181],[PI/2,0,0]));part(g,'b',[0.52,0.04,0.38],0xc79e66,[0,0.33,0]);return g},
 oven:()=>{const g=grp();part(g,'b',[2,1.7,1.3],0xc8735a,[0,0.85,0]);part(g,'h',[1,PI/2],0xc8735a,[0,1.7,0],null,[1,0.7,0.65]);part(g,'c',[0.45,0.45,0.1,16,],C.dark,[0,0.9,0.62],[PI/2,0,0]);
  part(g,'s',[0.28,10,8],0xffa040,[0,0.85,0.6],null,[1,0.6,0.3],{emissive:0xcc5500});part(g,'c',[0.2,0.2,1.2,10],0xa65d48,[0.6,2.4,-0.3]);return g},
 shopcounter:o=>{const g=grp();part(g,'b',[o.w||3,1,0.8],o.c||0xf0c98f,[0,0.5,0]);part(g,'b',[(o.w||3)+0.1,0.08,0.9],C.white,[0,1.04,0]);part(g,'b',[(o.w||3)-0.2,0.4,0.6],0xdff6ff,[0,1.28,0],null,null,{transparent:true,opacity:0.4});return g},
 baguette:()=>{const g=grp();part(g,'c',[0.07,0.06,0.6,10],0xe0a85c,[0,0.07,0],[0,0,PI/2]);for(let i=0;i<3;i++)part(g,'b',[0.08,0.02,0.04],0xf2d3a0,[-0.15+i*0.15,0.135,0],[0,0.5,0]);return g},
 croissant:()=>{const g=grp();part(g,'t',[0.1,0.055,8,12,PI*1.3],0xe3a24f,[0,0.055,0],[PI/2,0,0]);return g},
 muffin:()=>{const g=grp();part(g,'c',[0.08,0.06,0.08,12],0xff9fc9,[0,0.04,0]);part(g,'s',[0.09,10,8],0xd99a5a,[0,0.1,0],null,[1,0.7,1]);return g},
 cake:()=>{const g=grp();part(g,'c',[0.3,0.3,0.22,18],0xffc9d9,[0,0.11,0]);part(g,'c',[0.31,0.31,0.05,18],C.white,[0,0.23,0]);for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'s',[0.04],C.red,[Math.cos(a)*0.22,0.28,Math.sin(a)*0.22])}return g},
 cookies:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.08,0.08,0.025,12],0xd9a35f,[0,0.015+i*0.027,0],[0,i,0]);for(let i=0;i<3;i++)part(g,'s',[0.015,6,4],0x4a2a1a,[Math.cos(i*2)*0.04,0.12,Math.sin(i*2)*0.04]);return g},
 flour:()=>{const g=grp();part(g,'s',[0.3,12,10],0xf3ead8,[0,0.3,0],null,[1,1.2,0.8]);part(g,'c',[0.12,0.18,0.12,8],0xf3ead8,[0,0.68,0]);part(g,'c',[0.13,0.13,0.03,8],0xc9965a,[0,0.66,0]);return g},
 register:()=>{const g=grp();part(g,'b',[0.5,0.25,0.4],0x5a6d8e,[0,0.125,0]);part(g,'b',[0.4,0.22,0.06],0x2a2e3a,[0,0.38,-0.05],[-0.4,0,0]);part(g,'b',[0.34,0.14,0.01],0x9fe6a0,[0,0.38,-0.01],[-0.4,0,0]);return g},
 coins:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.05,0.05,0.012,14],C.gold,[Math.cos(i*1.7)*0.06,0.006+(i>2?0.012:0),Math.sin(i*1.7)*0.06]);return g},
 bag:()=>{const g=grp();part(g,'b',[0.3,0.38,0.18],0xd9b07a,[0,0.19,0]);part(g,'t',[0.07,0.012,4,10,PI],0xb98a52,[0,0.38,0]);part(g,'c',[0.06,0.06,0.35,8],0xe0a85c,[0.06,0.4,0],[0.2,0,0.1]);return g},
 pills:()=>{const g=grp();part(g,'c',[0.16,0.16,0.3,16],0xdff6ff,[0,0.15,0],null,null,{transparent:true,opacity:0.45});for(let i=0;i<14;i++)part(g,'s',[0.035,6,4],[C.red,C.yellow,0x7bd3a0,C.blue][i%4],[Math.cos(i*2.1)*0.08,0.04+Math.floor(i/5)*0.06,Math.sin(i*2.1)*0.08],null,[1,0.6,1.4]);part(g,'c',[0.17,0.17,0.05,16],C.white,[0,0.32,0]);return g},
 syrup:()=>{const g=grp();part(g,'c',[0.07,0.07,0.2,12],0x9a4a2a,[0,0.1,0]);part(g,'c',[0.03,0.03,0.06,8],C.white,[0,0.23,0]);part(g,'b',[0.1,0.08,0.005],C.white,[0,0.1,0.07]);return g},
 thermo:()=>{const g=grp();part(g,'c',[0.015,0.015,0.22,6],C.white,[0,0.015,0],[0,0,PI/2]);part(g,'s',[0.025,6,4],C.red,[-0.11,0.015,0]);part(g,'c',[0.006,0.006,0.12,4],C.red,[-0.05,0.02,0],[0,0,PI/2]);return g},
 plasters:()=>{const g=grp();part(g,'b',[0.22,0.06,0.14],0xffffff,[0,0.03,0]);part(g,'b',[0.15,0.01,0.05],0xf2c9a0,[0,0.065,0]);part(g,'b',[0.05,0.012,0.05],0xffffff,[0,0.068,0]);return g},
 boxes:o=>{const g=grp();for(let i=0;i<3;i++)part(g,'b',[0.22,0.15,0.12],[C.white,0xe8f4ff,0xfff0e0][i],[i*0.24-0.24,0.075,0]);part(g,'b',[0.15,0.04,0.005],0x3ccf6e,[-0.24,0.08,0.061]);return g},
 globe:()=>{const g=grp();part(g,'c',[0.15,0.18,0.05,12],C.woodD,[0,0.025,0]);part(g,'c',[0.02,0.02,0.3,6],C.gold,[0,0.17,0]);part(g,'s',[0.22,16,12],0x5aa9e6,[0,0.45,0]);
  for(let i=0;i<4;i++)part(g,'s',[0.09,8,6],0x7cc85a,[Math.cos(i*1.6)*0.16,0.45+Math.sin(i*2.3)*0.1,Math.sin(i*1.6)*0.16],null,[1,0.7,0.4]);part(g,'t',[0.25,0.01,4,20,PI],C.gold,[0,0.45,0],[0,0,PI/2]);return g},
 notebook:()=>{const g=grp();part(g,'b',[0.22,0.02,0.3],0xff8a7a,[0,0.01,0]);part(g,'b',[0.2,0.021,0.28],C.white,[0.01,0.012,0]);return g},
 quill:()=>{const g=grp();part(g,'c',[0.05,0.06,0.08,10],0x2a2e5a,[0,0.04,0]);part(g,'k',[0.02,0.3,6],C.white,[0.02,0.22,0],[0,0,-0.3],[1,1,0.3]);return g},
 computer:()=>{const g=grp();part(g,'b',[0.6,0.4,0.04],C.dark,[0,0.35,0]);part(g,'b',[0.54,0.34,0.01],0x9fd8ff,[0,0.35,0.025]);part(g,'c',[0.03,0.03,0.15,6],C.dark,[0,0.1,0]);part(g,'b',[0.45,0.02,0.15],C.grey,[0,0.01,0.25]);return g},
 telescope:o=>{const g=grp();const s=o.big?2.2:1;[0,2.1,4.2].forEach(a=>part(g,'c',[0.025*s,0.025*s,1.2*s,6],C.woodD,[Math.cos(a)*0.25*s,0.55*s,Math.sin(a)*0.25*s],[Math.sin(a)*0.25,0,-Math.cos(a)*0.25]));
  part(g,'c',[0.08*s,0.12*s,1.0*s,14],o.big?C.white:0xc9a14a,[0,1.25*s,0],[0.9,0,0]);part(g,'c',[0.13*s,0.13*s,0.1*s,14],C.dark,[0,1.55*s,-0.39*s],[0.9,0,0]);return g},
 poster:o=>{const g=grp();picture(g,o.w||1,o.h||1.3,o.draw,[0,0,0]);return g},
 // Bus innen
 bseat:()=>{const g=grp();part(g,'b',[0.9,0.1,0.5],0x3f6fd6,[0,0.5,0]);part(g,'b',[0.9,0.7,0.1],0x3f6fd6,[0,0.85,-0.22]);part(g,'b',[0.08,0.5,0.4],C.metal,[0,0.25,0]);return g},
 pole:()=>{const g=grp();part(g,'c',[0.035,0.035,2.4,8],0xffc94d,[0,1.2,0]);return g},
 bell:()=>{const g=grp();part(g,'c',[0.035,0.035,2.4,8],0xffc94d,[0,1.2,0]);part(g,'b',[0.12,0.16,0.08],C.white,[0,1.3,0.05]);part(g,'c',[0.04,0.04,0.03,10],C.red,[0,1.3,0.1],[PI/2,0,0],null,{emissive:0x550000});return g},
 ticketm:()=>{const g=grp();part(g,'b',[0.5,1.3,0.4],0xf0b030,[0,0.65,0]);part(g,'b',[0.35,0.25,0.02],0x2a2e3a,[0,1.05,0.21]);part(g,'b',[0.2,0.04,0.02],C.dark,[0,0.7,0.21]);return g},
 wheel:()=>{const g=grp();part(g,'b',[0.6,0.9,0.5],C.dark,[0,0.45,0]);part(g,'t',[0.22,0.035,6,16],C.black,[0,1.05,0.1],[-0.8,0,0]);return g},
 backpack:()=>{const g=grp();part(g,'b',[0.3,0.38,0.18],0xff8a5a,[0,0.19,0]);part(g,'b',[0.24,0.14,0.06],0xff6a3a,[0,0.14,0.11]);part(g,'t',[0.08,0.015,4,10,PI],0xd9583a,[0,0.38,0]);return g},
 // Campo
 wheatsign:()=>{const g=grp();part(g,'c',[0.05,0.05,1.2,6],C.woodD,[0,0.6,0]);sign(g,'TRIGO',1,0.45,'#f6c744','#6b4a20',[0,1.2,0.03],null,0.6);for(let i=0;i<5;i++){part(g,'c',[0.012,0.012,1.1,4],0xd9b04a,[0.3+i*0.08,0.55,0.2]);part(g,'s',[0.04,6,4],0xf0c75a,[0.3+i*0.08,1.12,0.2],null,[0.8,2,0.8])}return g},
 den:()=>{const g=grp();part(g,'s',[1.1,14,10],0x8a6a44,[0,0,0],null,[1.3,0.7,1]);part(g,'c',[0.4,0.4,0.1,14],0x2a1e14,[0,0.32,0.95],[1.2,0,0]);for(let i=0;i<4;i++)part(g,'s',[0.18,6,4],C.leaf2,[Math.cos(i*1.6)*1,0.45,Math.sin(i*1.6)*0.7]);return g},
 hen:o=>{const g=grp();part(g,'s',[0.22,10,8],o.c||C.white,[0,0.25,0],null,[1,0.9,1.2]);part(g,'s',[0.13,10,8],o.c||C.white,[0,0.48,0.16]);part(g,'k',[0.04,0.08,6],C.orange,[0,0.47,0.3],[PI/2,0,0]);
  part(g,'b',[0.03,0.1,0.12],C.red,[0,0.62,0.15]);part(g,'s',[0.025],C.black,[0.07,0.51,0.24]);part(g,'s',[0.025],C.black,[-0.07,0.51,0.24]);part(g,'k',[0.12,0.2,6],o.c||C.white,[0,0.38,-0.25],[-0.8,0,0]);
  [-0.07,0.07].forEach(x=>part(g,'c',[0.015,0.015,0.12,4],C.orange,[x,0.06,0]));return g},
 henhouse:()=>{const g=grp();part(g,'b',[1.8,1.2,1.4],0xe9a15a,[0,0.9,0]);part(g,'c',[1.15,1.15,2.1,3],C.roofR,[0,1.85,0],[-PI/2,0,PI/2]);[-0.6,0.6].forEach(x=>[-0.5,0.5].forEach(z=>part(g,'b',[0.1,0.4,0.1],C.woodD,[x,0.2,z])));
  part(g,'b',[0.5,0.5,0.05],C.dark,[0,0.9,0.71]);part(g,'b',[0.5,0.05,1.2],C.wood,[0,0.4,1.2],[0.5,0,0]);return g},
 cow:()=>{const g=grp();part(g,'b',[0.9,0.8,1.6],C.white,[0,1.0,0]);[[0.2,1.2,0.3],[-0.3,0.9,-0.4],[0.25,0.85,-0.2]].forEach(p=>part(g,'s',[0.22,8,6],C.black,[p[0]>0?0.46:-0.46,p[1],p[2]],null,[0.2,1,1.2]));
  part(g,'b',[0.6,0.6,0.6],C.white,[0,1.35,1.0]);part(g,'b',[0.5,0.3,0.2],0xffb3c1,[0,1.18,1.32]);[-1,1].forEach(s=>{part(g,'k',[0.06,0.2,6],0xfff3d6,[s*0.25,1.75,0.95]);part(g,'s',[0.04],C.black,[s*0.18,1.45,1.31])});
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.1,0.1,0.6,8],C.white,[a*0.3,0.3,b2*0.6]));return g},
 sheep:o=>{const g=grp();const s=o.s||1;for(let i=0;i<8;i++)part(g,'s',[0.3*s,10,8],C.white,[Math.cos(i)*0.25*s,(0.75+Math.sin(i*2)*0.12)*s,Math.sin(i*1.7)*0.35*s]);
  part(g,'s',[0.22*s,10,8],0x4a4048,[0,0.85*s,0.55*s],null,[1,1.1,1.1]);part(g,'s',[0.04*s],C.white,[0.08*s,0.9*s,0.75*s]);part(g,'s',[0.04*s],C.white,[-0.08*s,0.9*s,0.75*s]);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.06*s,0.06*s,0.5*s,6],0x4a4048,[a*0.18*s,0.25*s,b2*0.25*s]));
  if(o.horns)[-1,1].forEach(z=>part(g,'t',[0.12,0.05,6,12,PI*1.5],0xe8d2a0,[z*0.2,1.05,0.5],[0,PI/2,0]));return g},
 fence:o=>{const g=grp();const L=o.l||4;for(let i=0;i<=Math.round(L/1.2);i++)part(g,'b',[0.12,1,0.12],C.white,[-L/2+i*L/Math.round(L/1.2),0.5,0]);[0.35,0.75].forEach(y=>part(g,'b',[L,0.1,0.06],C.white,[0,y,0]));return g},
 stake:()=>{const g=grp();part(g,'c',[0.05,0.03,0.7,6],C.woodD,[0,0.35,0]);part(g,'t',[0.12,0.03,6,14],0xd9c08a,[0,0.25,0],[PI/2,0,0]);part(g,'c',[0.015,0.015,1.2,4],0xd9c08a,[0,0.12,0.6],[PI/2-0.1,0,0]);return g},
 barn:()=>{const g=grp();part(g,'b',[6,4,5],0xd9534f,[0,2,0]);part(g,'c',[3.2,3.2,6.4,3],0x6b4a3a,[0,4+1.6,0],[-PI/2,0,PI/2]);part(g,'b',[2.4,2.8,0.1],C.white,[0,1.4,2.53]);part(g,'b',[2.2,0.1,0.12],C.white,[0,1.4,2.58],[0,0,0.85]);part(g,'b',[2.2,0.1,0.12],C.white,[0,1.4,2.58],[0,0,-0.85]);return g},
 tractor:()=>{const g=grp();part(g,'b',[1.3,0.8,2],0x4fae5b,[0,1.1,0.2]);part(g,'b',[1.2,1.0,1],0x4fae5b,[0,1.9,-0.4]);part(g,'b',[1.1,0.7,0.9],0xcdefff,[0,2.0,-0.4]);
  [-1,1].forEach(s=>{part(g,'c',[0.75,0.75,0.4,16],C.black,[s*0.8,0.75,-0.6],[0,0,PI/2]);part(g,'c',[0.4,0.4,0.3,14],C.black,[s*0.75,0.4,1.0],[0,0,PI/2])});part(g,'c',[0.06,0.06,0.8,6],C.dark,[0.4,1.9,0.9]);return g},
 windmill:()=>{const g=grp();part(g,'c',[1.1,1.7,6,12],C.white,[0,3,0]);part(g,'k',[1.4,1.6,12],C.roofR,[0,6.8,0]);part(g,'b',[0.8,1.4,0.1],C.woodD,[0,0.7,1.6]);
  const s=grp();s.name='sails';s.position.set(0,5.6,1.3);g.add(s);for(let i=0;i<4;i++){const a=grp();a.rotation.z=i*PI/2;s.add(a);part(a,'b',[0.15,2.8,0.06],C.woodD,[0,1.5,0]);part(a,'b',[0.7,2.2,0.03],0xfff6e6,[0.4,1.7,0.02])}part(s,'s',[0.25],C.dark);return g},
 river:o=>{const g=grp();const m=part(g,'p',[o.w||4,o.l||100],C.water,[0,0.04,0],[-PI/2,0,0]);m.castShadow=false;[-1,1].forEach(s=>{const b=part(g,'p',[0.6,o.l||100],0xc9b88a,[s*((o.w||4)/2+0.3),0.035,0],[-PI/2,0,0]);b.castShadow=false});return g},
 bridge:()=>{const g=grp();part(g,'b',[6.5,0.25,2.4],C.wood,[0,0.5,0]);[-1,1].forEach(s=>{part(g,'b',[6.5,0.1,0.1],C.woodD,[0,1.3,s*1.15]);for(let i=0;i<6;i++)part(g,'b',[0.1,0.8,0.1],C.woodD,[-3+i*1.2,0.9,s*1.15])});return g},
 fish:()=>{const g=grp();part(g,'s',[0.15,8,6],C.orange,[0,0,0],null,[0.6,0.7,1.4]);part(g,'k',[0.1,0.15,4],C.orange,[0,0,-0.25],[-PI/2,0,0],[1,1,0.3]);part(g,'s',[0.02],C.black,[0.06,0.03,0.12]);return g},
 vines:()=>{const g=grp();for(let r=0;r<3;r++){part(g,'b',[0.08,1.1,6],C.woodD,[r*1.6,0.55,0],null,[1,1,1]);for(let i=0;i<7;i++){part(g,'s',[0.3,8,6],C.leaf2,[r*1.6,1.1,-2.7+i*0.9],null,[0.8,0.7,1]);if(i%2)part(g,'s',[0.12,8,6],0x7a4fa8,[r*1.6+0.2,0.85,-2.7+i*0.9],null,[1,1.4,1])}}return g},
 hill:o=>{const g=grp();const m=part(g,'s',[o.r||8,20,12],o.c||C.grass2,[0,-(o.r||8)*0.6,0],null,[1,o.f||0.55,1]);return g},
 rails:o=>{const g=grp();const L=o.l||160;[-0.6,0.6].forEach(z=>part(g,'b',[L,0.12,0.1],C.metal,[0,0.18,z]));const sl=new THREE.InstancedMesh(geo('b',[0.3,0.1,1.7]),M(C.woodD),Math.round(L/1.2));
  const d=new THREE.Object3D();for(let i=0;i<sl.count;i++){d.position.set(-L/2+i*1.2,0.07,0);d.updateMatrix();sl.setMatrixAt(i,d.matrix)}sl.receiveShadow=true;g.add(sl);return g},
 platform:o=>{const g=grp();part(g,'b',[o.w||36,0.8,4],0xd6d1c6,[0,0.4,0]);part(g,'b',[o.w||36,0.06,0.35],0xffd24a,[0,0.82,-1.7]);return g},
 station:()=>{const g=grp();part(g,'b',[14,5,6],0xffe0c4,[0,2.5,0]);part(g,'b',[15,0.5,7.5],0x6b8fd0,[0,5.25,-0.5]);part(g,'b',[15,0.2,4],0x6b8fd0,[0,3.6,-4.5],[-0.1,0,0]);
  for(let i=0;i<4;i++)part(g,'c',[0.12,0.12,3.6,8],C.white,[-6+i*4,1.8,-6.2]);part(g,'b',[1.6,2.4,0.14],C.woodD,[3,1.2,-3.05]);sign(g,'ESTACIÓN',4.2,0.9,'#fffaf0','#3f5e9e',[0,4.4,-3.1],[0,PI,0]);return g},
 ticketoffice:()=>{const g=grp();part(g,'b',[2,2.4,0.8],0xd9b48a,[0,1.2,0]);part(g,'b',[1.3,0.8,0.05],0xbfe6ff,[0,1.5,0.41]);part(g,'b',[1.5,0.08,0.4],C.wood,[0,1.05,0.55]);sign(g,'TAQUILLA',1.6,0.4,'#3f5e9e','#ffffff',[0,2.15,0.42],null,0.6);return g},
 stationclock:()=>{const g=grp();part(g,'c',[0.06,0.06,3,8],C.dark,[0,1.5,0]);part(g,'c',[0.45,0.45,0.15,24],C.dark,[0,3.2,0],[PI/2,0,0]);[-1,1].forEach(s=>{part(g,'c',[0.4,0.4,0.02,24],C.white,[0,3.2,s*0.08],[PI/2,0,0]);part(g,'b',[0.04,0.3,0.01],C.black,[0,3.32,s*0.095]);part(g,'b',[0.22,0.04,0.01],C.black,[0.1,3.2,s*0.095])});return g},
 suitcase:o=>{const g=grp();part(g,'b',[0.6,0.45,0.25],o.c||0x6a8fd6,[0,0.25,0]);part(g,'t',[0.08,0.02,4,10,PI],C.dark,[0,0.48,0]);part(g,'b',[0.61,0.05,0.26],0xffd24a,[0,0.25,0]);return g},
 ragdoll:()=>{const g=grp();const d=chibi({skin:0xffe0c8,hair:0xd9603a,shirt:0x8fd0b0,pants:0xf2a65a,skirt:0xf2a65a,long:true});d.scale.setScalar(0.25);g.add(d);return g},
 cabin:()=>{const g=grp();part(g,'b',[2.2,2.6,2.2],0x8fb8e8,[0,1.3,0]);part(g,'b',[2.25,0.9,2.25],0xdff6ff,[0,1.9,0]);part(g,'b',[2.6,0.2,2.6],0x4f6fa8,[0,2.7,0]);part(g,'b',[0.08,0.8,0.08],C.red,[1.4,0.4,0.6],[0,0,0.3]);part(g,'s',[0.08],C.red,[1.52,0.82,0.6]);return g},
 train:o=>{const g=grp();const c=o.c||0xe8584a;part(g,'b',[6,2.2,2.4],c,[0,1.5,0]);part(g,'b',[5.6,0.7,2.45],0xdff6ff,[0,2.0,0]);part(g,'c',[1.2,1.2,2.4,16,],c,[3,1.5,0],[PI/2,0,0],[1,1,1]);part(g,'b',[0.05,0.6,1.2],0xfff3a0,[3.82,1.2,0],null,null,{emissive:0x666633});
  for(let k=1;k<3;k++){part(g,'b',[6,2.2,2.4],[0x5ab0ea,0xffc94d][k-1],[-k*6.4,1.5,0]);part(g,'b',[5.6,0.7,2.45],0xdff6ff,[-k*6.4,2.0,0])}
  for(let k=0;k<3;k++)[-2,2].forEach(x=>[-1,1].forEach(z=>part(g,'c',[0.35,0.35,0.2,12],C.black,[-k*6.4+x,0.4,z*1.1],[PI/2,0,0])));return g},
 observatory:()=>{const g=grp();part(g,'c',[3,3.2,3,24],C.white,[0,1.5,0]);part(g,'h',[3.05],0xd7e3f5,[0,3,0]);part(g,'b',[0.9,2.6,0.4],0x2a2e5a,[0,4.1,1.9],[-0.7,0,0]);part(g,'b',[1.3,2.2,0.14],C.woodD,[0,1.1,3.1]);return g},
 // Wüste
 plane:()=>{const g=grp();part(g,'c',[0.7,0.45,5,16],0xe9e2d0,[0,1.1,0],[PI/2,0,0]);part(g,'b',[8,0.12,1.4],0xd94f45,[0,1.2,0.6],[0,0,0.12]);part(g,'b',[2.6,0.1,0.8],0xd94f45,[0,1.3,-2.3]);
  part(g,'b',[0.1,1,0.8],0xd94f45,[0,1.8,-2.3]);part(g,'h',[0.5],0xbfe6ff,[0,1.65,0.2],null,[1,0.8,1.6]);const p=grp();p.name='prop';p.position.set(0,1.1,2.6);g.add(p);part(p,'b',[0.15,2.2,0.06],C.woodD);part(p,'s',[0.15],C.dark);
  [-1,1].forEach(s=>{part(g,'c',[0.05,0.05,0.8,6],C.dark,[s*0.8,0.5,1.0],[0,0,s*0.3]);part(g,'c',[0.3,0.3,0.15,12],C.black,[s*1.0,0.25,1.0],[0,0,PI/2])});part(g,'c',[0.12,0.12,0.1,10],C.black,[0,0.12,-2.4],[0,0,PI/2]);g.rotation.z=0.12;return g},
 engine:()=>{const g=grp();part(g,'b',[0.9,0.6,0.7],0x7a8090,[0,0.3,0]);for(let i=0;i<3;i++)part(g,'c',[0.1,0.1,0.35,10],0xa7b0bc,[-0.25+i*0.25,0.75,0]);part(g,'t',[0.2,0.04,6,14],C.dark,[0.5,0.4,0],[0,PI/2,0]);return g},
 toolbox:()=>{const g=grp();part(g,'b',[0.8,0.35,0.4],0xd9483f,[0,0.175,0]);part(g,'t',[0.15,0.025,4,10,PI],C.dark,[0,0.35,0]);part(g,'b',[0.6,0.02,0.3],C.dark,[0,0.36,0]);return g},
 hammer:()=>{const g=grp();part(g,'c',[0.025,0.025,0.4,6],C.wood,[0,0.03,0],[0,0,PI/2]);part(g,'b',[0.08,0.08,0.18],C.dark,[0.2,0.05,0]);return g},
 bolt:()=>{const g=grp();part(g,'c',[0.06,0.06,0.04,6],C.metal,[0,0.02,0]);part(g,'c',[0.025,0.025,0.18,8],C.metal,[0,0.04,0.1],[PI/2,0,0]);return g},
 screw:()=>{const g=grp();part(g,'c',[0.04,0.04,0.02,12],C.gold,[0,0.01,0]);part(g,'k',[0.02,0.14,8],C.gold,[0,0.02,0.08],[PI/2,0,0]);return g},
 dune:o=>{const g=grp();part(g,'s',[o.r||6,18,10],o.c||C.sand2,[0,-(o.r||6)*0.55,0],null,[1.4,0.6,1]);return g},
 rock:o=>{const g=grp();part(g,'d',[o.r||0.8],o.c||0xc29a6a,[0,(o.r||0.8)*0.5,0],[0.3,0.7,0.2],[1,0.7,1]);return g},
 cactus:()=>{const g=grp();part(g,'c',[0.25,0.28,2.2,10],0x5fa35b,[0,1.1,0]);part(g,'s',[0.25,10,8],0x5fa35b,[0,2.2,0]);[-1,1].forEach(s=>{part(g,'c',[0.15,0.15,0.6,8],0x5fa35b,[s*0.45,1.1,0],[0,0,PI/2]);part(g,'c',[0.15,0.15,0.6,8],0x5fa35b,[s*0.7,1.4,0])});part(g,'s',[0.1],0xff8fb1,[0,2.42,0]);return g},
 well:()=>{const g=grp();part(g,'c',[1.1,1.2,0.9,18],0xcdb38a,[0,0.45,0]);part(g,'c',[0.85,0.85,0.92,18],0x2a3a4a,[0,0.47,0]);[-1,1].forEach(s=>part(g,'b',[0.15,2.2,0.15],C.woodD,[s*1.0,1.5,0]));
  part(g,'c',[0.05,0.05,2.1,6],C.woodD,[0,2.4,0],[0,0,PI/2]);part(g,'c',[0.2,0.2,0.12,14],C.metal,[0,2.4,0],[0,0,PI/2]);part(g,'c',[0.02,0.02,1.2,4],0xd9c08a,[0,1.8,0]);
  part(g,'c',[0.18,0.14,0.25,12],C.metal,[0,1.12,0]);part(g,'k',[1.6,0.8,4],0xb0644a,[0,3.0,0],[0,PI/4,0]);return g},
 stonewall:()=>{const g=grp();part(g,'b',[6,1.6,0.8],0xc8b493,[0,0.8,0]);for(let i=0;i<10;i++)part(g,'d',[0.25],0xb39f7e,[-2.7+i*0.6,0.4+(i%3)*0.4,0.4]);return g},
 snake:()=>{const g=grp();for(let i=0;i<9;i++)part(g,'s',[0.09-i*0.005,10,8],C.yellow,[Math.sin(i*0.9)*0.25,0.08,-i*0.12]);part(g,'s',[0.12,10,8],0xffd23f,[0,0.14,0.12],null,[1,0.8,1.2]);
  part(g,'s',[0.025],C.black,[0.05,0.2,0.2]);part(g,'s',[0.025],C.black,[-0.05,0.2,0.2]);part(g,'b',[0.02,0.01,0.08],C.red,[0,0.12,0.27]);g.userData.rig=null;return g},
 mountain:o=>{const g=grp();part(g,'k',[o.r||12,o.h||22,9],o.c||0xb58b5e,[0,(o.h||22)/2,0]);part(g,'k',[(o.r||12)*0.6,(o.h||22)*0.45,9],0xc79c6c,[3,(o.h||22)*0.22,2]);return g},
 flower3:()=>{const g=grp();part(g,'c',[0.02,0.02,0.4,6],0x5a9e4a,[0,0.2,0]);for(let i=0;i<3;i++){const a=i/3*PI*2;part(g,'s',[0.08,8,6],0xf6e9ff,[Math.cos(a)*0.08,0.42,Math.sin(a)*0.08],null,[1.4,0.4,0.8])}part(g,'s',[0.04],C.yellow,[0,0.44,0]);return g},
 camel:()=>{const g=grp();part(g,'s',[0.6,12,10],0xd9a66a,[0,1.6,0],null,[0.8,0.8,1.4]);part(g,'s',[0.4,10,8],0xd9a66a,[0,2.2,0]);part(g,'c',[0.15,0.2,1.1,8],0xd9a66a,[0,2.1,0.9],[0.6,0,0]);part(g,'s',[0.25,10,8],0xd9a66a,[0,2.6,1.25],null,[0.8,0.8,1.4]);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.09,0.07,1.3,6],0xd9a66a,[a*0.25,0.65,b2*0.5]));part(g,'b',[0.7,0.1,0.8],0xc94f4f,[0,2.0,-0.4]);return g},
 birds:()=>{const g=grp();const f=grp();f.name='flock';g.add(f);for(let i=0;i<9;i++){const b=grp();b.position.set(Math.cos(i*0.7)*1.5,2.5+Math.sin(i)*0.6,Math.sin(i*0.7)*1.5);f.add(b);
  part(b,'s',[0.12,8,6],0xffffff,[0,0,0],null,[1,0.8,1.5]);[-1,1].forEach(s=>{const w=part(b,'b',[0.4,0.03,0.18],0xf0f4ff,[s*0.22,0,0]);w.name='bw'})}
  part(g,'c',[0.05,0.05,1.4,6],C.woodD,[0,0.7,0]);sign(g,'¡A VOLAR!',1.1,0.4,'#5ab0ea','#ffffff',[0,1.3,0.05],null,0.55);return g},
 // Planeten
 volcano:o=>{const g=grp();part(g,'k',[0.9,1.1,14],o.off?0x8a7f7a:0x7a5a4a,[0,0.55,0]);part(g,'c',[0.3,0.3,0.05,12],o.off?0x5a5050:0xff7a2a,[0,1.0,0],null,null,o.off?null:{emissive:0xaa3300});
  if(!o.off)for(let i=0;i<3;i++){const p=part(g,'s',[0.18,8,6],0xe8e8ee,[0,1.3+i*0.4,0],null,null,{transparent:true,opacity:0.8});p.name='smoke';p.userData.i=i}return g},
 sprout:()=>{const g=grp();part(g,'c',[0.02,0.03,0.35,6],0x4f9e4a,[0,0.17,0]);[-1,1].forEach(s=>part(g,'s',[0.08,8,6],0x6fcf6a,[s*0.07,0.33,0],[0,0,s*0.5],[1.4,0.4,0.8]));return g},
 baobab:()=>{const g=grp();part(g,'c',[0.4,0.6,1.8,10],0x9a7a5a,[0,0.9,0]);part(g,'s',[1.0,12,8],0x6fae5b,[0,2.1,0],null,[1.4,0.45,1.4]);for(let i=0;i<5;i++)part(g,'c',[0.06,0.1,0.6,6],0x9a7a5a,[Math.cos(i*1.3)*0.4,1.9,Math.sin(i*1.3)*0.4],[Math.sin(i*1.3)*0.6,0,-Math.cos(i*1.3)*0.6]);return g},
 throne:()=>{const g=grp();part(g,'b',[1.2,0.5,1],0xc94f6a,[0,0.25,0]);part(g,'b',[1.2,1.8,0.25],0xc94f6a,[0,1.1,-0.4]);part(g,'b',[1.3,0.1,1.1],C.gold,[0,0.52,0]);part(g,'s',[0.12],C.gold,[-0.55,2.05,-0.4]);part(g,'s',[0.12],C.gold,[0.55,2.05,-0.4]);return g},
 mantle:()=>{const g=grp();const m=part(g,'c',[4.5,4.5,0.06,32],0x8a3fb8,[0,0.04,0]);m.castShadow=false;for(let i=0;i<40;i++){const a=i*2.4,r=0.8+(i%7)*0.5;part(g,'s',[0.05,6,4],C.black,[Math.cos(a)*r,0.08,Math.sin(a)*r],null,[1,0.3,1.6])}part(g,'t',[4.5,0.15,6,40],C.white,[0,0.06,0],[PI/2,0,0]);return g},
 crown:()=>{const g=grp();part(g,'b',[0.6,0.2,0.6],0xc94f6a,[0,0.6,0]);part(g,'c',[0.08,0.1,0.5,8],C.gold,[0,0.25,0]);part(g,'c',[0.2,0.2,0.14,12],C.gold,[0,0.78,0]);for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'k',[0.05,0.12,4],C.gold,[Math.cos(a)*0.17,0.9,Math.sin(a)*0.17])}return g},
 rat:()=>{const g=grp();part(g,'s',[0.16,10,8],0x9a9aa8,[0,0.13,0],null,[1,0.8,1.5]);part(g,'s',[0.1,10,8],0x9a9aa8,[0,0.18,0.22]);[-1,1].forEach(s=>part(g,'s',[0.06],0xffb3c1,[s*0.08,0.28,0.18],null,[1,1,0.3]));part(g,'c',[0.01,0.01,0.4,4],0xffb3c1,[0,0.1,-0.4],[1.3,0,0]);return g},
 hatstand:()=>{const g=grp();part(g,'c',[0.04,0.04,1.6,6],C.woodD,[0,0.8,0]);part(g,'c',[0.25,0.25,0.04,12],C.woodD,[0,0.02,0]);part(g,'c',[0.35,0.35,0.03,18],0x7a3fb0,[0,1.62,0]);part(g,'c',[0.22,0.22,0.35,18],0x7a3fb0,[0,1.8,0]);part(g,'c',[0.225,0.225,0.07,18],C.gold,[0,1.68,0]);return g},
 bottles:o=>{const g=grp();for(let i=0;i<(o.n||4);i++){const full=o.full;part(g,'c',[0.07,0.07,0.28,10],full?0x3f8e4a:0xcfeedd,[i*0.18-0.27,0.14,Math.sin(i)*0.08],null,null,full?null:{transparent:true,opacity:0.5});part(g,'c',[0.025,0.03,0.12,8],full?0x3f8e4a:0xcfeedd,[i*0.18-0.27,0.34,Math.sin(i)*0.08],null,null,full?null:{transparent:true,opacity:0.5})}return g},
 papers:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'b',[0.3,0.01,0.4],C.white,[Math.sin(i)*0.03,0.005+i*0.012,Math.cos(i)*0.02],[0,i*0.1,0]);return g},
 drawer:()=>{const g=grp();part(g,'b',[0.45,0.2,0.5],C.wood,[0,0.1,0]);part(g,'b',[0.38,0.02,0.42],C.white,[0,0.21,0]);part(g,'s',[0.03],C.gold,[0,0.1,0.26]);return g},
 cigarette:()=>{const g=grp();part(g,'c',[0.12,0.1,0.04,12],0x888fa0,[0,0.02,0]);part(g,'c',[0.012,0.012,0.14,6],C.white,[0.03,0.05,0],[0,0,PI/2]);part(g,'c',[0.013,0.013,0.03,6],0xd9a066,[-0.05,0.05,0],[0,0,PI/2]);return g},
 star:o=>{const g=grp();const s=part(g,'o',[o.r||0.3],C.gold,[0,o.y||1.6,0],null,[1,1,0.4],{emissive:0x806010});s.name='spin';return g},
 lamppost:()=>{const g=grp();part(g,'c',[0.08,0.12,2.6,8],C.dark,[0,1.3,0]);part(g,'b',[0.5,0.6,0.5],0x2a2e3a,[0,2.9,0]);const b=part(g,'s',[0.18,10,8],0xffd86a,[0,2.88,0],null,null,{emissive:0x000000});b.name='bulb';b.material=b.material.clone();part(g,'k',[0.4,0.3,4],C.dark,[0,3.35,0],[0,PI/4,0]);return g},
 bigbook:()=>{const g=grp();part(g,'b',[1.2,0.08,0.8],0x7a3f2a,[0,0.04,0]);[-0.3,0.3].forEach(x=>part(g,'b',[0.56,0.1,0.75],C.cream,[x,0.12,0],[0,0,x>0?-0.05:0.05]));part(g,'b',[0.4,0.005,0.03],0x555555,[-0.3,0.18,0.1]);part(g,'b',[0.35,0.005,0.03],0x555555,[-0.3,0.18,0]);return g},
 mapstand:()=>{const g=grp();[-0.5,0.5].forEach(x=>part(g,'c',[0.03,0.03,1.8,6],C.woodD,[x,0.9,0]));picture(g,1.2,0.9,(x,W,H)=>{x.fillStyle='#f5e6c4';x.fillRect(0,0,W,H);x.fillStyle='#74cdf2';x.beginPath();x.ellipse(W*0.3,H*0.6,60,40,0.3,0,7);x.fill();x.fillStyle='#7cc85a';x.beginPath();x.ellipse(W*0.7,H*0.35,55,35,-0.3,0,7);x.fill();
  x.strokeStyle='#3a7fd0';x.lineWidth=4;x.beginPath();x.moveTo(W*0.6,H*0.2);x.quadraticCurveTo(W*0.8,H*0.5,W*0.65,H*0.9);x.stroke();x.fillStyle='#8a6a44';x.beginPath();x.moveTo(W*0.75,H*0.2);x.lineTo(W*0.82,H*0.42);x.lineTo(W*0.68,H*0.42);x.fill();x.strokeStyle='#5a3e2b';x.lineWidth=6;x.strokeRect(0,0,W,H)},[0,1.4,0.04]);return g},
 asteroidsign:()=>{const g=grp();part(g,'c',[0.05,0.05,1.2,6],C.woodD,[0,0.6,0]);sign(g,'B 612',0.9,0.45,'#fff3c4','#7a4a20',[0,1.2,0.03],null,0.6);return g},
 hourglass:()=>{const g=grp();[0,0.5].forEach(y=>part(g,'c',[0.2,0.2,0.04,12],C.woodD,[0,y,0]));part(g,'k',[0.16,0.23,12],0xdff6ff,[0,0.37,0],null,null,{transparent:true,opacity:0.5});part(g,'k',[0.16,0.23,12],0xdff6ff,[0,0.13,0],[PI,0,0],null,{transparent:true,opacity:0.5});part(g,'k',[0.1,0.1,10],C.sand,[0,0.07,0]);return g},
};
const FRUIT={
 apple:g=>{for(let i=0;i<6;i++)part(g,'s',[0.09,8,6],C.red,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2])},
 orange:g=>{for(let i=0;i<6;i++)part(g,'s',[0.09,8,6],C.orange,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2])},
 lemon:g=>{for(let i=0;i<6;i++)part(g,'s',[0.07,8,6],0xfff04a,[-0.22+(i%3)*0.22,0.29,-0.1+Math.floor(i/3)*0.2],null,[1,0.8,1.3])},
 banana:g=>{for(let i=0;i<3;i++)part(g,'t',[0.18,0.04,6,12,PI*0.7],C.yellow,[-0.15+i*0.15,0.28,0],[PI/2,0,0.3])},
 grape:g=>{for(let k=0;k<2;k++)for(let i=0;i<8;i++)part(g,'s',[0.045,6,4],0x8a4fc0,[-0.15+k*0.3+Math.cos(i)*0.06,0.28+Math.floor(i/3)*0.04,Math.sin(i)*0.07])},
 strawberry:g=>{for(let i=0;i<10;i++)part(g,'k',[0.05,0.08,6],0xf0404a,[-0.25+(i%5)*0.12,0.3,-0.08+Math.floor(i/5)*0.16],[PI,0,0])},
 watermelon:g=>{part(g,'s',[0.3,12,10],0x3f8e4a,[0,0.42,0],null,[1.2,0.85,0.9]);part(g,'s',[0.3,12,10],0x5fb062,[0,0.42,0],null,[1.21,0.3,0.91])},
 tomato:g=>{for(let i=0;i<6;i++){part(g,'s',[0.09,8,6],0xe8392f,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2],null,[1,0.85,1]);part(g,'s',[0.03,6,4],C.green,[-0.22+(i%3)*0.22,0.38,-0.1+Math.floor(i/3)*0.2])}},
 carrot:g=>{for(let i=0;i<5;i++)part(g,'k',[0.05,0.3,8],C.orange,[-0.24+i*0.12,0.3,0],[PI/2,0,0])},
 lettuce:g=>{for(let i=0;i<3;i++)part(g,'s',[0.14,10,8],0x8fd36a,[-0.2+i*0.2,0.33,0])},
 potato:g=>{for(let i=0;i<7;i++)part(g,'s',[0.08,6,5],0xc49a5a,[-0.24+(i%4)*0.16,0.29,-0.08+Math.floor(i/4)*0.16],null,[1.2,0.8,1])},
 onion:g=>{for(let i=0;i<6;i++){part(g,'s',[0.09,8,6],0xd8a0c8,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2]);part(g,'k',[0.02,0.06,4],0xd8a0c8,[-0.22+(i%3)*0.22,0.4,-0.1+Math.floor(i/3)*0.2])}},
 pepper:g=>{for(let i=0;i<6;i++)part(g,'s',[0.08,8,6],i%2?0xe8392f:0x5fb062,[-0.22+(i%3)*0.22,0.31,-0.1+Math.floor(i/3)*0.2],null,[1,1.3,1])},
};
