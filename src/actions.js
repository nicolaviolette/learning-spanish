// ===== Aktionen: passende Bewegung, Gegenstand in der Hand, kleine Effekte =====
// Jede Aufgabe („Gieß die Blumen“, „Trink …“, „Hämmere …“) bekommt eine eigene Pose.
// Eintrag: [Pose, Requisit, Effekt, Reaktion des Objekts]
const KEYPOSE={
 'el despertador':['press',0,'sparkle','shake'],'el armario':['open',0,0,'shake'],'la carta':['read','paper'],'el cuadro':['look'],'la llave':['take','obj','sparkle','hide'],
 'la fuente':['drinkbow',0,'drops'],'el naranjo':['lookup',0,'sparkle'],'el banco':['sit'],'la paloma':['wave'],'el buzón':['take','paper',0,'shake'],
 'el puesto':['look'],'la naranja':['take','obj','sparkle','hide'],'la fresa':['take','obj','sparkle','hide'],'la sandía':['lift','obj','sparkle','hide'],
 'la mesa':['point'],'la silla':['sit'],'la taza':['drink','cup'],
 'la barra de pan':['take','obj','sparkle','hide'],'el cruasán':['eat','obj',0,'hide'],'pagar':['pay','coin','sparkle'],
 'el parque':['cheer',0,'sparkle'],'la regadera':['water','can','drops'],'el rosal':['smell',0,'hearts'],'la oruga':['crouch'],'la mariposa':['reach',0,'sparkle'],'la rosa':['crouch',0,'hearts'],
 'la estantería':['reach'],'leer':['read','book'],'el planeta':['look'],'el telescopio':['scope',0,'sparkle'],
 'la pizarra':['look'],'la tiza':['write','chalk'],'el pupitre':['touch'],'el dibujo':['look'],'el recreo':['ring','bell','notes','shake'],
 'la tortilla':['eat','fork'],'el gazpacho':['drink','bowl'],'el jamón':['look'],'compartir':['offer'],'la servilleta':['take','obj',0,'hide'],
 'la portada':['cheer',0,'sparkle'],'el farolillo':['lookup'],'la caseta':['look'],'bailar':['dance',0,'notes'],'el churro':['eat','churro'],'la noria':['cheer',0,'sparkle'],
 'la parada de autobús':['wait'],'el asiento':['sit'],'la ventanilla':['look'],'el timbre':['press',0,0,'shake'],
 'la playa':['cheer',0,'sparkle'],'la bandera':['lookup'],'nadar':['swim',0,'splash'],'la concha':['listen','obj',0,'hide'],'el castillo de arena':['crouch'],'la gaviota':['lookup'],
 'el puerto':['look'],'la red':['pull',0,0,'shake'],'el ancla':['look'],'la balsa':['point'],'pescar':['fish','rod','splash'],'la isla':['scope','spyglass'],
 'el faro':['lookup'],'la escalera':['climb'],'el horizonte':['look'],'la brújula':['hold','obj'],
 'el molino':['lookup'],'el campo de trigo':['cheer'],'el manzano':['lookup',0,'sparkle'],
 'la vaca':['pet',0,'hearts'],'el cordero':['pet',0,'hearts'],'la gallina':['crouch'],'atar':['tie',0,0,'shake'],'la hierba':['sitground'],
 'la estación':['look'],'el andén':['wait'],'la maleta':['crouch'],'la taquilla':['pay','coin'],
 'el equipaje':['liftup','box'],'el paisaje':['look'],'el túnel':['surprised'],'el vagón':['point'],
 'el sendero':['cheer'],'la cascada':['look'],'la cabra':['point'],'escalar':['climb'],'el mirador':['sitground'],'la nieve':['crouch',0,'snow'],
 'el pico':['look'],'el águila':['lookup'],'gritar':['shout'],'el eco':['listen'],
 'la duna':['climb'],'el avión':['look'],'el martillo':['pickup','hammer',0,'hide'],'el motor':['hammer','hammer','sparks','shake'],
 'el pozo':['pull','bucket','drops'],'el muro':['look'],'el observatorio':['lookup'],
 'el asteroide':['look'],'el volcán':['sweep','broom','dust'],'apagado':['look'],'el brote':['pull',0,'dust'],'el baobab':['lookup'],'la puesta de sol':['sit'],
 'la campana de cristal':['pickup','obj',0,'hide'],'el biombo':['push',0,0,'shake'],
 'el manto':['look'],'el trono':['bow'],'la corona':['point'],'saludar':['tiphat'],'la botella':['look'],'vacío':['look'],
 'el papel':['read','paper'],'el cajón':['open',0,0,'shake'],'la estrella':['reach',0,'sparkle'],'el farol':['light',0,'sparkle'],'el minuto':['look'],
 'el mapa':['look'],'apuntar':['write','pen'],
 'el plano':['look'],'el atasco':['look'],'el cruce':['wait'],'el peatón':['cross'],'la acera':['stroll'],'el edificio':['lookup'],
 'el ascensor':['press'],'la calefacción':['warm'],'el compañero de piso':['knock',0,0,'shake'],'el contrato':['read','paper'],'firmar':['write','pen'],
 'pesado':['open',0,0,'shake'],'el destornillador':['pickup','screwdriver',0,'hide'],'las instrucciones':['read','paper'],'montar':['screw','screwdriver','sparkle','shake'],
 'colgar':['liftup',0,0,'shake'],'la bombilla':['reach',0,'sparkle'],'el enchufe':['crouch',0,'sparkle'],
 'el carro':['push'],'la sección':['look'],'la oferta':['look'],'la marca':['hold','box'],'la fecha de caducidad':['hold','obj'],'congelado':['take','obj',0,'hide'],'la cola':['wait'],
 'la cita previa':['take','paper'],'el trámite':['look'],'el formulario':['take','paper'],'rellenar':['write','pen'],'el pasaporte':['show','card'],'la firma':['write','pen'],'el certificado':['take','paper','sparkle'],
 'la contraseña':['type'],'la tarjeta':['take','card'],'el cajero automático':['type',0,'sparkle'],'ahorrar':['look'],'gastar':['read','paper'],
 'el escaparate':['look'],'el puesto de trabajo':['read'],'el currículum':['place','paper'],
 'el pedido':['open',0,0,'shake'],'la novedad':['place','book'],'equivocarse':['think'],'el descanso':['drink','cup'],
 'la máquina':['type'],'el abono':['pay','card'],'el torno':['show','card','sparkle'],'la línea':['look'],'la hora punta':['wait'],'empujar':['stroll'],
 'la tarjeta sanitaria':['show','card'],'la cita':['look'],'la sala de espera':['sit'],'la fiebre':['thermo','thermo'],
 'las rebajas':['look'],'el abrigo':['take'],'el jersey':['look'],'probarse':['dress'],'quedar bien':['pose',0,'sparkle'],
 'el hombro':['touch'],'la rodilla':['crouch'],'estirar':['stretch'],'entrenar':['run'],'sudar':['drink','bottle'],'el esfuerzo':['weights','dumbbell'],
 'invitar':['read','paper'],'la cena':['place','plate'],'el invitado':['wave'],'el recuerdo':['look'],'el brindis':['toast','glass','sparkle'],
 'el aumento':['read','paper'],'los gastos':['read','book'],'el presupuesto':['type'],'la crisis':['read','paper'],'el cierre':['take','paper',0,'shake'],
 'la emisora':['look'],'el micrófono':['speak','mic'],'el oyente':['phone','phone'],'la campaña':['look'],'las redes sociales':['phonetype','phone','hearts'],
 'el medio ambiente':['cheer'],'la contaminación':['pickup','bottle','drops'],'el plástico':['throw','bottle',0,'shake'],'el vidrio':['throw','bottle',0,'shake'],'reciclar':['throw','paper',0,'shake'],
 'la energía':['lookup'],'el carril bici':['stroll'],
 'la denuncia':['write','pen'],'describir':['describe'],'la pista':['look'],
 'discutir':['listen'],'la ventaja':['look'],'el inconveniente':['look'],'votar':['place','paper',0,'shake'],'la mayoría':['cheer',0,'sparkle'],
 'organizar':['look'],'la entrada':['stroll'],'el evento':['look'],'el escenario':['wave',0,'sparkle'],'el público':['wave'],'el hogar':['lean']};
