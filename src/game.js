// ===== Spiel-Engine =====
let scene,camera,renderer,hemi,sun,stars,clock3;
const OBJS=[],COLL=[],PADS=[],ANIM=[],REGOBJ={};
const up=new THREE.Vector3(0,1,0);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>Date.now();
// ---------- Speicher ----------
const SKEY='pueblo-estrella-v1';
let S={w:{},stamps:{},sound:true,look:null,name:'',pos:null,time:9*60,yaw:0,sunsets:0,talked:{},started:false};
try{const raw=localStorage.getItem(SKEY);if(raw)Object.assign(S,JSON.parse(raw))}catch(e){}S.started=false;
let saveT=0;function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}},400)}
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
 g.traverse(m=>{if(m.name==='bulb')a.bulb=m;if(m.name==='bob')a.bob=m;if(m.name==='sails')a.sails=m;if(m.name==='seat')a.seat=m;if(m.name==='prop')a.prop=m;if(m.name==='flock')a.flock=m;if(m.name==='wings')a.wings=m;if(m.name==='wag')a.wag=m;if(m.name==='spin')a.spin=m;if(m.name==='smoke')(a.smoke=a.smoke||[]).push(m);if(m.name&&m.name[0]==='L'&&m.name.length===2)(a.lights=a.lights||{})[m.name[1]]=m});
 for(const k of ['bulb','bob','sails','seat','prop','flock','wings','wag','spin','smoke','lights'])if(a[k])any=true;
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
 if(train){const c=(t%32);train.visible=c<10&&curReg.id==='campo';train.position.x=420-c*26;if(c<0.05&&curReg.id==='campo'&&Math.abs(player.position.z+48)<20)toast('¡Viene un <b>tren</b>!',null,'el tren')}
 // Busszene
 if(curReg.id==='bus'&&busScenery)busScenery.children.forEach(o=>{o.position.z+=dt*(busRide?14:0);if(o.position.z>445)o.position.z-=50});
 if(farolPlanet&&curReg.id==='farolero'){const on=Math.floor(t/2.5)%2===0;bgTarget=on?0x1a1f4a:0x6a8fd0}
}
// ---------- Szene ----------
let player,pRig,curReg=REGIONS[0],train,busModel,busScenery,busRide=false,farolPlanet=true,bgTarget=null;
const keys={};let joy={x:0,y:0,on:false};let vy=0,jumpY=0,actT=0,actKind='',lastMove=0,moveSpd=0;
function init(){
 const stage=$('#stage');renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(innerWidth,innerHeight);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;stage.appendChild(renderer.domElement);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x9fdcff);scene.fog=new THREE.Fog(0x9fdcff,45,120);
 camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,0.1,320);
 hemi=new THREE.HemisphereLight(0xffffff,0xb9d99a,0.32);scene.add(hemi);scene.add(new THREE.AmbientLight(0xffffff,0.1));
 sun=new THREE.DirectionalLight(0xfff6e0,0.62);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=140;sun.shadow.bias=-0.0008;sun.shadow.normalBias=0.02;scene.add(sun);scene.add(sun.target);
 const sg=new THREE.BufferGeometry();const sp=[];for(let i=0;i<1400;i++){const v=new THREE.Vector3().randomDirection?new THREE.Vector3().randomDirection():new THREE.Vector3(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).normalize();if(v.y<-0.1)v.y=-v.y;v.multiplyScalar(300);sp.push(v.x,v.y,v.z)}
 sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false}));scene.add(stars);
 buildWorld();buildExtras();
 player=chibi(lookOf());scene.add(player);pRig=player.userData.rig;
 const p=S.pos&&S.pos.length===3?S.pos:[0,7,0];teleport(p[0],p[1],p[2],true);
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
 ground(90,300,260,40,0xe8dcc8,'__in');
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
  const sa=((h-6)/12)*PI;sun.intensity=Math.max(0.1,Math.sin(Math.max(0.15,Math.min(PI-0.15,sa)))*0.66)*(1-dark*0.65);sun.color.set(dark>0.3?0x9fb0ff:(h>17.5||h<8)?0xffc89a:0xfff6e0);hemi.intensity=0.32-dark*0.12}
 else if(env==='in'){bg=new THREE.Color(0xf6ead6);sun.intensity=0.55;sun.color.set(0xfff2dc);hemi.intensity=0.36;fogN=60;fogF=200}
 else{bg=new THREE.Color(bgTarget&&curReg.id==='farolero'?bgTarget:0x10163f);dark=1;sun.intensity=0.62;sun.color.set(0xfff0d8);hemi.intensity=0.32;fogN=80;fogF=260;
  if(sunsetT>t&&curReg.id==='b612'){const k=Math.sin((1-(sunsetT-t)/7)*PI);bg.lerp(new THREE.Color(0xff8a5a),k);dark=1-k}}
 scene.background.lerp(bg,Math.min(1,dt*3));scene.fog.color.copy(scene.background);scene.fog.near=fogN;scene.fog.far=fogF;
 stars.material.opacity=Math.min(1,dark)*(env==='in'||env==='bus'?0:1);stars.position.copy(camera.position);
 const p=player.position;const sd=env==='space'?new THREE.Vector3(-12,30,14):new THREE.Vector3(Math.cos((h-6)/12*PI)*-25,Math.max(8,Math.sin((h-6)/12*PI)*35),14);
 sun.position.copy(p).add(sd);sun.target.position.copy(p)}
// ---------- Hauptschleife ----------
let tAcc=0,hudT=0,lastClock='';
function loop(){requestAnimationFrame(loop);const dt=Math.min(0.05,clock3.getDelta());const t=clock3.elapsedTime;
 if(S.started&&!uiBlock()){S.time+=dt*1.0}
 updatePlayer(dt,t);animate(t,dt);updateNPCs(t);updateCamera(dt,t);updateEnv(dt,t);updateGlow(t);
 hudT-=dt;if(hudT<0){hudT=0.3;updateHUD()}
 renderer.render(scene,camera);updateLabels()}
function uiBlock(){return !!(dlg||modalOpen||!S.started||fading)}
// ---------- Spieler ----------
function updatePlayer(dt,t){let ix=0,iz=0;if(!uiBlock()){if(keys.KeyW||keys.ArrowUp)iz-=1;if(keys.KeyS||keys.ArrowDown)iz+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;if(joy.on){ix+=joy.x;iz+=joy.y}}
 const len=Math.hypot(ix,iz);const run=keys.ShiftLeft||keys.ShiftRight||(joy.on&&Math.hypot(joy.x,joy.y)>0.92);let spd=0;
 if(len>0.1&&actT<t){const yaw=S.yaw;const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);let mx=(rx*ix-fx*iz)/Math.max(1,len),mz=(rz*ix-fz*iz)/Math.max(1,len);
  spd=(run?7.2:4.2)*Math.min(1,len);let nx=player.position.x+mx*spd*dt,nz=player.position.z+mz*spd*dt;[nx,nz]=collide(nx,nz);[nx,nz]=bound(nx,nz);
  player.position.x=nx;player.position.z=nz;player.userData.head=Math.atan2(mx,mz);lastMove=t;sitting=false}
 moveSpd+=((spd/4.2)-moveSpd)*Math.min(1,dt*10);
 if(jumpY>0||vy>0){vy-=16*dt;jumpY=Math.max(0,jumpY+vy*dt);if(jumpY===0)vy=0}
 const gy=groundY(player.position.x,player.position.z,curReg);player.position.y=gy+jumpY+(sitting?-0.05:0);
 const n=normalAt(player.position.x,player.position.z,curReg);const hq=new THREE.Quaternion().setFromAxisAngle(up,player.userData.head||0);const tq=new THREE.Quaternion().setFromUnitVectors(up,n).multiply(hq);
 if(lying){tq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-PI/2))}
 player.quaternion.slerp(tq,Math.min(1,dt*12));
 animChar(player,t,moveSpd*(run?1.6:1),actT>t?actKind:(sitting?'sit':''));if(pRig.scarf)pRig.scarf.rotation.x=0.3+moveSpd*0.5+Math.sin(t*6)*0.08*moveSpd;
 if(lying&&len>0.1)lying=false;
 const reg=regionAt(player.position.x,player.position.z);if(reg!==curReg){curReg=reg;onRegion()}}
