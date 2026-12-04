// ===== Spiel-Engine =====
let scene,camera,renderer,hemi,sun,stars,clock3;
const OBJS=[],COLL=[],PADS=[],ANIM=[],REGOBJ={};
const up=new THREE.Vector3(0,1,0);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>Date.now();
// ---------- Speicher ----------
const SKEY=LT==='es'?'pueblo-estrella-v2':'pueblo-estrella-v2-'+LT;
let S={w:{},sound:true,look:null,pos:null,time:9*60,yaw:0,sunsets:0,started:false,story:null,draws:[]};
try{const raw=localStorage.getItem(SKEY);if(raw)Object.assign(S,JSON.parse(raw))}catch(e){}S.started=false;
let saveT=0;function saveNow(){clearTimeout(saveT);saveT=0;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,400)}
// beim Schließen/Wechseln des Tabs sofort speichern, damit kein Fortschritt verloren geht
addEventListener('pagehide',()=>{if(saveT)saveNow()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveT)saveNow()});
// ---------- Geometrie-Hilfen ----------
function regionAt(x,z){let best=REGIONS[0],bd=1e9;for(const r of REGIONS){let d;if(r.b){d=Math.hypot(Math.max(0,r.b[0]-1-x,x-r.b[1]-1),Math.max(0,r.b[2]-1-z,z-r.b[3]-1))}else{const [cx,cz]=r.disc;d=Math.max(0,Math.hypot(x-cx,z-cz)-(r.R+2))}if(d===0)return r;if(d<bd){bd=d;best=r}}return best}
function groundY(x,z,reg){reg=reg||regionAt(x,z);if(reg.disc){const dx=x-reg.disc[0],dz=z-reg.disc[1];return Math.sqrt(Math.max(0,reg.R*reg.R-dx*dx-dz*dz))-reg.R}
 for(const p of PADS)if(Math.abs(x-p.x)<=p.hw&&Math.abs(z-p.z)<=p.hd)return p.y;return 0}
function normalAt(x,z,reg){if(!reg.disc)return up.clone();const dx=x-reg.disc[0],dz=z-reg.disc[1];const y=Math.sqrt(Math.max(0,reg.R*reg.R-dx*dx-dz*dz));return new THREE.Vector3(dx,y,dz).normalize()}
function place(g,x,z,y,ry,raw){const reg=regionAt(x,z);if(raw){g.position.set(x,0,z);return reg}const gy=groundY(x,z,reg);const n=normalAt(x,z,reg);
 g.position.set(x,gy,z).addScaledVector(n,y||0);if(reg.disc){g.quaternion.setFromUnitVectors(up,n);g.rotateY(ry||0)}else g.rotation.y=ry||0;return reg}
function tagReg(m,x,z){m.userData.reg=regionAt(x,z).id;return m}
function ground(cx,cz,w,d,c,tag){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(c));m.rotation.x=-PI/2;m.position.set(cx,0,cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz);if(tag)m.userData.reg=tag;return m}
function rect(cx,cz,w,d,c,y,ry,sh){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(c));m.rotation.set(-PI/2,0,ry||0);m.position.set(cx,(y||0.02),cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz);return m}
function disc(cx,cz,r,c,y){const m=new THREE.Mesh(geo('q',[r,40]),M(c));m.rotation.x=-PI/2;m.position.set(cx,y||0.02,cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz)}
function wheat(x0,x1,z0,z1){const n=1400;const im=new THREE.InstancedMesh(new THREE.ConeGeometry(0.09,1.2,5),M(0xf0c75a),n);const d=new THREE.Object3D();
 for(let i=0;i<n;i++){d.position.set(x0+Math.random()*(x1-x0),0.55,z0+Math.random()*(z1-z0));d.rotation.set((Math.random()-0.5)*0.3,Math.random()*3,(Math.random()-0.5)*0.3);d.scale.setScalar(0.8+Math.random()*0.5);d.updateMatrix();im.setMatrixAt(i,d.matrix)}
 im.castShadow=true;im.receiveShadow=true;scene.add(im);tagReg(im,(x0+x1)/2,(z0+z1)/2);ANIM.push({wheat:im,t0:0});
 COLL.push({t:'r',x:(x0+x1)/2,z:(z0+z1)/2,hw:(x1-x0)/2,hd:(z1-z0)/2,ry:0,soft:true})}