// Tätigkeitswörter an Gegenständen (auch außerhalb der Aufgaben)
const ACTPOSE={sentarse:['sit'],descansar:['sit'],esperar:['wait'],leer:['read','book'],encender:['light',0,'sparkle'],regar:['water','can','drops'],dibujar:['write','chalk'],
 volar:['wave'],vestirse:['dress'],ver:['look'],tumbarse:['lie'],dormir:['lie'],tirar:['throw','paper',0,'shake'],subir:['climb'],saludar:['wave'],sacar:['pull','bucket','drops'],
 repetir:['listen'],reparar:['hammer','hammer','sparks','shake'],plantar:['crouch',0,'dust'],pescar:['fish','rod','splash'],pasear:['stroll'],parar:['press',0,0,'shake'],
 pagar:['pay','coin','sparkle'],oler:['smell',0,'hearts'],mover:['push'],mandar:['take','paper',0,'shake'],lavarse:['wash',0,'drops'],lavar:['wash',0,'drops'],ducharse:['wash',0,'drops'],
 jugar:['cheer'],hornear:['open',0,0,'shake'],gritar:['shout'],escribir:['write','pen'],escalar:['climb'],despertarse:['press',0,0,'shake'],deshollinar:['sweep','broom','dust'],
 desayunar:['eat','cup'],cruzar:['cross'],cortar:['cut','knife'],contar:['count'],cocinar:['stir','spoon'],beber:['drink','cup'],bailar:['dance',0,'notes'],atar:['tie'],
 arrancar:['pull',0,'dust'],apuntar:['write','pen']};
const POSE_T={sit:0,sitground:0,lie:0,dance:2.6,swim:2.6,climb:2.2,hammer:2.4,sweep:2.4,water:2.4,run:2.4,weights:2.4,stretch:2.2,write:2.2,read:2.2,type:2,fish:2.6,pull:2.2,
 wait:2.2,cross:2,stroll:1.8,shout:1.8,eat:2,drink:1.9,drinkbow:1.9,dress:2.2,pose:2.2,describe:2,speak:2.2,phone:2.2,phonetype:2.2,wash:2,stir:2,cut:2,tie:2,pet:2,screw:2.2,warm:2};