let sitting=false,lying=false;
function bound(x,z){const r=curReg;if(r.b){return [Math.max(r.b[0],Math.min(r.b[1],x)),Math.max(r.b[2],Math.min(r.b[3],z))]}const [cx,cz,rr]=r.disc;const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);if(d>rr)return [cx+dx/d*rr,cz+dz/d*rr];return [x,z]}
function collide(x,z){const pr=0.38;for(const c of COLL){if(Math.abs(c.x-x)>16||Math.abs(c.z-z)>16)continue;
  if(c.t==='c'){const dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz),m=c.r+pr;if(d<m&&d>0.0001){x=c.x+dx/d*m;z=c.z+dz/d*m}}
  else{const co=Math.cos(c.ry),si=Math.sin(c.ry);const dx=x-c.x,dz=z-c.z;let lx=dx*co-dz*si,lz=dx*si+dz*co;const hw=c.hw+pr,hd=c.hd+pr;
   if(Math.abs(lx)<hw&&Math.abs(lz)<hd){if(c.soft)continue;const px=hw-Math.abs(lx),pz=hd-Math.abs(lz);if(px<pz)lx=Math.sign(lx||1)*hw;else lz=Math.sign(lz||1)*hd;x=c.x+lx*co+lz*si;z=c.z-lx*si+lz*co}}}
 return [x,z]}
function teleport(x,z,ry,snap){player.position.set(x,0,z);player.userData.head=ry||0;curReg=regionAt(x,z);onRegion();player.position.y=groundY(x,z,curReg);
 if(curReg.env==='in'||curReg.env==='bus')S.yaw=0;camSnap=true;S.pos=[x,z,ry||0];save()}
function onRegion(){const z=$('#place');if(z)z.textContent=cap(curReg.es);const id=curReg.id,inn=curReg.env==='in';for(const c of scene.children){const r=c.userData.reg;if(!r)continue;c.visible=r==='__in'?inn:r===id}}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// ---------- Kamera ----------
let camSnap=true,camDist=null;const camT=new THREE.Vector3();
function updateCamera(dt,t){const env=curReg.env;let d=camDist||(env==='in'?9.5:env==='bus'?5.6:env==='space'?11:12.5),pitch=env==='bus'?1.05:env==='in'?0.78:0.62;
 if(!S.started){S.yaw+=dt*0.15;d=6.2;pitch=0.32}
 if(env==='in'||env==='bus')S.yaw=Math.max(-0.55,Math.min(0.55,S.yaw));
 const p=player.position;camT.set(p.x,p.y+(S.started?1.1:0.9),p.z);const cx=camT.x+Math.sin(S.yaw)*d*Math.cos(pitch),cy=camT.y+d*Math.sin(pitch),cz=camT.z+Math.cos(S.yaw)*d*Math.cos(pitch);
 if(camSnap){camera.position.set(cx,cy,cz);camSnap=false}else camera.position.lerp(new THREE.Vector3(cx,cy,cz),Math.min(1,dt*6));camera.lookAt(camT)}
// ---------- NPCs ----------
function updateNPCs(t){for(const n of NPCS){if(n.reg!==curReg.id)continue;const dx=player.position.x-n.x,dz=player.position.z-n.z,d=Math.hypot(dx,dz);
 const talking=dlg&&dlg.npc===n;const target=(d<4.5||talking)?Math.atan2(dx,dz):n.baseRy;const rig=n.g.userData.rig;
 if(!curRegDisc()){let cur=n.g.rotation.y;let diff=((target-cur+PI*3)%(PI*2))-PI;n.g.rotation.y=cur+diff*0.08}
 if(rig)animChar(n.g,t+n.id,0,talking?'talk':(d<3&&!talking&&(t%6)<1?'wave':''));else if(n.g.userData.head)n.g.userData.head.rotation.z=Math.sin(t*2)*0.1}}