function addColl(x,z,o,ry){if(o.solid===false)return;if(o.rect){COLL.push({t:'r',x,z,hw:o.rect[0]/2,hd:o.rect[1]/2,ry:ry||0})}else if((o.r||0)>=0.2)COLL.push({t:'c',x,z,r:o.r})}
function mk(model,x,z,o){if(!MD[model]){console.warn('model?',model);model='none'}const g=MD[model](o.mo||{});if(o.s)g.scale.setScalar(o.s);
 let ry=o.ry||0;if(o.face)ry=faceTo(x,z,o.face[0],o.face[1]);const reg=place(g,x,z,o.y,ry,o.raw);scene.add(g);g.userData.reg=reg.id;
 if(!o.raw)addColl(x,z,o,ry);if(o.pad)PADS.push({x,z,hw:o.pad[0]/2,hd:o.pad[1]/2,y:o.pad[2]});if(model==='bridge')PADS.push({x,z,hw:3.25,hd:1.2,y:0.62});
 return {g,ry,reg}}
function D(model,x,z,o={}){const {g,ry}=mk(model,x,z,o);hookAnim(g,o,x,z);return g}
function O(model,x,z,words,o={}){const {g,ry,reg}=mk(model,x,z,o);hookAnim(g,o,x,z);
 const ob={id:OBJS.length,g,x,z,ry,reg:reg.id,zone:CURZ,words:words.split(',').map(s=>s.trim()).filter(Boolean),o,kind:o.door?'door':'obj',r:o.r||0,h:o.h||1.5};
 if(o.rect){ob.rect=[o.rect[0]/2,o.rect[1]/2]}
 prepGlow(ob);registerObj(ob);return ob}
function registerObj(ob){OBJS.push(ob);(REGOBJ[ob.reg]=REGOBJ[ob.reg]||[]).push(ob);const Zn=ZONES[ob.zone];if(Zn){ob.words.forEach(k=>{Zn.words.add(k);if(DICT[k])DICT[k].zones.add(ob.zone)});Zn.objs.push(ob)}
 const reg=REGIONS.find(r=>r.id===ob.reg);const n=normalAt(ob.x,ob.z,reg);ob.anchor=new THREE.Vector3(ob.x,groundY(ob.x,ob.z,reg),ob.z).addScaledVector(n,ob.h);ob.base=new THREE.Vector3(ob.x,groundY(ob.x,ob.z,reg)+0.04,ob.z);ob.n=n}
function prepGlow(ob){ob.mats=[];ob.g.traverse(m=>{if(m.isMesh&&m.material&&m.material.isMeshToonMaterial){m.material=m.material.clone();m.material.userData.base=m.material.emissive.clone();ob.mats.push(m.material)}})}
function addNPC(d){const g=d.model?MD[d.model](d.mo||{}):chibi(d.look);if(d.scale)g.scale.setScalar(d.scale);const [x,z,ry]=d.at;const reg=place(g,x,z,d.y||0,ry);scene.add(g);g.userData.reg=reg.id;
 CURZ=d.zone;COLL.push({t:'c',x,z,r:0.45});const lines=d.lines.map(l=>({p:parseLine(l[0]),de:l[1],raw:l[0]}));const keys=[];lines.forEach(l=>l.p.forEach(s=>{if(s.k&&!keys.includes(s.k))keys.push(s.k)}));
 if(DICT[d.role]&&!keys.includes(d.role))keys.unshift(d.role);
 const ob={id:OBJS.length,g,x,z,ry,reg:reg.id,zone:d.zone,words:keys,o:{},kind:'npc',r:0.45,h:(d.scale?0.9*d.scale:1.85)+(d.y||0),name:d.name,role:d.role,lines,npc:d.id,baseRy:ry};
 prepGlow(ob);registerObj(ob);NPCS.push(ob);return ob}