let actT0=0,actPose='',actProp=null,actSpec=null,actHit=0;const FXL=[],OFX=[];
// ---------- Requisiten ----------
function propMesh(kind,ob){const g=grp();
 switch(kind){
  case'can':part(g,'c',[0.07,0.08,0.13,12],0x4fae5b,[0,0,0.05]);part(g,'c',[0.012,0.018,0.16,6],0x4fae5b,[0,0.05,0.16],[1.0,0,0]);part(g,'t',[0.04,0.01,6,12,PI],0x3d8a49,[0,0.06,-0.02],[0,PI/2,0]);break;
  case'cup':part(g,'c',[0.05,0.04,0.07,12],0xffffff,[0,0,0.05]);part(g,'t',[0.025,0.008,6,10],0xffffff,[0.05,0,0.05],[0,0,0]);break;
  case'glass':part(g,'c',[0.035,0.02,0.08,10],0xd8f0ff,[0,0.04,0.04]);part(g,'c',[0.01,0.01,0.06,6],0xd8f0ff,[0,-0.02,0.04]);part(g,'c',[0.03,0.03,0.01,10],0xd8f0ff,[0,-0.05,0.04]);break;
  case'bowl':part(g,'h',[0.07,PI/2],0xf3e1b5,[0,0,0.05],[PI,0,0]);part(g,'c',[0.06,0.06,0.01,12],0xd9534f,[0,0,0.05]);break;
  case'bottle':part(g,'c',[0.035,0.035,0.14,10],0x6fd0e8,[0,0.02,0.04]);part(g,'c',[0.015,0.02,0.04,8],0x6fd0e8,[0,0.11,0.04]);break;
  case'book':part(g,'b',[0.2,0.02,0.15],0xc94f4f,[0,0,0.08]);part(g,'b',[0.18,0.022,0.13],0xfff6e0,[0,0.004,0.08]);break;
  case'paper':part(g,'b',[0.14,0.004,0.18],0xfff6e0,[0,0,0.08]);break;
  case'card':part(g,'b',[0.1,0.006,0.065],0x2f6fd6,[0,0,0.06]);break;
  case'coin':part(g,'c',[0.03,0.03,0.008,12],C.gold,[0,0,0.04],[PI/2,0,0]);break;
  case'pen':case'chalk':part(g,'c',[0.008,0.008,0.14,6],kind==='pen'?0x2f4fd6:0xffffff,[0,-0.03,0.04],[0.3,0,0]);break;
  case'hammer':part(g,'c',[0.012,0.012,0.22,6],C.woodD,[0,0,0.05],[PI/2,0,0]);part(g,'b',[0.1,0.045,0.045],C.metal,[0,0,0.16]);break;
  case'broom':part(g,'c',[0.012,0.012,0.6,6],C.wood,[0,-0.05,0.05]);part(g,'k',[0.08,0.16,8],0xe8c070,[0,-0.38,0.05]);break;
  case'rod':part(g,'c',[0.01,0.006,0.9,6],C.woodD,[0,0,0.45],[PI/2,0,0]);break;
  case'phone':part(g,'b',[0.06,0.11,0.012],0x26262e,[0,0,0.04]);part(g,'b',[0.05,0.09,0.002],0x5ab0ea,[0,0,0.047]);break;
  case'mic':part(g,'c',[0.012,0.012,0.12,6],0x26262e,[0,0,0.04]);part(g,'s',[0.03,10,8],0x888888,[0,0.08,0.04]);break;
  case'dumbbell':part(g,'c',[0.012,0.012,0.16,6],C.metal,[0,0,0.04],[0,0,PI/2]);part(g,'c',[0.04,0.04,0.04,10],0x26262e,[0.08,0,0.04],[0,0,PI/2]);part(g,'c',[0.04,0.04,0.04,10],0x26262e,[-0.08,0,0.04],[0,0,PI/2]);break;
  case'spyglass':part(g,'c',[0.025,0.035,0.22,10],C.gold,[0,0,0.1],[PI/2,0,0]);break;
  case'bucket':part(g,'c',[0.07,0.055,0.1,10],0x9a6a44,[0,-0.06,0.04]);break;
  case'screwdriver':part(g,'c',[0.018,0.018,0.07,8],0xd9534f,[0,0,0.04]);part(g,'c',[0.006,0.006,0.1,6],C.metal,[0,-0.08,0.04]);break;
  case'bell':part(g,'k',[0.06,0.08,10],C.gold,[0,-0.04,0.04],[PI,0,0]);part(g,'c',[0.01,0.01,0.06,6],C.woodD,[0,0.03,0.04]);break;
  case'thermo':part(g,'c',[0.008,0.008,0.12,6],0xffffff,[0,0,0.05],[PI/2,0,0]);part(g,'s',[0.012,6,6],0xd9534f,[0,0,0.11]);break;
  case'box':part(g,'b',[0.28,0.2,0.22],0xc9a46a,[0,0,0.12]);break;
  case'plate':part(g,'c',[0.12,0.1,0.02,16],0xffffff,[0,0,0.1]);part(g,'s',[0.06,8,6],0xf2c14e,[0,0.03,0.1],null,[1,0.4,1]);break;
  case'fork':part(g,'c',[0.006,0.006,0.13,6],C.metal,[0,0,0.05],[0.4,0,0]);break;
  case'knife':part(g,'b',[0.012,0.02,0.15],C.metal,[0,0,0.08]);break;
  case'spoon':part(g,'c',[0.006,0.006,0.15,6],C.metal,[0,-0.04,0.04]);break;
  case'churro':part(g,'c',[0.015,0.015,0.2,8],0xd9a35a,[0,0.02,0.06],[0.5,0,0]);break;
  case'obj':{if(!ob||!ob.g)return null;const box=new THREE.Box3().setFromObject(ob.g),sz=box.getSize(new THREE.Vector3());const m=Math.max(sz.x,sz.y,sz.z);if(!(m>0)||m>1.6)return null;
   const c=ob.g.clone(true);c.position.set(0,0,0);c.rotation.set(0,0,0);const k=0.34/m;c.scale.multiplyScalar(k);const ctr=box.getCenter(new THREE.Vector3()).sub(ob.g.position).multiplyScalar(k);c.position.set(-ctr.x,-ctr.y,0.06-ctr.z);c.userData={};g.add(c);break}
  default:return null}
 return g}