const curRegDisc=()=>!!curReg.disc;
// ---------- Leuchten & Labels ----------
const GLOW_N=3;let near=[],focus=null;const rings=[];const tmpV=new THREE.Vector3();
function edgeDist(ob,x,z){if(ob.rect){const co=Math.cos(ob.ry),si=Math.sin(ob.ry);const dx=x-ob.x,dz=z-ob.z;const lx=dx*co-dz*si,lz=dx*si+dz*co;return Math.hypot(Math.max(0,Math.abs(lx)-ob.rect[0]),Math.max(0,Math.abs(lz)-ob.rect[1]))}return Math.max(0,Math.hypot(x-ob.x,z-ob.z)-ob.r)}
function updateGlow(t){if(!rings.length)for(let i=0;i<GLOW_N;i++){const m=new THREE.Mesh(new THREE.RingGeometry(0.85,1,40),new THREE.MeshBasicMaterial({color:0xffd75e,transparent:true,opacity:0.8,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.visible=false;scene.add(m);rings.push(m)}
 const list=REGOBJ[curReg.id]||[];const px=player.position.x,pz=player.position.z;const cand=[];
 if(S.started&&!fading)for(const ob of list){if(ob.hidden)continue;const d=edgeDist(ob,px,pz);const lim=ob.kind==='npc'?2.6:2.3;if(d<lim)cand.push([d,ob])}
 cand.sort((a,b)=>a[0]-b[0]);const nw=cand.slice(0,GLOW_N).map(c=>c[1]);
 for(const ob of near)if(!nw.includes(ob))setGlow(ob,0);
 for(const ob of nw){if(!near.includes(ob))onApproach(ob)}
 near=nw;focus=near[0]||null;const k=0.28+Math.sin(t*4)*0.14;
 near.forEach((ob,i)=>{setGlow(ob,ob===focus?k+0.1:k*0.7);const r=rings[i];r.visible=true;const rr=ob.rect?Math.max(ob.rect[0],ob.rect[1])*0.9+0.4:Math.max(0.55,ob.r+0.35);r.scale.setScalar(rr*(1+Math.sin(t*3)*0.04));r.position.copy(ob.base);
  if(ob.n&&curReg.disc){r.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),ob.n)}else r.rotation.set(-PI/2,0,0);r.material.opacity=ob===focus?0.95:0.55});
 for(let i=near.length;i<GLOW_N;i++)rings[i].visible=false}
function setGlow(ob,k){for(const m of ob.mats){const b=m.userData.base||new THREE.Color();m.emissive.setRGB(Math.min(1,b.r+1.0*k),Math.min(1,b.g+0.82*k),Math.min(1,b.b+0.4*k))}}
function onApproach(ob){const k=mainKey(ob);if(k&&!S.w[k]){seen(k,true);if(S.sound&&ob.kind!=='npc')speak(DICT[k].es)}}
function mainKey(ob){if(ob.kind==='npc')return DICT[ob.role]?ob.role:null;return ob.words.find(k=>DICT[k])}
const lblEls=[];
function updateLabels(){const box=$('#labels');while(lblEls.length<GLOW_N){const d=document.createElement('button');d.className='lbl';d.type='button';box.appendChild(d);d.addEventListener('click',()=>{const ob=d._ob;if(ob)interact(ob,true)});lblEls.push(d)}
 lblEls.forEach((el,i)=>{const ob=near[i];if(!ob||modalOpen){el.style.display='none';el._ob=null;return}
  tmpV.copy(ob.anchor);tmpV.project(camera);if(tmpV.z>1){el.style.display='none';return}
  const x=(tmpV.x*0.5+0.5)*innerWidth,y=(-tmpV.y*0.5+0.5)*innerHeight;el.style.display='block';el.style.left=x+'px';el.style.top=y+'px';el.classList.toggle('focus',ob===focus);
  const sig=ob.id+(ob===focus?'f':'')+(dlg?'d':'');if(el._sig!==sig){el._sig=sig;el._ob=ob;el.innerHTML=labelHTML(ob,ob===focus)}})}
function labelHTML(ob,f){if(ob.kind==='npc'){const r=DICT[ob.role];return `<span class="ln">${esc(ob.name)}</span>${r?`<span class="lw">${artHTML(r.es)}</span>`:''}${f?`<span class="lk">${isTouch?'Tippen':'E'} · hablar</span>`:''}`}
 const k=mainKey(ob);const d=DICT[k];const more=ob.words.length-1;
 const act=ob.o.act&&DICT[ob.o.act]?ob.o.act:null;const hint=ob.kind==='door'?'entrar':ob.o.travel?(ob.o.travel==='bus'?'esperar el autobús':'viajar'):act?act:'mirar';
 return `<span class="lw">${artHTML(d.es)}</span><span class="ld">${esc(d.de)}${more>0?` <i>+${more}</i>`:''}</span>${f?`<span class="lk">${isTouch?'Tippen':'E'} · ${esc(hint)}</span>`:''}`}
function artHTML(es){const o=DICT[es];const {art,w}=nounSplit(es);const t=o?o.t:'n';if(art){const g=o&&o.fem?'f':(art==='la'||art==='las')?'f':'m';return `<b class="a ${g}">${art}</b> ${esc(w)}`}return `<b class="t-${t}">${esc(es)}</b>`}
// ---------- Interaktion ----------
function interact(ob,fromClick){if(!ob)return;if(dlg){nextLine();return}
 if(ob.kind==='npc'){startDialog(ob);return}
 if(ob.kind==='door'){ob.words.forEach(k=>seen(k));const [x,z,ry]=ob.o.door.to;doAct(ob,'entrar',true);fadeTo(()=>teleport(x,z,ry));return}
 if(ob.o.travel){ob.words.slice(0,3).forEach(k=>seen(k));if(ob.o.travel==='bus')waitBus(ob);else openTravel(ob.o.travel);return}
 const act=ob.o.act&&DICT[ob.o.act]?ob.o.act:null;if(act&&!fromClick)doAct(ob,act);openCard(ob,act&&!fromClick?act:mainKey(ob))}
function doAct(ob,act,quiet){seen(act,quiet);const t=clock3.elapsedTime;actT=t+1.3;actKind='act';sitting=false;lying=false;
 if(['sentarse','descansar'].includes(act)){sitting=true;actT=0}
 if(['tumbarse','dormir'].includes(act)){lying=true;actT=0}
 if(['saludar','aplaudir','volar'].includes(act))actKind='wave';
 if(!quiet){const say=ob.o.say||actSentence(act,ob);bubble(say);if(S.sound)speak(say)}
 const a=ANIM.find(x=>x.g===ob.g);
 if(ob.o.lamp&&a){a.forceOn=t+12;a.bulb&&a.bulb.material.emissive.set(0xffc84a)}
 if(ob.o.pigeon)ANIM.filter(x=>x.o&&x.o.pigeon).forEach(x=>x.flyT=t+3);
 if(ob.o.dog&&a)a.happyT=t+3;
 if(act==='jugar'&&a)a.swingT=t+4;
 if(ob.o.sprout&&a)a.hideT=t+60;
 if(act==='reparar'){const pl=ANIM.find(x=>x.prop);if(pl)pl.spinT=t+3.5}
 if(ob.o.sunset){S.sunsets=(S.sunsets||0)+1;sunsetT=t+7;toast(`Puesta de sol n.º ${S.sunsets}${S.sunsets>=44?' · ¡cuarenta y cuatro!':''}`,'Sonnenuntergang','la puesta de sol');seen('la puesta de sol')}
 if(ob.o.echo){const w=['¡Hola!','¡hola…!','hola…','hola…'];w.forEach((s,i)=>setTimeout(()=>{bubble(s);if(S.sound)speak(s,1-i*0.25)},i*900))}
 if(act==='cruzar'&&semState!=='g'){bubble('Espero: el semáforo está en rojo.');if(S.sound)speak('Espero: el semáforo está en rojo.')}
 save()}
function actSentence(act,ob){const d=DICT[act];if(d&&d.ex)return d.ex;try{return '¡'+cap(conj(act).T.Presente[0])+'!'}catch(e){return act}}
// ---------- Reisen ----------
const STOPS={pueblo:{x:14,z:30.6,es:'El pueblo',de:'Das Dorf'},campo:{x:314,z:30.6,es:'El campo',de:'Das Land'},desierto:{x:-286,z:30.6,es:'El desierto',de:'Die Wüste'}};
let busFrom='pueblo';
function waitBus(ob){const t=clock3.elapsedTime;busFrom=ob.reg;doAct(ob,'esperar');const st=STOPS[ob.reg];busModel.visible=true;busModel.position.set(st.x-50,0,31.6);busModel.userData.reg=ob.reg;
 toast('Esperas el autobús…','Du wartest auf den Bus');const t0=performance.now();
 (function drive(){const k=Math.min(1,(performance.now()-t0)/2600);const e=1-Math.pow(1-k,3);busModel.position.x=st.x-50+50*e;if(k<1)requestAnimationFrame(drive);else{seen('subir');fadeTo(()=>{busModel.visible=false;teleport(0,424,PI);busRide=false;
  if(!S.talked.paco){const p=NPCS.find(n=>n.npc==='paco');startDialog(p,()=>openBusMenu())}else openBusMenu()})}})()}
function openBusMenu(){const opts=Object.keys(STOPS).filter(k=>k!==busFrom).map(k=>({k,es:STOPS[k].es,de:STOPS[k].de}));
 showModal(`<h2>¿Adónde vas?</h2><p class="sub">Wohin fährst du? Wähle die <b>próxima parada</b>. Du kannst vorher im Bus herumlaufen.</p><div class="dest">${opts.map(o=>`<button data-k="${o.k}"><b>${esc(o.es)}</b><span>${esc(o.de)}</span></button>`).join('')}<button data-k="stay"><b>Todavía no</b><span>Noch im Bus bleiben</span></button></div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;closeModal();if(k==='stay'){toast('Pulsa el timbre (la campana roja) cuando quieras bajar.','Drück die Klingel, wenn du aussteigen willst.');busPending=true;return}rideTo(k)})}
let busPending=false;
function rideTo(k){busRide=true;busPending=false;seen('la próxima parada');const st=STOPS[k];const msg='Próxima parada: '+st.es.toLowerCase().replace(/^el /,'el ');toast(esc(msg),st.de,'la próxima parada');if(S.sound)speak(msg);
 setTimeout(()=>{fadeTo(()=>{busRide=false;teleport(st.x,st.z,0);seen('bajar');seen('llegar');toast('Has llegado: '+esc(st.es),'Du bist angekommen')})},3800)}
function openTravel(kind){const planets=REGIONS.filter(r=>r.disc);const opts=planets.filter(r=>r.id!==curReg.id).map(r=>({k:r.id,es:r.es,de:ZONES[r.id]?ZONES[r.id].de:''}));
 const earth=[{k:'E:desierto',es:'La Tierra · el desierto',de:'Zur Erde: Wüste'},{k:'E:campo',es:'La Tierra · el campo',de:'Zur Erde: Land'},{k:'E:pueblo',es:'La Tierra · el pueblo',de:'Zur Erde: Dorf'}];
 const all=curReg.env==='space'?opts.concat(earth):opts;
 showModal(`<h2>${curReg.env==='space'?'¿Adónde vuelas?':'¿Viajamos a las estrellas?'}</h2><p class="sub">${curReg.env==='space'?'Die Vögel tragen dich zum nächsten Planeten – wie den kleinen Prinzen.':'Durch das Teleskop (oder mit den Vögeln) zu den Planeten aus dem Buch.'}</p><div class="dest">${all.map(o=>`<button data-k="${o.k}"><b>${esc(cap(o.es))}</b><span>${esc(o.de)}</span></button>`).join('')}</div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;closeModal();seen('viajar');
  if(k.startsWith('E:')){const st=STOPS[k.slice(2)];fadeTo(()=>teleport(st.x,st.z-3,0));return}const r=REGIONS.find(x=>x.id===k);fadeTo(()=>teleport(r.disc[0],r.disc[1]+3.4,PI))})}
// ---------- Lernstand ----------
const INT=[0,10*60e3,24*3600e3,3*24*3600e3,7*24*3600e3,16*24*3600e3];
function seen(k,quiet){const d=DICT[k];if(!d)return;if(S.w[k])return;S.w[k]={s:now(),b:0,d:now(),c:0,x:0};if(!quiet||true){toast(`Neues Wort: ${artHTML(k)}`,d.de,k);chime()}updateStats();save()}
function grade(k,ok){const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});if(ok){w.b=Math.min(5,w.b+1);w.c++;w.d=now()+INT[w.b]}else{w.b=Math.max(0,Math.min(1,w.b));w.x++;w.d=now()+INT[1]/2}save()}
const learned=k=>S.w[k]&&S.w[k].b>=2;
function dueList(){return Object.keys(S.w).filter(k=>DICT[k]&&S.w[k].d<=now()).sort((a,b)=>S.w[a].d-S.w[b].d)}
const PKEYS=DICT_ORDER.filter(k=>DICT[k].caps.length);
function updateStats(){const seenN=Object.keys(S.w).filter(k=>DICT[k]).length;const lrn=Object.keys(S.w).filter(learned).length;const pS=PKEYS.filter(k=>S.w[k]).length,pL=PKEYS.filter(learned).length;
 $('#st-seen').textContent=seenN;$('#st-learn').textContent=lrn;$('#st-pp').textContent=pL+' / '+PKEYS.length;$('#st-ppbar').style.width=(pS/PKEYS.length*100).toFixed(1)+'%';$('#st-pplbar').style.width=(pL/PKEYS.length*100).toFixed(1)+'%';
 const due=dueList().length;const b=$('#due');b.textContent=due;b.style.display=due?'grid':'none'}