// ---------- Animationen ----------
function hookAnim(g,o,x,z){const a={g,o,x,z,ph:Math.random()*6};let any=false;
 g.traverse(m=>{if(m.name==='bulb')a.bulb=m;if(m.name==='bob')a.bob=m;if(m.name==='sails')a.sails=m;if(m.name==='seat')a.seat=m;if(m.name==='prop')a.prop=m;if(m.name==='flock')a.flock=m;if(m.name==='wings')a.wings=m;if(m.name==='wag')a.wag=m;if(m.name==='spin')a.spin=m;if(m.name==='wave')a.wave=m;if(m.name==='flagcloth')a.flagc=m;if(m.name==='beam')a.beam=m;if(m.name==='rotz')a.rotz=m;if(m.name==='smoke')(a.smoke=a.smoke||[]).push(m);if(m.name&&m.name[0]==='L'&&m.name.length===2)(a.lights=a.lights||{})[m.name[1]]=m});
 for(const k of ['bulb','bob','sails','seat','prop','flock','wings','wag','spin','smoke','lights','wave','flagc','beam','rotz'])if(a[k])any=true;
 if(o.pigeon||o.duck||o.fly||o.bee||o.fish||o.hen||o.drive||o.sprout||o.farol||o.dog)any=true;if(any)ANIM.push(a);return a}