function setProp(kind,ob){if(actProp){actProp.parent&&actProp.parent.remove(actProp);actProp=null}if(!kind||!pRig)return;const p=propMesh(kind,ob);if(!p)return;p.position.set(0,-0.34,0.02);if(kind!=='obj'&&kind!=='broom'&&kind!=='rod')p.scale.setScalar(1.7);p.visible=false;pRig.armR.add(p);actProp=p}
// ---------- Effekte ----------
const FXC={sparkle:[0xffe066,0xfff3b0,0xffb3d9],drops:[0x6fc8f2,0x9fdcff],sparks:[0xffa040,0xffe066],dust:[0xd8c7a0,0xbfb59e],hearts:[0xff7aa8,0xff4f7f],notes:[0x7a6cf0,0x4fb0ff,0xff7aa8],splash:[0xbfeaff,0xffffff],snow:[0xffffff,0xe8f4ff]};
function fx(kind,pos,n){if(!kind||!scene)return;const cs=FXC[kind]||FXC.sparkle;n=n||({drops:10,sparks:12,dust:10,splash:14,snow:12}[kind]||9);
 for(let i=0;i<n;i++){const m=new THREE.Mesh(geo(kind==='sparkle'||kind==='sparks'?'o':'s',kind==='sparkle'||kind==='sparks'?[0.05]:[0.04,6,5]),M(cs[i%cs.length]));m.position.copy(pos);
  const a=Math.random()*PI*2,sp=0.6+Math.random()*1.2;let v;
  if(kind==='drops')v=new THREE.Vector3(Math.cos(a)*0.3,-0.4-Math.random(),Math.sin(a)*0.3);
  else if(kind==='sparks'||kind==='splash')v=new THREE.Vector3(Math.cos(a)*sp,1.5+Math.random()*1.5,Math.sin(a)*sp);
  else if(kind==='dust')v=new THREE.Vector3(Math.cos(a)*sp,0.3+Math.random()*0.5,Math.sin(a)*sp);
  else v=new THREE.Vector3(Math.cos(a)*0.4,0.8+Math.random()*0.9,Math.sin(a)*0.4);
  m.userData={v,life:0.9+Math.random()*0.5,age:0,g:(kind==='drops'||kind==='sparks'||kind==='splash')?6:(kind==='dust'?1:-0.2)};m.castShadow=false;scene.add(m);FXL.push(m)}}