// ---------- HUD-Sätze ----------
const HW=['doce','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once'];
const MW={5:'cinco',10:'diez',20:'veinte',25:'veinticinco'};
function clockES(){let h=Math.floor(hour()),m=Math.round((S.time%60)/5)*5;if(m===60){m=0;h=(h+1)%24}let hh=h,part,key=null;
 if(m<=30){part=m===0?'en punto':m===15?'y cuarto':m===30?'y media':'y '+MW[m];key=m===0?'en punto':m===15?'y cuarto':m===30?'y media':null}else{hh=(h+1)%24;const r=60-m;part=r===15?'menos cuarto':'menos '+MW[r];key=r===15?'menos cuarto':null}
 const w=HW[hh%12];const pre=(hh%12===1)?'Es la':'Son las';const per=(hh>=1&&hh<6)?'de la madrugada':(hh>=6&&hh<13)?'de la mañana':(hh>=13&&hh<21)?'de la tarde':'de la noche';
 const pk=per.replace('de ','');return {txt:`${pre} ${w} ${part} ${per}.`,html:`${pre} ${w} ${key?`<a data-k="${key}">${part}</a>`:part} <a data-k="${pk}">${per}</a>.`,keys:[key,pk].filter(Boolean)}}
function deArt(es){const {art,w}=nounSplit(es);if(art==='el')return 'del '+w;return 'de '+es}
function locSentence(){const px=player.position.x,pz=player.position.z;const env=curReg.env;
 if(env==='bus')return {html:'Estoy <a data-k="dentro de">dentro</a> del autobús.',k:'dentro de'};
 let best=null,bd=99;for(const ob of (REGOBJ[curReg.id]||[])){if(ob.kind==='npc')continue;const k=mainKey(ob);if(!k||DICT[k].t!=='n')continue;const d=edgeDist(ob,px,pz);if(d<bd){bd=d;best=ob}}
 if(env==='in'){const r=curReg.es;let s=`Estoy <a data-k="dentro de">dentro</a> ${deArt(r)}`;if(best&&bd<1.6)s+=`, <a data-k="al lado de">al lado</a> ${deArt(mainKey(best))}`;return {html:s+'.',k:'dentro de'}}
 if(env==='space')return {html:`Estoy en ${esc(curReg.es)}.`};
 if(!best||bd>6)return curReg.id==='pueblo'?{html:'Estoy en el pueblo.'}:{html:`Estoy <a data-k="lejos de">lejos</a> del pueblo.`,k:'lejos de'};
 const k=mainKey(best);let prep='cerca de';
 if(best.o.tree&&bd<1.8)prep='debajo de';else if(best.o.front&&bd<5){const fx=Math.sin(best.ry),fz=Math.cos(best.ry);const dx=px-best.x,dz=pz-best.z,l=Math.hypot(dx,dz)||1;const dot=(dx*fx+dz*fz)/l;prep=dot>0.45?'delante de':dot<-0.45?'detrás de':'al lado de'}else if(bd<1.4)prep='al lado de';
 const word=prep.replace(/ de$/,'');return {html:`Estoy <a data-k="${prep}">${word}</a> ${esc(deArt(k))}.`,k:prep}}
let idleT=0;
function updateHUD(){if(!S.started)return;const L=locSentence();$('#loc').innerHTML=L.html;if(L.k)seenSoft(L.k);
 const t=clock3.elapsedTime;let a;if(dlg)a=['hablando','hablar'];else if(jumpY>0)a=['saltando','saltar'];else if(moveSpd>1.3)a=['corriendo','correr'];else if(moveSpd>0.15)a=['caminando','caminar'];else if(sitting)a=['sentado','sentarse'];else if(lying)a=['tumbado','tumbarse'];else if(t-lastMove>4)a=['esperando','esperar'];
 $('#act').innerHTML=a?`Estoy <a data-k="${a[1]}">${a[0]}</a>.`:'';if(a&&DICT[a[1]])seenSoft(a[1]);
 const env=curReg.env;if(env==='out'||env==='desert'||env==='in'){const c=clockES();if(c.txt!==lastClock){lastClock=c.txt;$('#clock').innerHTML=c.html;c.keys.forEach(seenSoft)}$('#clock').style.display=''}else $('#clock').style.display='none';
 const h=hour();if(env==='out'||env==='desert'){if(h>=19&&h<19.3&&!evT.sunset){evT.sunset=1;toast('Mira: ¡la puesta de sol!','Schau: der Sonnenuntergang!','la puesta de sol');seen('la puesta de sol')}
  if(h>=6.3&&h<6.6&&!evT.dawn){evT.dawn=1;toast('Ya es el amanecer.','Es dämmert.','el amanecer');seen('el amanecer')}if(h>=21&&h<21.3&&!evT.night){evT.night=1;toast('Es de noche: mira las estrellas.','Es ist Nacht: schau dir die Sterne an.','la estrella');seen('la noche');seen('la estrella')}
  if(h>12&&h<13){evT.sunset=evT.dawn=evT.night=0}}}
const evT={};
let softT={};function seenSoft(k){if(!DICT[k]||S.w[k])return;softT[k]=(softT[k]||0)+1;if(softT[k]>=3)seen(k)}
// ---------- Sprache & Klang ----------
let esVoice=null;function pickVoice(){try{const v=speechSynthesis.getVoices();esVoice=v.find(x=>/^es[-_]ES/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null}catch(e){}}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice()}catch(e){}
function speak(text,vol){try{const s=String(text).replace(/<[^>]+>/g,'');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='es-ES';if(esVoice)u.voice=esVoice;u.rate=0.92;u.volume=vol==null?1:Math.max(0.15,vol);speechSynthesis.speak(u)}catch(e){}}
let actx=null;function chime(){try{if(!actx)return;const t=actx.currentTime;[784,988,1319].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*0.07);g.gain.linearRampToValueAtTime(0.08,t+i*0.07+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+i*0.07+0.35);o.connect(g).connect(actx.destination);o.start(t+i*0.07);o.stop(t+i*0.07+0.4)})}catch(e){}}
function blip(ok){try{if(!actx)return;const t=actx.currentTime;const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.setValueAtTime(ok?660:220,t);o.frequency.linearRampToValueAtTime(ok?990:180,t+0.15);g.gain.setValueAtTime(0.08,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.3);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+0.32)}catch(e){}}
// ---------- UI-Bausteine ----------
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function toast(html,de,k){const box=$('#toasts');const d=document.createElement('div');d.className='toast';d.innerHTML=`<div>${html}</div>${de?`<small>${esc(de)}</small>`:''}`;if(k&&DICT[k]){d.classList.add('click');d.onclick=()=>openCard(null,k)}box.prepend(d);
 while(box.children.length>3)box.lastChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},3600)}