let semState='g';
function animate(t,dt){const night=isNight();
 for(const a of ANIM){if(a.wheat)continue;const g=a.g;if(g.userData.reg&&g.userData.reg!==curReg.id&&!(a.o&&a.o.drive))continue;
  if(a.bulb){const on=a.o.farol?(Math.floor(t/2.5)%2===0):(a.o.lamp?(night||a.forceOn>t):false);const m=a.bulb.material;if(a.o.farol||a.o.lamp){m.userData.base=m.userData.base||new THREE.Color();m.userData.base.set(on?0xffc84a:0x000000);if(!a.glowing)m.emissive.copy(m.userData.base)}}
  if(a.bob)a.bob.position.y=2.4+Math.sin(t*3+a.ph)*0.06;
  if(a.sails)a.sails.rotation.z=t*0.8;
  if(a.seat)a.seat.rotation.x=Math.sin(t*1.6+a.ph)*(a.swingT>t?0.7:0.15);
  if(a.prop)a.prop.rotation.z=a.spinT>t?t*30:0.3;
  if(a.flock){a.flock.rotation.y=t*0.6;a.flock.children.forEach((b,i)=>{b.position.y=2.5+Math.sin(t*2+i)*0.4;b.children.forEach(w=>{if(w.name==='bw')w.rotation.z=Math.sin(t*14+i)*0.6*(w.position.x>0?1:-1)})})}
  if(a.wings){a.wings.children.forEach(w=>w.rotation.z=Math.sin(t*16)*0.9*(w.position.x>0?1:-1));g.position.set(a.x+Math.cos(t*0.7+a.ph)*1.4,1.2+Math.sin(t*2)*0.3,a.z+Math.sin(t*0.9+a.ph)*1.2);g.rotation.y=-t*0.7}
  if(a.wag)a.wag.rotation.z=Math.sin(t*12)*0.5;
  if(a.wave)a.wave.position.z=Math.sin(t*1.3+a.ph)*0.5;if(a.flagc)a.flagc.rotation.y=Math.sin(t*3+a.ph)*0.25;if(a.beam)a.beam.rotation.y=t*0.9;if(a.rotz)a.rotz.rotation.z=t*0.25;
  if(a.spin){a.spin.rotation.y=t*1.5;a.spin.position.y=(a.o.mo&&a.o.mo.y||1.6)+Math.sin(t*2+a.ph)*0.15}
  if(a.smoke)a.smoke.forEach(s=>{const k=((t*0.4+s.userData.i/3)%1);s.position.y=1.2+k*1.6;s.scale.setScalar(0.6+k*1.4);s.material.opacity=0.8*(1-k)});
  if(a.lights){const c=(t%14);semState=c<6?'g':c<8?'y':'r';for(const k in a.lights)a.lights[k].material.emissive.set(k===semState?{r:0xff4d4d,y:0xffc83d,g:0x3ddc7b}[k]:0x000000)}
  if(a.o.pigeon){const fly=a.flyT>t;g.position.y=fly?Math.max(0,Math.sin((a.flyT-t)/3*PI))*4:0;g.rotation.x=fly?0:Math.max(0,Math.sin(t*5+a.ph))*0.4;if(fly)g.rotation.y+=dt*3}
  if(a.o.duck){g.position.x=a.x+Math.cos(t*0.3+a.ph)*1.5;g.position.z=a.z+Math.sin(t*0.3+a.ph)*1.2;g.rotation.y=-t*0.3-a.ph+PI}
  if(a.o.bee){g.position.set(a.x+Math.cos(t*2.3)*0.7,1.1+Math.sin(t*5)*0.15,a.z+Math.sin(t*3.1)*0.5)}
  if(a.o.fish){const k=(t*0.5+a.ph)%4;g.position.y=k<1?Math.sin(k*PI)*0.8-0.05:-0.1;g.rotation.x=k<1?(k-0.5)*2:0}
  if(a.o.hen){g.rotation.x=Math.max(0,Math.sin(t*4+a.ph))*0.3}
  if(a.o.drive){g.position.x+=dt*7*(a.o.ry<0?-1:1)*-1;if(g.position.x<-62)g.position.x=62;if(g.position.x>62)g.position.x=-62}
  if(a.o.sprout)g.visible=!(a.hideT>t);
  if(a.o.dog&&a.wag)a.wag.rotation.z=Math.sin(t*(a.happyT>t?26:8))*0.6}
 // Zug
 if(train){const c=(t%32);train.visible=c<10&&curReg.id==='campo';train.position.x=420-c*26;if(c<0.05&&curReg.id==='campo'&&Math.abs(player.position.z+48)<20&&AV.has('el tren'))toast(TP('trainComes'),TPn('trainComes'))}
 // Busszene
 if(curReg.id==='bus'&&busScenery)busScenery.children.forEach(o=>{o.position.z+=dt*(busRide?14:0);if(o.position.z>445)o.position.z-=50});
 if(typeof animate2==='function')animate2(t,dt);if(typeof actUpdate==='function')actUpdate(t,dt);
 if(farolPlanet&&curReg.id==='farolero'){const on=Math.floor(t/2.5)%2===0;bgTarget=on?0x1a1f4a:0x6a8fd0}
}
// ---------- Szene ----------
let player,pRig,curReg=REGIONS[0],train,busModel,busScenery,busRide=false,farolPlanet=true,bgTarget=null;
const keys={};let joy={x:0,y:0,on:false};let vy=0,jumpY=0,actT=0,actKind='',lastMove=0,moveSpd=0;
function init(){
 const stage=$('#stage');renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(innerWidth,innerHeight);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;stage.appendChild(renderer.domElement);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x9fdcff);scene.fog=new THREE.Fog(0x9fdcff,45,120);
 camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,0.5,320);
 hemi=new THREE.HemisphereLight(0xffffff,0xb9d99a,0.32);scene.add(hemi);scene.add(new THREE.AmbientLight(0xffffff,0.1));
 sun=new THREE.DirectionalLight(0xfff6e0,0.62);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=140;sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.04;scene.add(sun);scene.add(sun.target);
 const sg=new THREE.BufferGeometry();const sp=[];for(let i=0;i<1400;i++){const v=new THREE.Vector3().randomDirection?new THREE.Vector3().randomDirection():new THREE.Vector3(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).normalize();if(v.y<-0.1)v.y=-v.y;v.multiplyScalar(300);sp.push(v.x,v.y,v.z)}
 sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false}));scene.add(stars);
 buildWorld();buildWorld2();buildWorld3();if(typeof buildWorld4==='function')buildWorld4();buildExtras();
 player=chibi(lookOf());scene.add(player);pRig=player.userData.rig;
 const p=S.pos&&S.pos.length===3&&S.story?S.pos:STORY[0].start;teleport(p[0],p[1],p[2],true);
 clock3=new THREE.Clock();bindUI();loop();
 window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
}
function lookOf(){const L=S.look||{skin:0xffd9b8,hair:0x6b4a32,shirt:0x7cc6f0,pants:0x4f6fa8,ears:'none',scarf:0xffd23f};return Object.assign({},L)}
function rebuildPlayer(){const pos=player.position.clone(),q=player.quaternion.clone();scene.remove(player);player=chibi(lookOf());player.position.copy(pos);player.quaternion.copy(q);scene.add(player);pRig=player.userData.rig}
function buildExtras(){
 train=MD.train({});train.position.set(400,0,-52);train.rotation.y=PI;scene.add(train);
 busModel=MD.bus();busModel.visible=false;busModel.rotation.y=PI/2;scene.add(busModel);
 // Bus-Hülle
 const sh=grp();sh.position.set(0,0,420);scene.add(sh);sh.userData.reg='bus';
 [-1,1].forEach(s=>{part(sh,'b',[0.15,1.0,12],0x3cb4a8,[s*1.45,0.5,0]);part(sh,'b',[0.15,0.25,12],0x3cb4a8,[s*1.45,2.35,0]);for(let i=0;i<6;i++)part(sh,'b',[0.12,1.25,0.15],0x3cb4a8,[s*1.45,1.62,-6+i*2.4]);
  const gl=part(sh,'b',[0.05,1.25,12],0xcdefff,[s*1.45,1.62,0],null,null,{transparent:true,opacity:0.25});gl.castShadow=false});
 part(sh,'b',[3,2.5,0.15],0x3cb4a8,[0,1.25,-6.05]);part(sh,'b',[2.4,1.1,0.06],0xcdefff,[0,1.7,-6.0],null,null,{transparent:true,opacity:0.3});part(sh,'b',[3,0.6,0.15],0x3cb4a8,[0,0.3,6.05]);
 busScenery=grp();scene.add(busScenery);busScenery.userData.reg='bus';for(let i=0;i<14;i++){const s=i%2?1:-1;const t=(i%3===0)?MD.building({w:5,d:4,h:4,wall:[C.wallP,C.wallY,C.wallB][i%3],roof:[C.roofR,C.roofB,C.roofG][i%3]}):MD.tree({});t.position.set(s*(8+(i%4)),0,395+i*3.6);t.rotation.y=s>0?-PI/2:PI/2;busScenery.add(t)}
 ground(0,420,60,60,0xa6d873,'bus');rect(0,420,6,60,0x7a7f8c,0.01).userData.reg='bus';
 // Weltraum-Untergründe für Innenräume
 ground(150,300,380,40,0xe8dcc8,'__in').position.y=-0.08;
}
// ---------- Tageszeit ----------
function hour(){return (S.time/60)%24}
function isNight(){const h=hour();return h>=20.3||h<6.2}
const SKY=[[0,0x141a3e],[5.2,0x1e2456],[6.3,0xf6b38a],[7.4,0xa8dcff],[17.6,0x9fdcff],[19,0xff9e7a],[20.2,0x5a4f8a],[21.2,0x161c44],[24,0x141a3e]];
function skyCol(h){for(let i=0;i<SKY.length-1;i++){const [a,ca]=SKY[i],[b,cb]=SKY[i+1];if(h>=a&&h<=b){return new THREE.Color(ca).lerp(new THREE.Color(cb),(h-a)/(b-a))}}return new THREE.Color(0x9fdcff)}
let sunsetT=0;
function updateEnv(dt,t){const env=curReg.env;let bg,dark=0,fogN=45,fogF=120;const h=hour();
 if(env==='out'||env==='desert'||env==='bus'){bg=skyCol(env==='bus'?12:h);dark=(isNight()?1:(h>19&&h<20.3)?(h-19)/1.3:(h>=6.2&&h<7)?1-(h-6.2)/0.8:0);
  if(env==='desert')bg.lerp(new THREE.Color(0xffe2b0),0.18*(1-dark));
  const sa=((h-6)/12)*PI;sun.intensity=Math.max(0.1,Math.sin(Math.max(0.15,Math.min(PI-0.15,sa)))*0.66)*(1-dark*0.5)+dark*0.12;sun.color.set(dark>0.3?0xb4c2ff:(h>17.5||h<8)?0xffc89a:0xfff6e0);hemi.intensity=0.32-dark*0.04}
 else if(env==='in'){bg=new THREE.Color(0xf6ead6);sun.intensity=0.55;sun.color.set(0xfff2dc);hemi.intensity=0.36;fogN=60;fogF=200}
 else{bg=new THREE.Color(bgTarget&&curReg.id==='farolero'?bgTarget:0x10163f);dark=1;sun.intensity=0.62;sun.color.set(0xfff0d8);hemi.intensity=0.32;fogN=80;fogF=260;
  if(sunsetT>t&&curReg.id==='b612'){const k=Math.sin((1-(sunsetT-t)/7)*PI);bg.lerp(new THREE.Color(0xff8a5a),k);dark=1-k}}
 scene.background.lerp(bg,Math.min(1,dt*3));scene.fog.color.copy(scene.background);scene.fog.near=fogN;scene.fog.far=fogF;
 stars.material.opacity=Math.min(1,dark)*(env==='in'||env==='bus'?0:1);stars.position.copy(camera.position);
 const p=player.position;const sd=env==='space'?new THREE.Vector3(-12,30,14):new THREE.Vector3(Math.cos((h-6)/12*PI)*-25,Math.max(20,Math.sin((h-6)/12*PI)*35),14);
 // Schattenkamera auf das Texelraster einrasten, damit Schattenkanten beim Laufen nicht flimmern
 const z=shTmp.z.copy(sd).normalize(),x=shTmp.x.crossVectors(up,z).normalize(),y=shTmp.y.crossVectors(z,x);const tx=p.dot(x),ty=p.dot(y),st=52/2048;
 const c=shTmp.c.copy(p).addScaledVector(x,Math.round(tx/st)*st-tx).addScaledVector(y,Math.round(ty/st)*st-ty);
 sun.position.copy(c).add(sd);sun.target.position.copy(c)}