function handPos(){const v=new THREE.Vector3(0,-0.36,0.06);if(pRig&&pRig.armR)pRig.armR.localToWorld(v);else v.copy(player.position);return v}
function objPos(ob){const v=new THREE.Vector3(ob.x,(ob.g?ob.g.position.y:0)+Math.min(ob.o.h||1.2,2)*0.7,ob.z);return v}
function actUpdate(t,dt){
 for(let i=FXL.length-1;i>=0;i--){const m=FXL[i],u=m.userData;u.age+=dt;u.v.y-=u.g*dt;m.position.addScaledVector(u.v,dt);m.rotation.y+=dt*4;const k=1-u.age/u.life;m.scale.setScalar(Math.max(0.01,k));if(u.age>=u.life){scene.remove(m);FXL.splice(i,1)}}
 for(let i=OFX.length-1;i>=0;i--){const f=OFX[i],g=f.g,e=t-f.t0;if(e<0)continue;
  if(f.kind==='shake'){const k=Math.max(0,1-e/0.9);g.rotation.z=f.rz+Math.sin(e*40)*0.06*k;g.rotation.x=f.rx+Math.cos(e*33)*0.03*k;if(e>0.9){g.rotation.z=f.rz;g.rotation.x=f.rx;OFX.splice(i,1)}}
  else if(f.kind==='hide'){let s=1;if(e>0.35&&e<0.6)s=1-(e-0.35)/0.25;else if(e>=0.6&&e<4.5)s=0;else if(e>=4.5)s=Math.min(1,(e-4.5)/0.5);g.scale.copy(f.s0).multiplyScalar(Math.max(0.001,s));if(e>5){g.scale.copy(f.s0);OFX.splice(i,1)}}}
 // Requisit zeigen, solange die Aktion läuft; Effekte im Takt der Bewegung
 if(actProp){const ph=t-actT0;actProp.visible=actT>t&&ph>(['take','pickup','lift','listen','hold','eat'].includes(actPose)?0.45:0.05);if(actT<=t){actProp.parent&&actProp.parent.remove(actProp);actProp=null}
  else if(actPose==='throw'&&ph>0.75)actProp.visible=false;
  else if(actPose==='water'&&actProp.visible){actProp.rotation.x=-0.5-Math.min(0.6,ph*0.8)}}
 if(actSpec&&actT>t){const ph=t-actT0,k=actSpec[2];
  if(k==='drops'&&(actPose==='water'||actPose==='wash'||actPose==='pull'||actPose==='pickup')&&ph>0.5&&Math.floor(ph*8)!==actHit){actHit=Math.floor(ph*8);fx('drops',handPos().add(new THREE.Vector3(0,-0.05,0)),2)}
  if(k==='sparks'&&actPose==='hammer'){const n=Math.floor(ph*11/(PI*2)+0.25);if(n!==actHit){actHit=n;fx('sparks',actSpec.at||handPos(),6);if(S.sound&&typeof tick==='function')tick()}}
  if(k==='dust'&&actPose==='sweep'&&Math.floor(ph*3)!==actHit){actHit=Math.floor(ph*3);fx('dust',actSpec.at||handPos(),6)}
  if(k==='notes'&&Math.floor(ph*2)!==actHit){actHit=Math.floor(ph*2);fx('notes',player.position.clone().add(new THREE.Vector3(0,1.6,0)),3)}
  if(k==='splash'&&Math.floor(ph*3)!==actHit){actHit=Math.floor(ph*3);fx('splash',actSpec.at||handPos(),5)}}}