let bubT=0;function bubble(text){const b=$('#bubble');b.innerHTML=linkify(text);b.style.display='block';b._t=clock3.elapsedTime+3.2}
function linkify(s){return esc(s)}
function posBubble(){const b=$('#bubble');if(b.style.display!=='block')return;if(clock3.elapsedTime>b._t){b.style.display='none';return}tmpV.copy(player.position);tmpV.y+=2.3;tmpV.project(camera);b.style.left=((tmpV.x*0.5+0.5)*innerWidth)+'px';b.style.top=((-tmpV.y*0.5+0.5)*innerHeight)+'px'}
let fading=false;function fadeTo(fn){const f=$('#fade');fading=true;f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{f.classList.remove('on');fading=false},250)},420)}
// ---------- Wortkarte ----------
let cardOb=null,cardKey=null,cardTense='Presente';
const TL={n:'Nomen',v:'Verb',a:'Adjektiv',d:'Präposition / Adverb',f:'Ausdruck'};
function openCard(ob,k){if(!k||!DICT[k])return;cardOb=ob;cardKey=k;seen(k);renderCard();$('#card').classList.add('show');if(S.sound)speak(DICT[k].es)}
function closeCard(){$('#card').classList.remove('show');cardOb=null}
function renderCard(){const k=cardKey,d=DICT[k];const el=$('#card .in');let h='';
 if(cardOb&&cardOb.words.length>1)h+=`<div class="chips">${cardOb.words.filter(x=>DICT[x]).map(x=>`<button class="chip ${x===k?'on':''} ${stCls(x)}" data-k="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
 h+=`<div class="wh"><span class="ww">${artHTML(k)}</span><button class="spk" data-say="${esc(d.es)}" aria-label="Anhören">${SPK}</button></div><div class="wde">${esc(d.de)}</div>`;
 let meta=[TL[d.t]];if(d.t==='n'){const g=gender(d);meta.push(g==='f'?'feminin':'maskulin');if(d.fem)meta.push('Artikel „el" wegen betontem a-');const pl=plural(d);if(pl)meta.push('Plural: <b>'+esc(pl)+'</b>')}
 if(d.t==='a'&&!/\s/.test(d.es)){const f=adjForms(d.es);meta.push('<b>'+f.map(esc).join(' · ')+'</b>')}
 h+=`<div class="meta">${meta.join(' · ')}</div>`;
 if(d.caps.length)h+=`<div class="pp">El principito · Kap. ${d.caps.map(c=>ROMAN[c-1]).join(', ')} <span>${d.caps.map(c=>esc(CHAPTERS[c-1])).slice(0,2).join(' · ')}</span></div>`;
 if(d.t==='v'){const r=conj(d.es);const tenses=Object.keys(r.T);h+=`<div class="tabs">${tenses.map(t=>`<button class="tab ${t===cardTense?'on':''}" data-t="${t}">${t}</button>`).join('')}</div>`;
  h+=`<table class="cj">${r.T[cardTense].map((f,i)=>`<tr><td>${PERS[i]}</td><td><button class="say" data-say="${esc(f)}">${esc(f)}</button></td></tr>`).join('')}</table>`;
  h+=`<div class="meta">Gerundio <b>${esc(r.g)}</b> · Participio <b>${esc(r.pp)}</b> · Imperativo (tú) <b>${esc(r.im)}</b></div><div class="tip">${TIP[cardTense]}</div>`}
 if(d.ex)h+=`<div class="ex"><button class="say" data-say="${esc(d.ex)}">${SPK}<span>${esc(d.ex)}</span></button><small>${esc(d.exde)}</small></div>`;
 const z=[...d.zones].map(id=>ZONES[id]&&ZONES[id].es).filter(Boolean);if(z.length)h+=`<div class="meta">Zu finden: ${z.map(esc).join(', ')}</div>`;
 const w=S.w[k];h+=`<div class="srs"><span class="dot ${stCls(k)}"></span>${!w?'Neu':learned(k)?'Gelernt (Stufe '+w.b+'/5)':'Gesehen · Stufe '+w.b+'/5'}<button class="mini" data-know="1">Kann ich schon</button><button class="mini" data-q1="1">Kurz üben</button></div>`;
 el.innerHTML=h}
const TIP={Presente:'Gegenwart: was jetzt oder regelmäßig passiert.',Indefinido:'Abgeschlossene Handlung in der Vergangenheit – im Buch die häufigste Erzählzeit.',Imperfecto:'Hintergrund, Gewohnheit, Beschreibung in der Vergangenheit.',Perfecto:'Vergangenheit mit Bezug zur Gegenwart (heute, schon, noch nie).',Futuro:'Zukunft oder Vermutung.',Condicional:'Würde-Form: Wünsche, Höflichkeit, Hypothesen.',Subjuntivo:'B2-Schlüssel: nach Wunsch, Gefühl, Zweifel (quiero que…, ojalá…).'};
function stCls(k){return !S.w[k]?'s0':learned(k)?'s2':'s1'}
// ---------- Dialog ----------
let dlg=null;
function startDialog(n,after){dlg={npc:n,i:0,after,de:false};closeCard();$('#dialog').classList.add('show');renderLine();if(n.role&&DICT[n.role])seen(n.role,true)}
function renderLine(){const n=dlg.npc,l=n.lines[dlg.i];l.p.forEach(s=>{if(s.k)seen(s.k)});
 $('#dlg-name').textContent=n.name;$('#dlg-text').innerHTML=l.p.map(s=>s.k&&DICT[s.k]?`<button class="kw ${DICT[s.k].t}" data-k="${esc(s.k)}">${esc(s.t)}</button>`:esc(s.t)).join('');
 $('#dlg-de').textContent=l.de;$('#dlg-de').style.display=dlg.de?'block':'none';const last=dlg.i>=n.lines.length-1;
 $('#dlg-next').textContent=last?'Tschüss':'Weiter';$('#dlg-quiz').style.display=last?'inline-flex':'none';$('#dlg-prog').textContent=(dlg.i+1)+' / '+n.lines.length;
 if(S.sound)speak(l.p.map(s=>s.t).join(''))}
function nextLine(){if(!dlg)return;if(dlg.i<dlg.npc.lines.length-1){dlg.i++;renderLine()}else endDialog()}
function endDialog(){if(!dlg)return;const d=dlg;S.talked[d.npc.npc]=1;save();dlg=null;$('#dialog').classList.remove('show');try{speechSynthesis.cancel()}catch(e){}if(d.after)d.after()}
// ---------- Modal ----------
let modalOpen=null;
function showModal(html,kind){const m=$('#modal');m.querySelector('.box').innerHTML=`<button class="x" aria-label="Schließen">×</button>`+html;m.classList.add('show');modalOpen=kind||'1';m.querySelector('.x').onclick=closeModal}
function closeModal(){$('#modal').classList.remove('show');modalOpen=null;if(quiz)quiz=null}
// ---------- Quiz ----------
let quiz=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/[¿?¡!.,;:«»"…]/g,'').replace(/\s+/g,' ').trim();
function startQuiz(list,title,opt){list=list.filter(k=>DICT[k]);if(!list.length){toast('Noch keine Wörter zum Üben.');return}
 const qs=shuffle(list.slice()).slice(0,opt&&opt.n||10).map(makeQ);quiz={qs,i:0,ok:0,title,opt:opt||{},wrong:[]};if(dlg)endDialog();closeCard();showModal('<div id="qz"></div>','quiz');renderQ()}
function makeQ(k){const d=DICT[k];let types=['de2es','es2de'];if(d.es.split(' ').length<=4&&d.t!=='f')types.push('type');if(d.t==='n'&&nounSplit(d.es).art)types.push('gender');if(d.t==='v')types.push('conj','conj','type');
 const ty=types[Math.random()*types.length|0];const q={k,ty};
 if(ty==='de2es'||ty==='es2de'){const pool=DICT_ORDER.filter(x=>x!==k&&DICT[x].t===d.t&&DICT[x].de!==d.de);const pref=shuffle(pool.filter(x=>S.w[x])).concat(shuffle(pool));const opts=[k];for(const x of pref){if(opts.length>=4)break;if(!opts.includes(x))opts.push(x)}q.opts=shuffle(opts)}
 if(ty==='conj'){const T=['Presente','Presente','Indefinido','Indefinido','Imperfecto','Futuro','Subjuntivo','Perfecto','Condicional'];q.tense=T[Math.random()*T.length|0];q.p=Math.random()*6|0;q.ans=conj(d.es).T[q.tense][q.p]}
 return q}
function renderQ(){const Q=quiz.qs[quiz.i],d=DICT[Q.k];const el=$('#qz');let h=`<div class="qh"><span>${esc(quiz.title)}</span><span>${quiz.i+1} / ${quiz.qs.length}</span></div><div class="qbar"><i style="width:${quiz.i/quiz.qs.length*100}%"></i></div>`;
 if(Q.ty==='de2es')h+=`<p class="qp">Wie heißt das auf Spanisch?</p><div class="qw">${esc(d.de)}</div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
 if(Q.ty==='es2de')h+=`<p class="qp">Was bedeutet …</p><div class="qw"><button class="say big" data-say="${esc(d.es)}">${SPK}<span>${esc(d.es)}</span></button></div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(DICT[x].de)}</button>`).join('')}</div>`;
 if(Q.ty==='type')h+=`<p class="qp">Schreib es auf Spanisch${d.t==='n'?' (mit Artikel)':''}:</p><div class="qw">${esc(d.de)}</div><form class="tin"><input id="qin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…"><button class="go">Prüfen</button></form><div class="acc">${['á','é','í','ó','ú','ñ','ü','¿','¡'].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
 if(Q.ty==='gender'){const {w}=nounSplit(d.es);h+=`<p class="qp">Welcher Artikel?</p><div class="qw">___ ${esc(w)} <small>(${esc(d.de)})</small></div><div class="opts two"><button class="opt" data-a="el">el</button><button class="opt" data-a="la">la</button></div>`}
 if(Q.ty==='conj')h+=`<p class="qp">Konjugiere: <b>${esc(d.es)}</b> <small>(${esc(d.de)})</small></p><div class="qw">${PERS[Q.p]} · <span class="tns">${Q.tense}</span></div><form class="tin"><input id="qin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${conj(d.es).refl?'z. B. me …':'…'}"><button class="go">Prüfen</button></form><div class="acc">${['á','é','í','ó','ú','ñ','ü'].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
 h+=`<div id="fb"></div>`;el.innerHTML=h;const inp=$('#qin');if(inp&&!isTouch)setTimeout(()=>inp.focus(),50);
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(b.dataset.a,b));const f=el.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();answer($('#qin').value)};
 el.querySelectorAll('.acc button').forEach(b=>b.onclick=()=>{const i=$('#qin');const p=i.selectionStart||i.value.length;i.value=i.value.slice(0,p)+b.dataset.c+i.value.slice(p);i.focus();i.setSelectionRange(p+1,p+1)});
 if(Q.ty==='es2de'&&S.sound)speak(d.es)}