const shTmp={x:new THREE.Vector3(),y:new THREE.Vector3(),z:new THREE.Vector3(),c:new THREE.Vector3()};
// ---------- Hauptschleife ----------
let tAcc=0,hudT=0,lastClock='';
function loop(){requestAnimationFrame(loop);const dt=Math.min(0.05,clock3.getDelta());const t=clock3.elapsedTime;
 updatePlayer(dt,t);animate(t,dt);updateNPCs(t);updateCamera(dt,t);updateEnv(dt,t);updateGlow(t);updateMarker(t);
 hudT-=dt;if(hudT<0){hudT=0.3;updateHUD()}
 renderer.render(scene,camera);updateLabels()}
function uiBlock(){return !!(dlg||modalOpen||ovOpen||!S.started||fading)}
// ---------- Spieler ----------
function updatePlayer(dt,t){let ix=0,iz=0;if(!uiBlock()){if(keys.KeyW||keys.ArrowUp)iz-=1;if(keys.KeyS||keys.ArrowDown)iz+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;if(joy.on){ix+=joy.x;iz+=joy.y}}
 // angetipptes Ding ansteuern (endet bei eigener Eingabe, Ankunft oder wenn es nicht weitergeht)
 if(autoWalk){if(ix||iz||uiBlock()||autoWalk.ob.reg!==curReg.id||t>autoWalk.until)autoWalk=null;else{const o=autoWalk.ob,px=player.position.x,pz=player.position.z,d=edgeDist(o,px,pz);
  if(d<1.6){autoWalk=null;setTimeout(()=>interact(o,true),0)}else{if(t-autoWalk.lt>1.2){if(autoWalk.last-d<0.3){autoWalk=null;if(d<2.8)setTimeout(()=>interact(o,true),0)}else{autoWalk.last=d;autoWalk.lt=t}}
   if(autoWalk){const dx=o.x-px,dz=o.z-pz,n=Math.hypot(dx,dz)||1,ux=dx/n,uz=dz/n,yaw=S.yaw;ix=ux*Math.cos(yaw)-uz*Math.sin(yaw);iz=ux*Math.sin(yaw)+uz*Math.cos(yaw)}}}}
 const len=Math.hypot(ix,iz);const run=keys.ShiftLeft||keys.ShiftRight||(joy.on&&Math.hypot(joy.x,joy.y)>0.92);let spd=0;
 if(len>0.1&&actT>t&&!autoWalk)actT=t;if(len>0.1&&actT<=t){const yaw=S.yaw;const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);let mx=(rx*ix-fx*iz)/Math.max(1,len),mz=(rz*ix-fz*iz)/Math.max(1,len);
  spd=(run?7.2:4.2)*Math.min(1,len);let nx=player.position.x+mx*spd*dt,nz=player.position.z+mz*spd*dt;[nx,nz]=collide(nx,nz);[nx,nz]=bound(nx,nz);
  player.position.x=nx;player.position.z=nz;player.userData.head=Math.atan2(mx,mz);lastMove=t;sitting=false;sitLift=0}
 moveSpd+=((spd/4.2)-moveSpd)*Math.min(1,dt*10);
 if(spd>0&&jumpY===0&&!sitting){stepAcc+=spd*dt;if(stepAcc>1.5){stepAcc=0;try{Amb.step()}catch(e){}}}else if(spd===0)stepAcc=1.2;
 if(jumpY>0||vy>0){vy-=16*dt;jumpY=Math.max(0,jumpY+vy*dt);if(jumpY===0)vy=0}
 const gy=groundY(player.position.x,player.position.z,curReg);player.position.y=gy+jumpY+(sitting?(sitLift||-0.05):0);
 const n=normalAt(player.position.x,player.position.z,curReg);const hq=new THREE.Quaternion().setFromAxisAngle(up,player.userData.head||0);const tq=new THREE.Quaternion().setFromUnitVectors(up,n).multiply(hq);
 if(lying){tq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-PI/2))}
 player.quaternion.slerp(tq,Math.min(1,dt*12));
 animChar(player,t,moveSpd*(run?1.6:1),actT>t?actKind:(sitting?'sit':''),typeof actT0!=='undefined'?t-actT0:0);if(pRig.scarf)pRig.scarf.rotation.x=0.3+moveSpd*0.5+Math.sin(t*6)*0.08*moveSpd;
 if(lying&&len>0.1)lying=false;
 const reg=regionAt(player.position.x,player.position.z);if(reg!==curReg){curReg=reg;onRegion()}}