// ---------- Posen ----------
function applyPose(R,pose,ph,t){if(!pose)return;const sn=Math.sin,ab=Math.abs,cl=x=>Math.max(0,Math.min(1,x)),io=cl(ph*4)*cl((actT-clock3.elapsedTime)*4+0.0001);
 const crouch=k=>{R.body.position.y-=0.16*k;R.legL.rotation.x=R.legR.rotation.x=-0.9*k;R.body.rotation.x+=0.15*k};
 const both=(x,z)=>{R.armR.rotation.x=R.armL.rotation.x=x;R.armR.rotation.z=z;R.armL.rotation.z=-z};
 const toMouth=()=>{R.armR.rotation.x=-1.85;R.armR.rotation.z=-0.22};
 switch(pose){
  case'look':R.head.rotation.x=0.05;R.armR.rotation.x=-1.45;R.armR.rotation.z=0.35;R.head.rotation.y=sn(ph*1.6)*0.2;R.body.rotation.x=0.06;break;
  case'lookup':R.head.rotation.x=-0.5;R.body.rotation.x=-0.1;R.armR.rotation.x=-2.4;R.armR.rotation.z=0.55;break;
  case'point':R.armR.rotation.x=-1.55;R.armR.rotation.z=0.05;R.head.rotation.x=0.05;break;
  case'take':{const r=cl(ph/0.45);R.body.rotation.x=0.3*(ph<0.6?r:cl(1-(ph-0.6)*3));R.armR.rotation.x=ph<0.6?-1.4*r:-1.1;R.armR.rotation.z=ph<0.6?0.1:-0.2;R.head.rotation.x=0.25;break}
  case'pickup':{const d=ph<0.7?cl(ph/0.35):cl(1-(ph-0.7)*2.5);crouch(d);R.body.rotation.x+=0.25*d;both(-0.9*d-(ph>0.7?1.0:0),0.05);break}
  case'lift':{const d=ph<0.7?cl(ph/0.35):cl(1-(ph-0.7)*2.5);crouch(d);both(-1.0-(ph>0.7?0.4:0),-0.15);R.body.position.y+=ph>0.7?sn(t*12)*0.01:0;break}
  case'liftup':{const u=cl((ph-0.2)*2);both(-1.2-1.0*u,0.25*u);R.head.rotation.x=-0.35*u;R.body.position.y+=0.04*u;break}
  case'hold':both(-1.0,-0.2);R.head.rotation.x=0.4;break;
  case'drink':toMouth();R.head.rotation.x=-0.3*cl(ph*2);break;
  case'drinkbow':crouch(0.6);R.body.rotation.x+=0.35;both(-1.6,-0.35);R.head.rotation.x=0.2;break;
  case'eat':toMouth();R.armR.rotation.x+=sn(ph*9)*0.25;R.head.rotation.x=sn(ph*9)*0.08;break;
  case'read':both(-1.6,-0.15);R.head.rotation.x=0.12;R.head.rotation.y=sn(ph*1.3)*0.15;break;
  case'write':R.armL.rotation.x=-1.0;R.armL.rotation.z=0.2;R.armR.rotation.x=-1.15+sn(ph*16)*0.1;R.armR.rotation.y=sn(ph*9)*0.25;R.armR.rotation.z=-0.15;R.body.rotation.x=0.18;R.head.rotation.x=0.4;break;
  case'water':R.armR.rotation.x=-1.35+sn(ph*2.5)*0.08;R.body.rotation.x=0.12;R.head.rotation.x=0.3;R.armL.rotation.z=-0.5;break;
  case'hammer':crouch(0.4);R.armR.rotation.x=-1.7+sn(ph*11)*0.85;R.armL.rotation.x=-0.9;R.head.rotation.x=0.35;break;
  case'sweep':both(-0.9,-0.15);R.body.rotation.y=sn(ph*6)*0.45;R.body.rotation.x=0.15;R.head.rotation.x=0.3;break;
  case'pull':crouch(0.35);both(-1.45,-0.1);R.body.rotation.x=-0.25+sn(ph*5)*0.12;R.armR.rotation.x+=sn(ph*5)*0.25;R.armL.rotation.x+=sn(ph*5)*0.25;break;
  case'push':both(-1.5,-0.05);R.body.rotation.x=0.28;{const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w}break;
  case'press':R.armR.rotation.x=-1.5-ab(sn(ph*7))*0.25;R.armR.rotation.z=-0.1;R.body.rotation.x=0.1*ab(sn(ph*7));break;
  case'type':both(-1.35,-0.2);R.armR.rotation.x+=sn(ph*22)*0.07;R.armL.rotation.x+=sn(ph*22+1.6)*0.07;R.head.rotation.x=0.25;break;
  case'ring':R.armR.rotation.x=-2.2;R.armR.rotation.z=0.9+sn(ph*24)*0.3;break;
  case'open':{const u=cl((ph-0.3)*2.5);both(-1.45+u*0.3,0.1+u*0.8);R.body.rotation.x=0.2-u*0.25;break}
  case'offer':{const u=cl((ph-0.2)*2);both(-1.4,0.05+u*0.7);break}
  case'dance':R.body.rotation.y=ph*4.5;R.body.position.y+=ab(sn(ph*9))*0.12;R.armR.rotation.z=2.2+sn(ph*9)*0.4;R.armL.rotation.z=-2.2+sn(ph*9)*0.4;R.legL.rotation.x=sn(ph*9)*0.5;R.legR.rotation.x=-sn(ph*9)*0.5;break;
  case'cheer':R.body.position.y+=ab(sn(ph*7))*0.18*cl(2-ph);R.armR.rotation.z=1.95+sn(ph*14)*0.2;R.armL.rotation.z=-1.95-sn(ph*14)*0.2;R.armR.rotation.x=R.armL.rotation.x=-0.35;R.head.rotation.x=-0.2;break;
  case'wave':R.armR.rotation.z=1.9+sn(ph*12)*0.35;R.armR.rotation.x=-0.3;break;
  case'shout':both(-1.85,-0.35);R.head.rotation.x=-0.35;R.body.rotation.x=-0.12;R.body.position.y+=ab(sn(ph*3))*0.03;break;
  case'listen':R.armR.rotation.x=-0.5;R.armR.rotation.z=2.2;R.head.rotation.z=0.25;R.head.rotation.x=sn(ph*2)*0.05;break;
  case'phone':R.armR.rotation.x=-0.5;R.armR.rotation.z=2.2;R.head.rotation.z=0.2;R.armL.rotation.z=-0.4+sn(ph*4)*0.2;break;
  case'phonetype':R.armR.rotation.x=-1.6;R.armR.rotation.z=-0.25;R.armL.rotation.x=-1.4+sn(ph*18)*0.06;R.armL.rotation.z=0.3;R.head.rotation.x=0.35;break;
  case'speak':R.armR.rotation.x=-1.8;R.armR.rotation.z=-0.25;R.head.rotation.x=sn(ph*8)*0.06;R.armL.rotation.z=-0.5+sn(ph*3)*0.3;break;
  case'describe':R.armR.rotation.x=-1.2+sn(ph*5)*0.3;R.armL.rotation.x=-1.0+sn(ph*4+1)*0.3;R.armR.rotation.z=0.4+sn(ph*3)*0.3;R.armL.rotation.z=-0.4-sn(ph*3)*0.3;R.head.rotation.x=sn(ph*8)*0.05;break;
  case'swim':R.body.rotation.x=1.1;R.body.position.y-=0.25;R.armR.rotation.x=-ph*7;R.armL.rotation.x=-ph*7+PI;R.legL.rotation.x=sn(ph*14)*0.4;R.legR.rotation.x=-sn(ph*14)*0.4;break;
  case'climb':R.armR.rotation.x=-2.5+sn(ph*6)*0.4;R.armL.rotation.x=-2.5-sn(ph*6)*0.4;R.armR.rotation.z=0.6;R.armL.rotation.z=-0.6;R.legL.rotation.x=-0.5+sn(ph*6)*0.5;R.legR.rotation.x=-0.5-sn(ph*6)*0.5;R.body.position.y+=0.05+ab(sn(ph*6))*0.06;R.head.rotation.x=-0.3;break;
  case'crouch':crouch(cl(ph*3));R.body.rotation.x+=0.2;R.armR.rotation.x=-0.8;R.head.rotation.x=0.45;break;
  case'touch':R.armR.rotation.x=-1.25;R.armR.rotation.z=-0.1;R.body.rotation.x=0.12;R.head.rotation.x=0.2;break;
  case'pet':crouch(0.5);R.armR.rotation.x=-1.15+sn(ph*7)*0.15;R.head.rotation.z=0.15;R.head.rotation.x=0.25;break;
  case'smell':R.body.rotation.x=0.4;crouch(0.3);R.head.rotation.x=0.15;R.armR.rotation.x=R.armL.rotation.x=0.25;R.body.position.y+=sn(ph*3)*0.01;break;
  case'scope':both(-1.9,-0.3);R.body.rotation.x=0.1;R.head.rotation.x=-0.05;break;
  case'fish':R.armR.rotation.x=-1.1+(ph>1.4?-ab(sn((ph-1.4)*6))*0.6:0);R.armL.rotation.x=-0.9;R.armL.rotation.z=0.2;R.body.rotation.x=0.05;break;
  case'tie':crouch(0.7);both(-0.95+sn(ph*8)*0.12,-0.2);R.armL.rotation.x+=sn(ph*8+PI)*0.12*2;R.head.rotation.x=0.4;break;
  case'wait':R.armL.rotation.x=-1.4;R.armL.rotation.z=0.25;R.head.rotation.x=0.3*(ph<1.1?1:0);R.legR.rotation.x=ab(sn(ph*8))*-0.15;R.head.rotation.y=ph>1.1?sn((ph-1.1)*3)*0.4:0;break;
  case'stroll':{const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w*0.8;R.armR.rotation.x=w*0.8;R.body.position.y+=ab(sn(ph*9))*0.05;break}
  case'run':{const w=sn(ph*15)*0.8;R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w;R.armR.rotation.x=w;R.body.position.y+=ab(sn(ph*15))*0.08;R.body.rotation.x=0.12;break}
  case'cross':R.head.rotation.y=ph<0.6?0.8:ph<1.2?-0.8:0;if(ph>1.2){const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w}break;
  case'bow':{const b=sn(cl(ph/1.4)*PI);R.body.rotation.x=0.5*b;R.armR.rotation.x=R.armL.rotation.x=0.1*b;break}
  case'tiphat':{const b=sn(cl(ph/1.6)*PI);R.body.rotation.x=0.4*b;R.armR.rotation.z=0.25+1.7*cl(ph*3)*(ph<1.0?1:cl(1.6-(ph-1.0)*2));R.armR.rotation.x=-0.6;R.armL.rotation.z=-0.25-0.9*b;break}
  case'stretch':both(-0.2,2.0);R.body.rotation.z=sn(ph*3)*0.3;R.body.position.y+=0.03;break;
  case'weights':{const c=ab(sn(ph*4));both(-0.3-c*2.0,-0.1);R.body.position.y-=0.02*c;break}
  case'toast':R.armR.rotation.x=-2.3;R.armR.rotation.z=0.6;R.head.rotation.x=-0.25;R.armL.rotation.z=-0.6;break;
  case'throw':{const w=ph<0.6?-2.8*cl(ph/0.4):-2.8+cl((ph-0.6)/0.15)*1.9;R.armR.rotation.x=w;R.body.rotation.x=ph<0.6?-0.15:0.2;break}
  case'place':{const d=cl((ph-0.2)*2);crouch(0.5*d);both(-1.3+0.4*d,-0.15);R.head.rotation.x=0.35;break}
  case'show':R.armR.rotation.x=-1.65;R.armR.rotation.z=0;R.body.rotation.x=0.08;break;
  case'think':R.armR.rotation.x=-1.85;R.armR.rotation.z=-0.2;R.head.rotation.z=0.18;R.head.rotation.x=-0.1;R.armL.rotation.x=-0.7;R.armL.rotation.z=0.5;break;
  case'knock':R.armR.rotation.x=-1.6+ab(sn(ph*12))*0.3;R.armR.rotation.z=0;R.body.rotation.x=0.08;break;
  case'warm':both(-1.3,-0.15+sn(ph*12)*0.12);R.body.position.y+=sn(ph*24)*0.006;break;
  case'screw':R.armR.rotation.x=-1.3;R.armR.rotation.y=sn(ph*10)*0.7;R.armL.rotation.x=-1.0;R.armL.rotation.z=0.2;R.body.rotation.x=0.15;R.head.rotation.x=0.3;break;
  case'dress':R.armR.rotation.z=0.25+(1+sn(ph*5))*0.9;R.armL.rotation.z=-0.25-(1+sn(ph*5+1.5))*0.9;R.body.rotation.y=sn(ph*2.5)*0.25;break;
  case'pose':R.body.rotation.y=sn(ph*2.8)*0.6;R.armR.rotation.z=1.1;R.armR.rotation.x=0.3;R.armL.rotation.z=-0.5;R.head.rotation.x=-0.1;break;
  case'thermo':toMouth();R.head.rotation.x=0.1;R.armL.rotation.x=-0.2;break;
  case'surprised':R.armR.rotation.z=1.5;R.armL.rotation.z=-1.5;R.armR.rotation.x=R.armL.rotation.x=-0.4;R.head.rotation.x=-0.2;R.body.position.y+=ph<0.4?sn(ph/0.4*PI)*0.15:0;break;
  case'lean':R.body.rotation.x=0.28;both(-1.35,-0.15);R.head.rotation.x=-0.1;break;
  case'light':R.armR.rotation.x=-2.5;R.armR.rotation.z=0.55;R.body.position.y+=0.05;R.head.rotation.x=-0.45;break;
  case'reach':R.armR.rotation.x=-2.5;R.armR.rotation.z=0.55;R.body.position.y+=0.06+sn(ph*5)*0.02;R.head.rotation.x=-0.4;break;
  case'wash':both(-1.25,-0.25+sn(ph*14)*0.12);R.body.rotation.x=0.2;R.head.rotation.x=0.3;break;
  case'stir':R.armR.rotation.x=-1.3+sn(ph*7)*0.15;R.armR.rotation.y=Math.cos(ph*7)*0.3;R.armL.rotation.x=-0.9;R.head.rotation.x=0.35;R.body.rotation.x=0.1;break;
  case'cut':R.armR.rotation.x=-1.2+ab(sn(ph*9))*0.35;R.armL.rotation.x=-1.0;R.armL.rotation.z=0.25;R.head.rotation.x=0.4;R.body.rotation.x=0.15;break;
  case'count':R.armR.rotation.x=-1.6-ab(sn(ph*6))*0.6;R.armR.rotation.y=sn(ph*3)*0.4;R.head.rotation.x=-0.3;break;
  case'act':R.armR.rotation.x=-1.2+sn(t*10)*0.2;R.armL.rotation.x=-1.0;break}
 // kurze Chibi-Arme bei Aktionen etwas länger, sonst verschwinden die Hände hinter dem großen Kopf
 R.armR.scale.setScalar(1+0.45*io);R.armL.scale.setScalar(1+0.45*io);
 // weich ein- und ausblenden, damit nichts ruckt
 if(io<1){const f=io;R.armR.rotation.x*=f;R.armL.rotation.x*=f;R.armR.rotation.z=0.25+(R.armR.rotation.z-0.25)*f;R.armL.rotation.z=-0.25+(R.armL.rotation.z+0.25)*f;R.armR.rotation.y*=f;
  R.body.rotation.x*=f;R.body.rotation.y*=f;R.body.rotation.z*=f;R.head.rotation.x*=f;R.head.rotation.y*=f}}