function answer(a,btn){const Q=quiz.qs[quiz.i];if(Q.done)return;Q.done=true;const d=DICT[Q.k];let ok=false,note='',right='';
 if(Q.ty==='de2es'||Q.ty==='es2de'){ok=a===Q.k;right=Q.ty==='de2es'?d.es:d.de;$('#qz').querySelectorAll('.opt').forEach(b=>{if(b.dataset.a===Q.k)b.classList.add('good');else if(b===btn)b.classList.add('bad');b.disabled=true})}
 if(Q.ty==='gender'){const g=d.fem?'el':nounSplit(d.es).art;ok=a===g;right=d.es;if(d.fem)note='Feminin, aber „el" vor betontem a-.';$('#qz').querySelectorAll('.opt').forEach(b=>{if(b.dataset.a===g)b.classList.add('good');else if(b===btn)b.classList.add('bad');b.disabled=true})}
 if(Q.ty==='type'||Q.ty==='conj'){const target=Q.ty==='conj'?Q.ans:d.es;const A=norm(a),T=norm(target);right=target;
  if(A===T)ok=true;else if(deAcc(A)===deAcc(T)){ok=true;note='Fast perfekt – achte auf die Akzente: '+target}
  else if(Q.ty==='type'&&d.t==='n'&&A===norm(nounSplit(d.es).w)){ok=true;note='Richtig! Lern den Artikel mit: '+target}
  else if(Q.ty==='type'&&deAcc(A)===deAcc(norm(nounSplit(d.es).w))){ok=true;note='Richtig, mit Artikel und Akzent: '+target}
  const i=$('#qin');if(i){i.disabled=true;i.classList.add(ok?'good':'bad')}}
 grade(Q.k,ok);if(ok)quiz.ok++;else quiz.wrong.push(Q.k);blip(ok);if(S.sound)speak(Q.ty==='conj'?Q.ans:d.es);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'¡Muy bien!':'Casi…'}</b> ${!ok||note?esc(note||('Richtig: '+right)):''}${d.ex?`<div class="fbx">${esc(d.ex)}<small>${esc(d.exde)}</small></div>`:''}<button class="next">${quiz.i<quiz.qs.length-1?'Weiter':'Ergebnis'}</button></div>`;
 $('#fb .next').onclick=nextQ;setTimeout(()=>{const n=$('#fb .next');if(n)n.focus()},30)}
function nextQ(){if(!quiz)return;quiz.i++;if(quiz.i<quiz.qs.length){renderQ();return}const pct=Math.round(quiz.ok/quiz.qs.length*100);const zo=quiz.opt.zone;
 if(zo&&pct>=80&&!S.stamps[zo]){S.stamps[zo]=1;save();toast('Stempel erhalten: '+esc(ZONES[zo].es))}
 $('#qz').innerHTML=`<div class="res"><div class="big">${pct}%</div><p>${quiz.ok} von ${quiz.qs.length} richtig${zo?(pct>=80?' · Stempel für <b>'+esc(ZONES[zo].es)+'</b>!':' · Ab 80 % gibt es den Stempel.'):''}</p>${quiz.wrong.length?`<p class="sub">Nochmal anschauen:</p><div class="chips">${quiz.wrong.map(k=>`<button class="chip s1" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div>`:''}<div class="row"><button class="go" id="qagain">Nochmal</button><button class="ghost" id="qclose">Schließen</button></div></div>`;
 const keysQ=quiz.qs.map(q=>q.k),title=quiz.title,opt=quiz.opt;$('#qagain').onclick=()=>startQuiz(keysQ,title,opt);$('#qclose').onclick=closeModal;updateStats()}