let sitting=false,lying=false,sitLift=0,camAct=0,stepAcc=1.2;
function bound(x,z){const r=curReg;if(r.b){return [Math.max(r.b[0],Math.min(r.b[1],x)),Math.max(r.b[2],Math.min(r.b[3],z))]}const [cx,cz,rr]=r.disc;const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);if(d>rr)return [cx+dx/d*rr,cz+dz/d*rr];return [x,z]}
function collide(x,z){const pr=0.38;for(const c of COLL){if(Math.abs(c.x-x)>16||Math.abs(c.z-z)>16)continue;
  if(c.t==='c'){const dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz),m=c.r+pr;if(d<m&&d>0.0001){x=c.x+dx/d*m;z=c.z+dz/d*m}}
  else{const co=Math.cos(c.ry),si=Math.sin(c.ry);const dx=x-c.x,dz=z-c.z;let lx=dx*co-dz*si,lz=dx*si+dz*co;const hw=c.hw+pr,hd=c.hd+pr;
   if(Math.abs(lx)<hw&&Math.abs(lz)<hd){if(c.soft)continue;const px=hw-Math.abs(lx),pz=hd-Math.abs(lz);if(px<pz)lx=Math.sign(lx||1)*hw;else lz=Math.sign(lz||1)*hd;x=c.x+lx*co+lz*si;z=c.z-lx*si+lz*co}}}
 return [x,z]}