// ---------- Aktion auslösen ----------
function actSpecFor(ob,act,stepKey){return (stepKey&&KEYPOSE[stepKey])||(act&&ACTPOSE[act])||(ob.o.act&&ACTPOSE[ob.o.act])||(ob.words&&ob.words.map(w=>KEYPOSE[w]).find(Boolean))||['point']}
function startAction(ob,act,stepKey){if(!player||!pRig)return;const t=clock3.elapsedTime;const spec=actSpecFor(ob,act,stepKey).slice();const pose=spec[0];
 sitting=false;lying=false;sitLift=0;
 // zum Ding drehen
 const dx=ob.x-player.position.x,dz=ob.z-player.position.z;if(Math.hypot(dx,dz)>0.3)player.userData.head=Math.atan2(dx,dz);
 if(pose==='sit'||pose==='sitground'||pose==='lie'){
  if(pose==='lie')lying=true;else sitting=true;actT=0;actPose='';setProp(null);
  // auf Bank/Stuhl richtig Platz nehmen
  if(pose==='sit'&&ob.g&&ob.o.face&&!ob.o.pad&&!ob.o.travel){const rr=ob.rect?Math.min(ob.rect[0],ob.rect[1])/2:(ob.r||0.4);const ry=ob.g.rotation.y;
   player.position.x=ob.x+Math.sin(ry)*Math.min(0.15,rr*0.3);player.position.z=ob.z+Math.cos(ry)*Math.min(0.15,rr*0.3);player.userData.head=ry;sitLift=0.3}
  fx('sparkle',objPos(ob),5);return}
 actPose=pose;actSpec=spec;actT0=t;actHit=-1;actT=t+(POSE_T[pose]||2.0);actKind=pose;
 spec.at=objPos(ob);setProp(spec[1],ob);
 if(spec[2]&&!['drops','sparks','dust','notes','splash'].includes(spec[2]))setTimeout(()=>fx(spec[2],objPos(ob)),450);
 if(spec[2]==='drops'&&pose==='drinkbow')setTimeout(()=>fx('drops',objPos(ob),8),300);
 if(spec[2]==='notes')fx('notes',player.position.clone().add(new THREE.Vector3(0,1.6,0)),4);
 if(spec[3]&&ob.g&&!OFX.some(f=>f.g===ob.g)){const box=new THREE.Box3().setFromObject(ob.g),sz=box.getSize(new THREE.Vector3());
  if(spec[3]==='hide'){if(Math.max(sz.x,sz.y,sz.z)<1.6)OFX.push({g:ob.g,kind:'hide',t0:t,s0:ob.g.scale.clone()})}
  else OFX.push({g:ob.g,kind:'shake',t0:t+(pose==='throw'?0.75:0.3),rz:ob.g.rotation.z,rx:ob.g.rotation.x})}}
if(typeof KEYPOSE3!=='undefined')Object.assign(KEYPOSE,KEYPOSE3);