// ---------- Notizbuch ----------
let bookTab='orte',bookFilter='all',bookSearch='';
function openBook(tab){bookTab=tab||bookTab;closeCard();showModal('<div id="bk"></div>','book');renderBook()}
function renderBook(){const tabs=[['orte','Orte'],['pp','El principito'],['verb','Verben'],['all','Alle Wörter'],['help','Hilfe']];
 let h=`<h2>Mi cuaderno</h2><div class="btabs">${tabs.map(([k,l])=>`<button class="${k===bookTab?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="bbody">`;
 if(bookTab==='orte'){const regs={};for(const id in ZONES){const z=ZONES[id];(regs[z.region]=regs[z.region]||[]).push(z)}
  const RN={pueblo:'El pueblo',casa:'Innenräume',panaderia:'Innenräume',farmacia:'Innenräume',biblioteca:'Innenräume',bus:'Unterwegs',campo:'El campo',desierto:'El desierto',b612:'Die Planeten',rey:'Die Planeten',vanidoso:'Die Planeten',bebedor:'Die Planeten',negocios:'Die Planeten',farolero:'Die Planeten',geografo:'Die Planeten'};
  const groups={};for(const id in ZONES){const z=ZONES[id];const g=RN[z.region]||z.region;(groups[g]=groups[g]||[]).push(z)}
  for(const g in groups){h+=`<h3>${esc(g)}</h3><div class="zl">`;for(const z of groups[g]){const ws=[...z.words].filter(k=>DICT[k]);const sN=ws.filter(k=>S.w[k]).length,lN=ws.filter(learned).length;
   h+=`<div class="zc"><div class="zt"><b>${esc(z.es)}</b><span>${esc(z.de)}</span>${S.stamps[z.id]?'<em class="stamp">Sello</em>':''}</div><div class="bar"><i class="s1" style="width:${sN/ws.length*100}%"></i><i class="s2" style="width:${lN/ws.length*100}%"></i></div><div class="zn">${sN}/${ws.length} entdeckt · ${lN} gelernt</div><button class="mini" data-zq="${z.id}" ${sN<4?'disabled':''}>Prüfung</button></div>`}h+='</div>'}}
 if(bookTab==='pp'){const pS=PKEYS.filter(k=>S.w[k]).length,pL=PKEYS.filter(learned).length;
  h+=`<p class="sub">Dein Ziel: das Buch nochmal lesen und verstehen. Jedes Kapitel zeigt die Wörter, die dir beim Lesen begegnen. Grau = noch nicht gefunden, gelb = gesehen, grün = gelernt. „Üben" trainiert ein Kapitel direkt – auch Wörter, die du noch nicht gefunden hast.</p><div class="ppsum"><b>${pL}</b> von ${PKEYS.length} gelernt · ${pS} gesehen</div>`;
  CHAPTERS.forEach((c,i)=>{const ws=PKEYS.filter(k=>DICT[k].caps.includes(i+1));if(!ws.length)return;const lN=ws.filter(learned).length;const ready=lN/ws.length>=0.8;
   h+=`<details class="ch"><summary><span class="rn">${ROMAN[i]}</span><b>${esc(c)}</b><span class="cnt">${lN}/${ws.length}</span>${ready?'<em class="stamp">lesebereit</em>':''}<span class="bar sm"><i class="s2" style="width:${lN/ws.length*100}%"></i></span></summary><div class="chips">${ws.map(k=>`<button class="chip ${stCls(k)}" data-k="${esc(k)}" title="${esc(DICT[k].de)}">${esc(k)}</button>`).join('')}</div><button class="mini" data-cq="${i+1}">Kapitel ${ROMAN[i]} üben</button></details>`})}
 if(bookTab==='verb'){const vs=DICT_ORDER.filter(k=>DICT[k].t==='v');const sv=vs.filter(k=>S.w[k]);h+=`<p class="sub">${sv.length} von ${vs.length} Verben entdeckt. Tippe ein Verb für alle Zeiten – vom Presente bis zum Subjuntivo.</p><div class="chips">${vs.sort((a,b)=>(S.w[b]?1:0)-(S.w[a]?1:0)).map(k=>`<button class="chip ${stCls(k)}" data-k="${esc(k)}" title="${esc(DICT[k].de)}">${esc(k)}</button>`).join('')}</div><button class="mini" data-vq="1" ${sv.length<3?'disabled':''}>Konjugation üben</button>`}
 if(bookTab==='all'){const F=[['all','Alle'],['n','Nomen'],['v','Verben'],['a','Adjektive'],['d','Präp./Adverb'],['f','Ausdrücke']];
  h+=`<div class="frow"><input id="bsearch" placeholder="Suchen (Spanisch oder Deutsch)…" value="${esc(bookSearch)}"><div class="fchips">${F.map(([k,l])=>`<button class="${k===bookFilter?'on':''}" data-f="${k}">${l}</button>`).join('')}</div></div><div class="wl">`;
  const q=norm(bookSearch);const ks=DICT_ORDER.filter(k=>(bookFilter==='all'||DICT[k].t===bookFilter)&&(!q||deAcc(norm(k)).includes(deAcc(q))||norm(DICT[k].de).includes(q)));
  h+=ks.slice(0,400).map(k=>`<button class="wr" data-k="${esc(k)}"><span class="dot ${stCls(k)}"></span><span class="es">${artHTML(k)}</span><span class="de">${esc(DICT[k].de)}</span>${DICT[k].caps.length?'<em>P</em>':''}</button>`).join('')+`</div>`}
 if(bookTab==='help'){h+=`<div class="help"><h3>Steuerung</h3><p><b>WASD / Pfeiltasten</b> laufen · <b>Shift</b> rennen · <b>Leertaste</b> springen · <b>E / Enter</b> ansehen, handeln, sprechen · <b>Z / X</b> Kamera drehen (oder mit der Maus ziehen) · <b>Mausrad</b> zoomen · <b>B</b> Cuaderno · <b>R</b> Wiederholen · <b>M</b> Ton an/aus. Auf dem Handy: linker Joystick, rechts die Knöpfe; zum Drehen über den Bildschirm wischen.</p>
  <h3>So lernst du</h3><p><b>Entdecken:</b> Geh nah an Dinge heran – sie leuchten und zeigen das Wort. Mit E öffnest du die Karte; hat das Ding ein Verb, macht deine Figur die Handlung und sagt einen Satz dazu. <b>Reden:</b> Jede Figur benutzt Wörter im Zusammenhang – farbige Wörter sind antippbar, „DE" zeigt die Übersetzung. <b>Verben:</b> Jede Verbkarte hat alle wichtigen Zeiten bis zum Subjuntivo. <b>Grammatik nebenbei:</b> Oben links steht immer, wo du bist („Estoy delante de la panadería"), was du tust („Estoy corriendo") und wie spät es ist – auf Spanisch.</p>
  <h3>Wiederholen</h3><p>Jedes Wort läuft durch 5 Stufen (10 Min, 1, 3, 7, 16 Tage). „Gelernt" heißt: ab Stufe 2. Der rote Zähler zeigt fällige Wörter. Prüfungen pro Ort geben ab 80 % einen Stempel.</p>
  <h3>A2 → B2 und El principito</h3><p>Die Orte decken die Alltagsthemen ab, die auf B1/B2 vorausgesetzt werden (Wohnen, Einkaufen, Café, Verkehr, Gesundheit, Natur, Reisen). Die Wüste, das Land und die Planeten bringen den Wortschatz des Buchs, Kapitel für Kapitel. Wenn ein Kapitel „lesebereit" ist, lies es im Buch – du wirst die Wörter wiedererkennen.</p>
  <h3>Spielstand</h3><p>Dein Fortschritt wird in diesem Browser gespeichert.</p><button class="mini danger" id="reset">Spielstand löschen</button></div>`}
 h+='</div>';$('#bk').innerHTML=h;
 $('#bk').querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{bookTab=b.dataset.tab;renderBook()});$('#bk').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{bookFilter=b.dataset.f;renderBook()});
 const si=$('#bsearch');if(si){si.oninput=()=>{bookSearch=si.value;const p=si.selectionStart;renderBook();const n=$('#bsearch');n.focus();n.setSelectionRange(p,p)}}
 $('#bk').querySelectorAll('[data-zq]').forEach(b=>b.onclick=()=>{const z=ZONES[b.dataset.zq];startQuiz([...z.words].filter(k=>S.w[k]),'Prüfung · '+z.es,{zone:z.id,n:10})});
 $('#bk').querySelectorAll('[data-cq]').forEach(b=>b.onclick=()=>{const c=+b.dataset.cq;const ws=PKEYS.filter(k=>DICT[k].caps.includes(c));ws.forEach(k=>seen(k,true));const pri=ws.filter(k=>!learned(k));startQuiz(pri.length>=4?pri:ws,'Kapitel '+ROMAN[c-1]+' · '+CHAPTERS[c-1],{n:10})});
 $('#bk').querySelectorAll('[data-vq]').forEach(b=>b.onclick=()=>{const vs=DICT_ORDER.filter(k=>DICT[k].t==='v'&&S.w[k]);quiz=null;const qs=shuffle(vs).slice(0,10).map(k=>{const q=makeQ(k);if(q.ty!=='conj'){const T=['Presente','Indefinido','Imperfecto','Futuro','Subjuntivo','Perfecto','Condicional'];q.ty='conj';q.tense=T[Math.random()*T.length|0];q.p=Math.random()*6|0;q.ans=conj(k).T[q.tense][q.p]}return q});quiz={qs,i:0,ok:0,title:'Konjugation',opt:{},wrong:[]};showModal('<div id="qz"></div>','quiz');renderQ()});
 const rs=$('#reset');if(rs)rs.onclick=()=>{if(rs.dataset.sure){try{localStorage.removeItem(SKEY)}catch(e){}S.w={};S.stamps={};S.talked={};updateStats();renderBook();toast('Spielstand gelöscht.')}else{rs.dataset.sure=1;rs.textContent='Wirklich löschen? Nochmal tippen.'}}}
function startReview(){const due=dueList();if(!due.length){const all=Object.keys(S.w).filter(k=>DICT[k]);if(!all.length){toast('Entdecke zuerst ein paar Wörter – geh nah an die Dinge heran.');return}
  showModal(`<h2>Alles wiederholt</h2><p class="sub">Gerade ist nichts fällig. Du kannst trotzdem üben.</p><div class="row"><button class="go" id="anyq">10 zufällige Wörter</button></div>`,'info');$('#anyq').onclick=()=>startQuiz(shuffle(all),'Freies Üben',{n:10});return}
 startQuiz(due.slice(0,12),'Wiederholung',{n:12})}