function teleport(x,z,ry,snap){player.position.set(x,0,z);player.userData.head=ry||0;curReg=regionAt(x,z);onRegion();player.position.y=groundY(x,z,curReg);
 if(curReg.env==='in'||curReg.env==='bus')S.yaw=0;camSnap=true;S.pos=[x,z,ry||0];save()}
function onRegion(){try{if(curReg.id==='bus'&&!busLeaving)busPending=true}catch(e){}const z=$('#place');if(z)z.textContent=cap(placeName(curReg));if(typeof storyRegion==='function')storyRegion();const id=curReg.id,inn=curReg.env==='in';for(const c of scene.children){const r=c.userData.reg;if(!r)continue;c.visible=r==='__in'?inn:r===id}}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// ---------- Kamera ----------
let camSnap=true,camDist=null;const camT=new THREE.Vector3();
function updateCamera(dt,t){const env=curReg.env;let d=camDist||(env==='in'?9.5:env==='bus'?5.6:env==='space'?11:12.5),pitch=env==='bus'?1.05:env==='in'?0.78:0.62;
 if(env==='in'||env==='bus')S.yaw=Math.max(-0.55,Math.min(0.55,S.yaw));
 if(!S.started){if(env==='in'){S.yaw=Math.sin(t*0.25)*0.35;d=7.5;pitch=0.62}else{S.yaw+=dt*0.15;d=6.2;pitch=0.32}}
 // bei Aktionen näher heran und von der Seite, damit man sieht, was die Figur tut
 const want=(S.started&&actT>t&&env!=='bus')?1:0;camAct+=(want-camAct)*Math.min(1,dt*(want?3:1.8));let yaw=S.yaw;
 if(camAct>0.001){d*=1-(env==='in'?0.3:0.5)*camAct;pitch=pitch+((env==='in'?0.55:0.36)-pitch)*camAct;
  if(env!=='in'){const h=player.userData.head||0,wr=a=>((a+PI*3)%(PI*2))-PI;const c1=h+PI*0.38,c2=h-PI*0.38;const tgt=c1;yaw=S.yaw+wr(tgt-S.yaw)*camAct}}
 const p=player.position;camT.set(p.x,p.y+(S.started?1.1-0.35*camAct:0.9),p.z);const cx=camT.x+Math.sin(yaw)*d*Math.cos(pitch),cy=camT.y+d*Math.sin(pitch),cz=camT.z+Math.cos(yaw)*d*Math.cos(pitch);
 if(camSnap){camera.position.set(cx,cy,cz);camSnap=false}else camera.position.lerp(new THREE.Vector3(cx,cy,cz),Math.min(1,dt*6));camera.lookAt(camT)}
// ---------- NPCs ----------
function updateNPCs(t){for(const n of NPCS){if(n.reg!==curReg.id)continue;const dx=player.position.x-n.x,dz=player.position.z-n.z,d=Math.hypot(dx,dz);
 const talking=dlg&&dlg.npc===n;const target=(d<4.5||talking)?Math.atan2(dx,dz):n.baseRy;const rig=n.g.userData.rig;
 if(!curRegDisc()){let cur=n.g.rotation.y;let diff=((target-cur+PI*3)%(PI*2))-PI;n.g.rotation.y=cur+diff*0.08}
 if(rig)animChar(n.g,t+n.id,0,talking?'talk':(d<3&&!talking&&(t%6)<1?'wave':''));else if(n.g.userData.head)n.g.userData.head.rotation.z=Math.sin(t*2)*0.1}}
const curRegDisc=()=>!!curReg.disc;