// ---------- Start / Figur ----------
const SW={skin:[0xffe0c8,0xffd9b8,0xe8b88f,0xc48a5a,0x8d5a3b,0xf6f0ea,0xf08a3a,0xb8bcc6],hair:[0x2a2230,0x6b4a32,0xc8803a,0xf0c75a,0xe8584a,0x8a5ad6,0xffffff,0x5ab0ea],shirt:[0x7cc6f0,0xff9fc9,0x8fd36a,0xffd54f,0xffffff,0xa97fdb,0xec5b5b,0x3d3d4c],pants:[0x4f6fa8,0x3d3d4c,0x8a6a44,0x5fb062,0xff9fc9,0xffffff]};
const EARS=[['none','Mensch'],['cat','Katze'],['rabbit','Hase'],['bear','Bär'],['dog','Hund'],['mouse','Maus'],['fox','Fuchs']];
function renderStart(){const L=lookOf();const sw=(k,lab)=>`<div class="sw"><span>${lab}</span><div>${SW[k].map(c=>`<button class="c ${L[k]===c?'on':''}" data-sw="${k}" data-c="${c}" style="background:#${c.toString(16).padStart(6,'0')}" aria-label="${lab}"></button>`).join('')}</div></div>`;
 const has=Object.keys(S.w).length>0;
 $('#start .cr').innerHTML=`${sw('skin','Haut / Fell')}${sw('hair','Haare')}${sw('shirt','Oberteil')}${sw('pants','Hose')}<div class="sw"><span>Ohren</span><div class="ears">${EARS.map(([k,l])=>`<button class="e ${L.ears===k?'on':''}" data-ear="${k}">${l}</button>`).join('')}</div></div><label class="tg"><input type="checkbox" id="scarf" ${L.scarf?'checked':''}> Gelber Schal, wie der kleine Prinz</label>`;
 $('#go').textContent=has?'Weiterspielen':'¡Vamos!';
 $('#start').querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const L=lookOf();L[b.dataset.sw]=+b.dataset.c;S.look=L;rebuildPlayer();renderStart();save()});
 $('#start').querySelectorAll('[data-ear]').forEach(b=>b.onclick=()=>{const L=lookOf();L.ears=b.dataset.ear;L.tail=b.dataset.ear==='fox'?'fox':b.dataset.ear==='cat'?'cat':null;S.look=L;rebuildPlayer();renderStart();save()});
 $('#scarf').onchange=e=>{const L=lookOf();L.scarf=e.target.checked?0xffd23f:null;S.look=L;rebuildPlayer();save()}}
const isTouch=matchMedia('(pointer: coarse)').matches;
function bindUI(){renderStart();updateStats();$('#pts').innerHTML=`<li>${Object.keys(ZONES).length} Orte</li><li>${NPCS.length} Figuren</li><li>${DICT_ORDER.length} Wörter</li><li>${PKEYS.length} aus El principito</li><li>alle Zeiten bis Subjuntivo</li>`;
 $('#go').onclick=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice();const first=!Object.keys(S.w).length;S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');camSnap=true;save();
  if(first){setTimeout(()=>toast('Geh nah an Dinge heran: Sie leuchten und zeigen ihr spanisches Wort.','Mit E (oder Tippen auf das Schild) siehst du mehr.'),600);setTimeout(()=>toast('Tipp: Sprich mit dem Nachbarn, Señor Gómez, gleich neben dem Brunnen.'),5200)}};
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=true;if(!S.started)return;
  if(e.code==='Escape'){if(modalOpen)closeModal();else if(dlg)endDialog();else closeCard();return}
  if(modalOpen){if(e.code==='Enter'){const n=$('#fb .next');if(n){n.click();e.preventDefault()}}return}
  if(e.code==='KeyE'||e.code==='Enter'){e.preventDefault();if(dlg)nextLine();else if(cardOb&&cardOb===focus&&$('#card').classList.contains('show'))closeCard();else if(focus)interact(focus);else if(curReg.id==='bus'&&busPending)openBusMenu();return}
  if(e.code==='Space'){e.preventDefault();if(dlg){nextLine();return}if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}}
  if(e.code==='KeyB')openBook();if(e.code==='KeyR')startReview();if(e.code==='KeyM')toggleSound()});
 addEventListener('keyup',e=>{keys[e.code]=false});
 addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
 setInterval(()=>{if(!S.started||uiBlock())return;if(keys.KeyZ)S.yaw+=0.05;if(keys.KeyX)S.yaw-=0.05},16);
 const cv=renderer.domElement;let drag=null;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y0:S.yaw,id:e.pointerId};});addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId){S.yaw=drag.y0-(e.clientX-drag.x)*0.006}});addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId)drag=null});
 cv.addEventListener('wheel',e=>{camDist=Math.max(5,Math.min(20,(camDist||12)+e.deltaY*0.01));e.preventDefault()},{passive:false});
 // Joystick
 const jb=$('#joy'),jk=$('#joy i');let jid=null,jc=null;
 jb.addEventListener('pointerdown',e=>{jid=e.pointerId;const r=jb.getBoundingClientRect();jc={x:r.left+r.width/2,y:r.top+r.height/2,R:r.width/2};jb.setPointerCapture(e.pointerId);mv(e)});
 const mv=e=>{if(e.pointerId!==jid)return;let dx=(e.clientX-jc.x)/jc.R,dy=(e.clientY-jc.y)/jc.R;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy={x:dx,y:dy,on:true};jk.style.transform=`translate(${dx*36}px,${dy*36}px)`};
 jb.addEventListener('pointermove',mv);const ju=e=>{if(e.pointerId!==jid)return;jid=null;joy={x:0,y:0,on:false};jk.style.transform=''};jb.addEventListener('pointerup',ju);jb.addEventListener('pointercancel',ju);
 $('#btnA').onclick=()=>{if(dlg)nextLine();else if(focus)interact(focus);else if(curReg.id==='bus'&&busPending)openBusMenu()};$('#btnJ').onclick=()=>{if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}};
 $('#b-book').onclick=()=>openBook();$('#b-rev').onclick=startReview;$('#b-snd').onclick=toggleSound;$('#b-help').onclick=()=>openBook('help');
 $('#dlg-next').onclick=nextLine;$('#dlg-detog').onclick=()=>{dlg.de=!dlg.de;$('#dlg-de').style.display=dlg.de?'block':'none'};$('#dlg-say').onclick=()=>{const l=dlg.npc.lines[dlg.i];speak(l.p.map(s=>s.t).join(''))};
 $('#dlg-quiz').onclick=()=>{const n=dlg.npc;const ks=n.words.filter(k=>DICT[k]);endDialog();startQuiz(ks,'Mini-Quiz · '+n.name,{n:5})};
 document.body.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t&&!t.closest('.dest')){if(t.classList.contains('chip')&&t.closest('#card')){cardKey=t.dataset.k;seen(cardKey);renderCard();if(S.sound)speak(DICT[cardKey].es);return}
   if(DICT[t.dataset.k]){if(modalOpen==='book'||modalOpen==='quiz'){openCard(null,t.dataset.k);return}openCard(null,t.dataset.k)}return}
  const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}
  const tb=e.target.closest('.tab');if(tb&&tb.closest('#card')){cardTense=tb.dataset.t;renderCard();return}
  if(e.target.closest('[data-know]')){const k=cardKey;const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});w.b=Math.max(w.b,3);w.d=now()+INT[3];save();updateStats();renderCard();return}
  if(e.target.closest('[data-q1]')){startQuiz([cardKey],'Kurz üben',{n:1});return}});
 $('#card .x').onclick=closeCard;
 setInterval(posBubble,16);
 if(isTouch)document.body.classList.add('touch');
 renderSoundBtn()}
function toggleSound(){S.sound=!S.sound;save();renderSoundBtn();if(!S.sound)try{speechSynthesis.cancel()}catch(e){}}
function renderSoundBtn(){$('#b-snd').classList.toggle('off',!S.sound);$('#b-snd').setAttribute('aria-label',S.sound?'Ton aus':'Ton an')}
// ---------- Prüfung der Daten ----------
function validate(){const miss=new Set();for(const ob of OBJS)ob.words.forEach(k=>{if(!DICT[k])miss.add(k)});for(const n of NPCS)n.lines.forEach(l=>l.p.forEach(s=>{if(s.k&&!DICT[s.k])miss.add(s.k)}));
 const HUDK=['cerca de','al lado de','delante de','detrás de','debajo de','dentro de','lejos de','en punto','y cuarto','y media','menos cuarto','la mañana','la tarde','la noche','la madrugada','caminar','correr','saltar','esperar','la puesta de sol','el amanecer','la estrella','subir','bajar','llegar','la próxima parada','viajar'];
 const used=new Set(HUDK);for(const ob of OBJS)ob.words.forEach(k=>used.add(k));const unused=DICT_ORDER.filter(k=>!used.has(k));return {missing:[...miss],unused,objs:OBJS.length,npcs:NPCS.length,words:DICT_ORDER.length,pkeys:PKEYS.length}}
window.addEventListener('load',()=>{try{init();window.__ok=validate();$('#loading').remove()}catch(e){console.error(e);$('#loading').textContent='Fehler beim Laden: '+e.message}});
