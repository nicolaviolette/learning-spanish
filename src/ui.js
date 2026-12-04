// ===== Story-Modus: Ziele, Freischalten, Lernen =====
if(S.story){migrateStory(S.story);const n=STORY.length,st=S.story;st.ch=Math.max(0,Math.min(n-1,st.ch|0));st.step=Math.max(0,st.step|0);st.max=Math.max(st.ch,Math.min(n-1,st.max|0))}
const CH=()=>STORY[Math.min(S.story.ch,STORY.length-1)];
const STEP=()=>{if(!S.story||S.story.fin)return null;return CH().steps[S.story.step]||null};
let AV=new Set(),targets=[];
const REACH=()=>!S.story?0:S.story.fin?STORY.length-1:Math.max(S.story.ch,S.story.max||0);
function computeAvail(){AV=new Set();if(!S.story)return;const c=REACH();
 if(S.story.fin){for(const ob of OBJS)if(ob.kind!=='npc')ob.words.forEach(k=>DICT[k]&&AV.add(k));STORY.forEach(s=>s.words.forEach(k=>AV.add(k)));return}
 for(let i=0;i<=Math.min(c,STORY.length-1);i++)STORY[i].words.forEach(k=>AV.add(k));
 for(let i=0;i<c;i++)STORY[i].zones.forEach(z=>{const Zn=ZONES[z];if(Zn)Zn.objs.forEach(ob=>{if(ob.kind!=='npc')ob.words.forEach(k=>DICT[k]&&AV.add(k))})})}
function regionUnlocked(id){if(!S.story)return false;if(S.story.fin)return true;const u=UNLOCK[id];return u==null||REACH()>=u}
function npcInStory(id){if(S.story.fin)return true;for(let i=0;i<=REACH()&&i<STORY.length;i++)if(STORY[i].steps.some(s=>s.talk===id))return true;return false}
function eligible(ob){if(targets.includes(ob))return true;if(ob.kind==='npc')return npcInStory(ob.npc)||(ob.npc==='pio'&&regionUnlocked('farmacia'));if(ob.kind==='door')return true;return ob.words.some(k=>AV.has(k))}
function refreshTargets(){const s=STEP();const list=REGOBJ[curReg.id]||[];targets=[];if(!s)return;
 if(s.f){targets=list.filter(o=>o.kind!=='npc'&&o.words.includes(s.f));if(!targets.length)targets=list.filter(o=>o.words.includes(s.f))}else if(s.talk)targets=list.filter(o=>o.npc===s.talk);
 else if(s.at)targets=s.at[0]==='#'?list.filter(o=>o.o.tag===s.at.slice(1)):list.filter(o=>o.words.includes(s.at));
 if(!targets.length&&(s.go||s.f||s.talk)){if(curReg.id==='bus'&&s.go)targets=list.filter(o=>o.o.tag==='bell');else if(curReg.id==='tren'&&s.go)targets=list.filter(o=>o.o.tag==='door-tren');else if(curReg.env==='in'||curReg.id==='feria')targets=list.filter(o=>o.kind==='door');if(!targets.length&&s.go&&s.go!==curReg.id)targets=list.filter(o=>o.o.travel);
 if(s.at&&s.go&&targets.length&&!targets.some(o=>o.o.travel||o.kind==='door')){const tr=list.filter(o=>o.o.travel);if(tr.length)targets=tr}}}
function storyRegion(){if(!S.story)return;const s=STEP();if(s&&s.go===curReg.id){completeStep();return}refreshTargets()}
// ---------- Ziel-Marker ----------
let marker=null;const tmpV=new THREE.Vector3();
function nearestTarget(){let b=null,bd=1e9;for(const o of targets){const d=Math.hypot(o.x-player.position.x,o.z-player.position.z);if(d<bd){bd=d;b=o}}return b?[b,bd]:[null,0]}
function updateMarker(t){if(!marker){marker=new THREE.Mesh(new THREE.OctahedronGeometry(0.28,0),new THREE.MeshBasicMaterial({color:0xffd54f}));marker.scale.set(1,1.3,0.45);scene.add(marker)}
 const [ob,d]=nearestTarget();const ar=$('#arrow');
 if(!ob||!S.started||uiBlock()){marker.visible=false;ar.style.display='none';return}
 marker.visible=true;marker.position.copy(ob.anchor).addScaledVector(ob.n||up,0.75+Math.sin(t*3)*0.12);marker.rotation.y=t*2;
 if(d<5.5){ar.style.display='none';return}
 const yaw=S.yaw,dx=ob.x-player.position.x,dz=ob.z-player.position.z;const sx=dx*Math.cos(yaw)-dz*Math.sin(yaw),sf=-dx*Math.sin(yaw)-dz*Math.cos(yaw);
 ar.style.display='flex';ar.querySelector('svg').style.transform=`rotate(${Math.atan2(sx,sf)}rad)`;ar.querySelector('span').textContent=Math.round(d)+' m'}
// ---------- Leuchten & Label ----------
let near=[],focus=null,ring=null;
function edgeDist(ob,x,z){if(ob.rect){const co=Math.cos(ob.ry),si=Math.sin(ob.ry);const dx=x-ob.x,dz=z-ob.z;const lx=dx*co-dz*si,lz=dx*si+dz*co;return Math.hypot(Math.max(0,Math.abs(lx)-ob.rect[0]),Math.max(0,Math.abs(lz)-ob.rect[1]))}return Math.max(0,Math.hypot(x-ob.x,z-ob.z)-ob.r)}
function updateGlow(t){if(!ring){ring=new THREE.Mesh(new THREE.RingGeometry(0.85,1,40),new THREE.MeshBasicMaterial({color:0xffd75e,transparent:true,opacity:0.85,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-PI/2;scene.add(ring)}
 const list=REGOBJ[curReg.id]||[];const px=player.position.x,pz=player.position.z;let best=null,bd=99;
 // Ziel der Geschichte zuerst, kleine Dinge vor großen Möbeln (sonst „gewinnt“ z. B. der Schreibtisch gegen den Brief darauf)
 if(S.started&&!fading)for(const ob of list){if(!eligible(ob))continue;const d=edgeDist(ob,px,pz);const lim=ob.kind==='npc'?2.6:2.3;if(d>=lim)continue;
  let sc=d;if(targets.includes(ob))sc-=1.6;else if(ob.kind!=='npc'&&(ob.rect||(ob.r||0)>0.7))sc+=0.45;if(sc<bd){bd=sc;best=ob}}
 const nw=best?[best]:[];const k=0.3+Math.sin(t*4)*0.14;
 for(const ob of near)if(!nw.includes(ob)&&!targets.includes(ob))setGlow(ob,0);
 near=nw;focus=best;
 for(const ob of targets)if(ob!==focus)setGlow(ob,0.12+Math.sin(t*3)*0.08);
 if(focus){setGlow(focus,k);ring.visible=true;const rr=focus.rect?Math.max(focus.rect[0],focus.rect[1])*0.9+0.4:Math.max(0.55,focus.r+0.35);ring.scale.setScalar(rr*(1+Math.sin(t*3)*0.04));ring.position.copy(focus.base);
  if(curReg.disc)ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),focus.n);else ring.rotation.set(-PI/2,0,0)}else ring.visible=false}
function setGlow(ob,k){for(const m of ob.mats){const b=m.userData.base||new THREE.Color();m.emissive.setRGB(Math.min(1,b.r+1.0*k),Math.min(1,b.g+0.82*k),Math.min(1,b.b+0.4*k))}}
function mainKey(ob){if(ob.kind==='npc')return DICT[ob.role]&&AV.has(ob.role)?ob.role:null;const s=STEP();if(s&&s.f&&ob.words.includes(s.f))return s.f;return ob.words.find(k=>AV.has(k))||null}
let lbl=null;
function updateLabels(){if(!lbl){lbl=document.createElement('button');lbl.className='lbl';lbl.type='button';$('#labels').appendChild(lbl);lbl.addEventListener('click',()=>{if(lbl._ob)interact(lbl._ob,true)})}
 posBubble();const ob=focus;if(!ob||modalOpen||ovOpen||dlg){lbl.style.display='none';lbl._ob=null;return}
 tmpV.copy(ob.anchor);tmpV.project(camera);if(tmpV.z>1){lbl.style.display='none';return}
 lbl.style.display='block';lbl.style.left=((tmpV.x*0.5+0.5)*innerWidth)+'px';lbl.style.top=((-tmpV.y*0.5+0.5)*innerHeight)+'px';
 const sig=ob.id+'|'+S.story.ch+'|'+S.story.step;if(lbl._sig!==sig){lbl._sig=sig;lbl._ob=ob;lbl.innerHTML=labelHTML(ob)}}
function labelHTML(ob){const key=isTouch?U('tap'):'E';
 if(ob.kind==='npc'){const r=DICT[ob.role];return `<span class="ln">${esc(ob.name)}</span>${r&&AV.has(ob.role)?`<span class="lw">${artHTML(ob.role)}</span>`:''}<span class="lk">${key} · ${esc(TP('talk'))}</span>`}
 const k=mainKey(ob);if(!k)return `<span class="lk">${key}</span>`;const d=DICT[k];
 return `<span class="lw">${artHTML(k)}</span>${RM(d.es)}<span class="ld">${esc(d.de)}</span><span class="lk">${key} · ${esc(TP(ob.kind==='door'?'enter':'look'))}</span>`}
function artHTML(k){const o=DICT[k];const txt=o?o.es:k;const sp=tSplit(o&&o.tg?txt+':'+o.tg:txt);const t=o?o.t:'n';if(sp.art&&LT!=='en'){const g=(LT==='es'&&o&&o.fem)?'f':(sp.g||'m');return `<b class="a ${g}">${esc(sp.art)}</b>${sp.sep}${esc(sp.w)}`}return `<b class="t-${t}">${esc(txt)}</b>`}
// ---------- Interaktion ----------
function locked(msg){bubble(msg||TP('notyet'));toast(U('later'))}
function interact(ob,fromClick){if(!ob)return;if(dlg){nextLine();return}
 const s=STEP();const isStepObj=s&&s.f&&ob.words.includes(s.f);
 if(ob.kind==='npc'){startDialog(ob);return}
 if(ob.kind==='door'){const [x,z,ry]=ob.o.door.to;const rg=regionAt(x,z).id;if(!regionUnlocked(rg)&&!(s&&s.go===rg)){locked(TP('closed'));return}fadeTo(()=>teleport(x,z,ry));return}
 const tr=ob.o.travel;
 if(tr==='bus'){if(!isStepObj&&!(s&&s.go&&STOPS[s.go])&&!busDests(ob.reg).length){locked(TP(ob.reg==='pueblo'?'noticket':'notyet'));return}if(isStepObj)completeStep();waitBus(ob);return}
 if(tr==='train'){if(ob.reg==='tren'){openTrain();return}if(!regionUnlocked('tren')&&!isStepObj&&!(s&&s.go==='tren')){locked(TP('noticket'));return}
  if(!isStepObj&&!(s&&s.go==='tren')&&!trainDests(ob.reg).length){locked(TP('notyet'));return}
  doAct(ob,null,true,isStepObj?s.f:null);if(isStepObj&&s.f==='la taquilla')openCard(ob,s.f);if(isStepObj)completeStep();boardTrain(ob.reg,isStepObj?900:200);return}
 if(tr==='space'){if(!regionUnlocked('b612')&&!isStepObj){openCard(ob,mainKey(ob));return}if(isStepObj){openCard(ob,s.f);completeStep();const r0=curReg;setTimeout(()=>{if(curReg===r0&&!modalOpen&&!dlg)openTravel()},900);return}if(!modalOpen)openTravel();return}
 if(tr==='plane'){if(isStepObj)completeStep();if(!modalOpen)openPlane();return}
 const act=ob.o.act&&DICT[ob.o.act]?ob.o.act:null;
 doAct(ob,act,isStepObj&&s.say,isStepObj?s.f:null);
 const key=isStepObj?s.f:mainKey(ob);if(key)openCard(ob,key);
 if(isStepObj){if(s.note){closeCard();showLetter(()=>completeStep())}else completeStep()}
 if(ob.o.tag==='bell'&&curReg.id==='bus')setTimeout(()=>{if(curReg.id==='bus'&&!modalOpen&&busPending)openBusMenu()},isStepObj?700:0)}
function doAct(ob,act,quiet,stepKey){const t=clock3.elapsedTime;startAction(ob,act,stepKey);
 if(!quiet&&act&&AV.has(act)){const d=DICT[act];const say=ob.o.say||(d&&d.ex);if(say){bubble(say);if(S.sound)speak(say)}}
 const a=ANIM.find(x=>x.g===ob.g);
 if(ob.o.lamp&&a){a.forceOn=t+12}
 if(ob.o.pigeon)ANIM.filter(x=>x.o&&x.o.pigeon).forEach(x=>x.flyT=t+3);
 if(ob.o.dog&&a)a.happyT=t+3;
 if(act==='jugar'&&a)a.swingT=t+4;
 if(ob.o.sprout&&a)a.hideT=t+60;
 if(act==='reparar'){const pl=ANIM.find(x=>x.prop);if(pl)pl.spinT=t+3.5}
 if(ob.o.sunset){S.sunsets=(S.sunsets||0)+1;sunsetT=t+7}
 if(ob.o.echo&&!quiet){[TP('echo'),TP('echo2'),TP('echo2')].forEach((w,i)=>setTimeout(()=>{bubble(w);if(S.sound)speak(w,1-i*0.3)},i*900))}
 save()}
// ---------- Schritte & Episoden ----------
function completeStep(){const s=STEP();if(!s)return;S.story.step++;save();refreshTargets();renderObjective(true);
 const last=S.story.step>=CH().steps.length;let delay=0;
 if(s.say){setTimeout(()=>{bubble(s.say);if(S.sound)speak(s.say)},350);delay=2200}
 if(last)doneDue=true;const after=()=>{if(last)setTimeout(chapterDone,500);else if(!s.draw&&STEP())toast(U('newGoal')+esc(STEP().es)+RM(STEP().es),STEP().de)};
 if(s.draw){setTimeout(()=>showDrawing(s.draw,after),delay+300)}else setTimeout(after,delay)}
// freier Platz neben einem Objekt (für Sprünge über „Episoden“, wenn kein fester Startpunkt existiert)
function spotNear(ob){const R=REGIONS.find(r=>r.id===ob.reg);const base=(ob.rect?Math.max(ob.rect[0],ob.rect[1]):(ob.r||0.5));
 const free=(x,z)=>regionAt(x,z)===R&&(R.b?x>R.b[0]+0.5&&x<R.b[1]-0.5&&z>R.b[2]+0.5&&z<R.b[3]-0.5:Math.hypot(x-R.disc[0],z-R.disc[1])<R.disc[2]-0.5)&&!COLL.some(c=>{if(c.soft)return false;if(c.t==='c')return Math.hypot(x-c.x,z-c.z)<c.r+0.45;const co=Math.cos(c.ry),si=Math.sin(c.ry),dx=x-c.x,dz=z-c.z,lx=dx*co-dz*si,lz=dx*si+dz*co;return Math.abs(lx)<c.hw+0.45&&Math.abs(lz)<c.hd+0.45});
 for(let d=base+1.2;d<base+9;d+=0.6)for(let a=0;a<24;a++){const an=a/24*Math.PI*2+Math.PI/2;const x=ob.x+Math.cos(an)*d,z=ob.z+Math.sin(an)*d;if(free(x,z))return [x,z,Math.atan2(ob.x-x,ob.z-z)]}return null}
function jumpSpot(c){const s=c.steps[0];if(!s)return null;let ob=null;
 if(s.at)ob=OBJS.find(o=>s.at[0]==='#'?o.o.tag===s.at.slice(1):o.words.includes(s.at));else if(s.f)ob=OBJS.find(o=>o.kind!=='npc'&&o.words.includes(s.f));else if(s.talk)ob=NPCS.find(n=>n.npc===s.talk);
 if(!ob&&s.go){const R=REGIONS.find(r=>r.id===s.go);if(R&&R.b)return [(R.b[0]+R.b[1])/2,(R.b[2]+R.b[3])/2,0];return null}
 if(!ob||ob.reg===curReg.id)return null;return spotNear(ob)}
function startChapter(jump){const c=CH();S.story.max=Math.max(S.story.max||0,S.story.ch);computeAvail();if(c.time!=null)S.time=c.time*60;save();
 const go=()=>{refreshTargets();renderObjective();showIntro()};const p=c.start||(jump?(CP[c.id]||jumpSpot(c)):null);
 if(p)fadeTo(()=>{teleport(p[0],p[1],p[2]);go()});else go()}
// Startpunkte für jede Episode (Checkpoints)
const CP={colegio:[33.5,-12,PI/2],bar:[-33.5,-6,-PI/2],feria:[50,20,PI/2],playa:[614,30.6,PI],puerto:[628,-4,PI/2],faro:[562,-4,-PI/2],tren:[0,523.6,PI],montana:[900,34,PI],cima:[900,-32,PI],plaza:[-18.4,17,PI/2],mercado:[-6,-9,PI],cafe:[12,-8,PI],panaderia:[-14,-4,-PI/2],parque:[-26,-22,PI*0.75],biblioteca:[15.5,17,PI/2],bus:[10,25,PI*0.5],campo:[314,30.6,PI],granja:[290,8,-PI/2],estacion:[300,-34,PI],desierto:[-286,30.6,PI],pozo:[-286,-14,PI],observatorio:[-322,-24,PI],b612:[0,-396.6,PI],rosa:[0,-396.6,PI],rey:[60,-396.6,PI],vanidoso:[120,-396.6,PI],negocios:[240,-396.6,PI],farolero:[300,-396.8,PI],geografo:[360,-396.6,PI]};
function playFrom(i){if(!(i>=0&&i<STORY.length))return;S.story=Object.assign(S.story||{},{max:REACH(),ch:i,step:0,fin:false,v:CL_ON?5:4});save();closeModal();if(!S.started){S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice()}startChapter(true);updateStats()}
function openCheckpoints(){const mx=REACH(),cur=S.story?S.story.ch:-1;
 showModal(`<h2>${U('cpTitle')}</h2><p class="sub">${U('cpText')}</p><div class="eps">${STORY.map((c,i)=>i>mx?'':`<button class="ep cp ${i===cur?'now':''}" data-cp="${i}"><span class="epn">${esc(c.num)}</span><span class="ept"><b>${esc(c.t)}</b><small>${esc(c.de)}${i===cur&&S.story&&!S.story.fin&&S.story.step>0?' · '+U('youHere',{a:S.story.step+1,b:c.steps.length}):''}</small></span><span class="go-s">${U('fromHere')}</span></button>`).join('')}</div>`,'cp');
 $('#modal').querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>playFrom(+b.dataset.cp))}
// Spielstand als Code oder Datei übertragen
function encodeSave(){const w={};for(const k in S.w)if(DICT[k]){const x=S.w[k];w[k]=[x.b,Math.round(x.d/6e4),x.c,x.x,Math.round(x.s/6e4)]}
 const o={v:2,lt:LT,st:S.story,dr:S.draws||[],w,lk:S.look,p:S.pos,tm:S.time,sn:S.sunsets||0,ac:S.act||{}};return 'PE2-'+btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function decodeSave(code){const s=String(code).replace(/\s+/g,'').replace(/^PE2-/,'');const o=JSON.parse(decodeURIComponent(escape(atob(s))));if(o.v!==2||!o.w)throw new Error('no save');
 const w={};for(const k in o.w){const a=o.w[k];w[k]={b:a[0],d:a[1]*6e4,c:a[2],x:a[3],s:a[4]*6e4}}return {w,story:o.st||null,draws:o.dr||[],look:o.lk||null,pos:o.p||null,time:o.tm||9*60,sunsets:o.sn||0,act:o.ac||{},lt:o.lt||null}}
function openSaveModal(){const code=encodeSave();const n=Object.keys(S.w).filter(k=>DICT[k]).length;
 showModal(`<h2>${U('saveTitle')}</h2><p class="sub">${U('saveText')}</p>
  <h3>${U('saveTake')}</h3><p class="sub">${S.story?esc(CH().num+' · '+CH().t):U('noProgress')} · ${n} ${U('words')} · ${(S.draws||[]).length} / 7 ${U('drawings')}</p><textarea id="sv-code" readonly>${esc(code)}</textarea><div class="row left"><button class="go" id="sv-copy">${U('copy')}</button><button class="ghost" id="sv-file">${U('saveFile')}</button></div><p class="sub">${U('linkText')}</p><div class="row left"><button class="go" id="sv-link">${U('linkCopy')}</button></div>
  <h3>${U('load')}</h3><p class="sub">${U('loadText')}</p><textarea id="sv-in" placeholder="PE2-…"></textarea><div class="row left"><button class="go" id="sv-load">${U('loadCode')}</button><label class="ghost filebtn">${U('chooseFile')}<input type="file" id="sv-up" accept=".txt,text/plain"></label></div><div id="sv-msg" class="sub"></div>`,'save');
 $('#sv-copy').onclick=async()=>{try{await navigator.clipboard.writeText(code);$('#sv-copy').textContent=U('copied')}catch(e){const t=$('#sv-code');t.focus();t.select();$('#sv-copy').textContent=U('selected')}};
 $('#sv-link').onclick=async()=>{const url=location.href.split('#')[0]+'#s='+code;try{if(navigator.share&&isTouch){await navigator.share({title:'Pueblo Estrella',url});return}await navigator.clipboard.writeText(url);$('#sv-link').textContent=U('copied')}catch(e){const t=$('#sv-code');t.value=url;t.focus();t.select();$('#sv-link').textContent=U('selected')}};
 $('#sv-file').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='pueblo-estrella-spielstand.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
 const load=txt=>{let d;try{d=decodeSave(txt)}catch(e){$('#sv-msg').textContent=U('badCode');return}const b=$('#sv-load');if(!b.dataset.sure){b.dataset.sure=1;b._d=d;b.textContent=U('sure');$('#sv-msg').textContent=`${U('found')}: ${d.story?STORY[Math.min(d.story.ch,STORY.length-1)].t:U('start0')} · ${Object.keys(d.w).length} ${U('words')}`;return}
  Object.assign(S,b._d);S.started=false;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}location.reload()};
 $('#sv-load').onclick=()=>{const b=$('#sv-load');if(b.dataset.sure&&b._d)load($('#sv-in').value||'x');else load($('#sv-in').value)};
 $('#sv-up').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{$('#sv-in').value=t.trim();load(t)})}}
function showIntro(){const c=CH();const due=dueList().length;
 showOv(`<div class="tc"><div class="tc-num">${esc(c.num)}</div><h2>${esc(c.t)}</h2>${RM(c.t)}<div class="tc-de">${esc(c.de)}</div>
  <div class="tc-lines">${c.intro.map(l=>`<p><button class="say" data-say="${esc(l[0])}">${esc(l[0])}${RM(l[0])}</button><small>${esc(l[1])}</small></p>`).join('')}</div>
  <div class="tc-insp">${esc(c.insp)}</div><div class="tc-n">${U('newWords',{n:c.words.length})}</div>
  <div class="row">${due>=5?`<button class="ghost" id="ov-rev">${U('rev5first')}</button>`:''}<button class="go" id="ov-go">${esc(TP('start'))}</button></div></div>`,'intro');
 $('#ov-go').onclick=()=>{closeOv();const s=STEP();if(s)toast(U('goal')+esc(s.es)+RM(s.es),s.de)};if($('#ov-rev'))$('#ov-rev').onclick=()=>{closeOv();startReview()};
 if(S.sound)speak(c.t)}
let doneDue=false;function chapterDone(){doneDue=false;const c=CH();c.words.forEach(k=>seen(k,true));updateStats();
 showOv(`<div class="tc done"><div class="tc-num">${esc(c.num)} · ${esc(TP('completed'))}</div><h2>${esc(c.t)}</h2>
  <p class="sub">${U('doneText')}</p>
  <div class="wgrid">${c.words.map(k=>`<button class="wcell" data-k="${esc(k)}"><span>${artHTML(k)}${RM(DICT[k].es)}</span><small>${esc(DICT[k].de)}</small></button>`).join('')}</div>
  <div class="diary-snip"><div class="dl">${esc(TP('diary'))}</div><p>${diaryHTML(c)}</p>${RM(c.diary[0])}<small>${esc(c.diary[1])}</small></div>
  <div class="row"><button class="ghost" id="ov-rev">${U('practice5')}</button><button class="go" id="ov-next">${S.story.ch>=STORY.length-1?U('toEnd'):U('next')}</button></div></div>`,'done');
 $('#ov-next').onclick=()=>{closeOv();nextChapter()};$('#ov-rev').onclick=()=>{closeOv();startQuiz(shuffle(c.words.slice()).slice(0,5),TP('review')+' · '+c.t,{after:nextChapter})}}
function nextChapter(){const wasEp=CH().id==='epilogo',pSeason=CH().season;S.story.ch++;S.story.step=0;if(pSeason===2&&S.story.ch<STORY.length&&STORY[S.story.ch].season===3){save();showSeasonEnd();return}if(wasEp&&S.story.ch<STORY.length){save();showEnding(true);return}if(S.story.ch>=STORY.length){S.story.fin=true;S.story.ch=STORY.length-1;S.story.step=CH().steps.length;save();computeAvail();refreshTargets();renderObjective();showEnding();return}save();startChapter()}
// Ende von Staffel 2, wenn danach Chile kommt
function showSeasonEnd(){const n=Object.keys(S.w).filter(k=>DICT[k]).length,c=STORY[S.story.ch-1];
 showOv(`<div class="tc done"><div class="tc-num">${esc(TP('s2end'))}</div><h2>${esc(c.t)}</h2><div class="tc-de">${U('s2endDe')}</div><p>${U('s2endText',{n,m:Object.keys(S.w).filter(k=>DICT[k]&&DICT[k].lvl).length})}</p><p>${U('s3teaser')}</p><div class="row"><button class="go" id="ov-go">${U('s3start')}</button></div></div>`,'end');
 $('#ov-go').onclick=()=>{closeOv();startChapter()}}
function showEnding(s1){const n=Object.keys(S.w).filter(k=>DICT[k]).length,s3=STORY[STORY.length-1].season===3;
 if(!s1){showOv(`<div class="tc done"><div class="tc-num">${esc(TP(s3?'s3end':'s2end'))}</div><h2>${esc(STORY[STORY.length-1].t)}</h2><div class="tc-de">${U(s3?'s3endDe':'s2endDe')}</div><p>${U('s2endText',{n,m:Object.keys(S.w).filter(k=>DICT[k]&&DICT[k].lvl).length})}</p><p class="tc-big">${esc(TP('done!'))}</p><div class="row"><button class="ghost" id="ov-lv">${U('seeLevel')}</button><button class="go" id="ov-go">${U('explore')}</button></div></div>`,'end');$('#ov-go').onclick=closeOv;$('#ov-lv').onclick=()=>{closeOv();openBook('nivel')};return}
 showOv(`<div class="tc done"><div class="tc-num">${esc(TP('fin'))}</div><h2>${esc(TP('found7'))}</h2><div class="tc-de">${esc(TPn('found7'))}</div>
  <div class="draws">${[1,2,3,4,5,6,7].map(i=>`<canvas width="150" height="110" data-draw="${i}"></canvas>`).join('')}</div>
  <p>${U('end1Text',{n})}</p>
  <p class="tc-big">${esc(TP('canRead'))}</p><p>${U('s2teaser')}</p><div class="row"><button class="go" id="ov-go">${U('s2start')}</button></div></div>`,'end');
 drawAll();$('#ov-go').onclick=()=>{closeOv();startChapter()}}
function diaryHTML(c){const m=autoMark(c.diary[0],c.words,true);return parseLine(m.t).map(p=>p.k&&DICT[p.k]?`<button class="kw" data-k="${esc(p.k)}">${esc(p.t)}</button>`:esc(p.t)).join('')}
function renderObjective(flash){const el=$('#obj');if(!S.story||!S.started){el.style.display='none';return}el.style.display='flex';
 if(S.story.fin){$('#obj-ch').textContent=TP('free');$('#obj-es').textContent=TP('exploreT');$('#obj-de').textContent=U('freeDe');$('#obj-dots').innerHTML='';$('#obj-n').textContent='';return}
 const c=CH(),s=STEP();$('#obj-ch').textContent=c.num+' · '+c.t;$('#obj-es').innerHTML=s?esc(s.es)+RM(s.es):'';$('#obj-de').textContent=s?s.de:'';
 $('#obj-dots').innerHTML=c.steps.map((x,i)=>`<i class="${i<S.story.step?'d':i===S.story.step?'c':''}"></i>`).join('');
 const sn=c.words.filter(k=>S.w[k]).length;$('#obj-n').textContent=U('wordsN',{a:sn,b:c.words.length});
 if(flash){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
// ---------- Reisen ----------
const STOPS={pueblo:{x:14,z:30.6,k:'el pueblo'},costa:{x:614,z:30.6,k:'la costa'},campo:{x:314,z:30.6,k:'el campo'},desierto:{x:-286,z:30.6,k:'el desierto'}};
function stopNm(st){const T=wordIn(st.k,LT),N=wordIn(st.k,NL);return [cap(st.name?TP(st.name):tPlain(T.w)),cap(st.name?TPn(st.name):tPlain(N.w))]}
for(const k in STOPS){Object.defineProperty(STOPS[k],'es',{get(){return stopNm(this)[0]}});Object.defineProperty(STOPS[k],'de',{get(){return stopNm(this)[1]}})}
let busFrom=(S.busFrom&&STOPS[S.busFrom])?S.busFrom:'pueblo',busPending=false,busLeaving=false;
function canGo(id){const s=STEP();return regionUnlocked(id)||(s&&s.go===id)}
let busComing=false,trainBoarding=false;
// Wohin man von hier aus gerade fahren darf – Einsteigen nur, wenn es ein Ziel gibt (sonst säße man im Fahrzeug fest)
const busDests=from=>Object.keys(STOPS).filter(k=>k!==from&&canGo(k)),trainDests=from=>Object.keys(TSTOPS).filter(k=>k!==from&&canGo(k));
function waitBus(ob){if(busComing)return;busComing=true;busFrom=ob.reg;S.busFrom=busFrom;doAct(ob,'esperar',true);const st=STOPS[ob.reg];busModel.visible=true;busModel.position.set(st.x-50,0,31.6);
 toast(esc(TP('waitBus')),TPn('waitBus'));const t0=performance.now();
 (function drive(){const k=Math.min(1,(performance.now()-t0)/2600);const e=1-Math.pow(1-k,3);busModel.position.x=st.x-50+50*e;if(k<1)requestAnimationFrame(drive);else fadeTo(()=>{busComing=false;busModel.visible=false;teleport(0,424,PI);busRide=true;busPending=true})})()}
function openBusMenu(){const opts=busDests(busFrom);
 showModal(`<h2>${esc(TP('whereTo'))}</h2><p class="sub">${U('nextStop')}</p><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(STOPS[k].es)}</b><span>${esc(STOPS[k].de)}</span></button>`).join('')}${STOPS[busFrom]?`<button data-go="${busFrom}" class="back"><b>${esc(STOPS[busFrom].es)}</b><span>${U('backHere')}</span></button>`:''}<button data-go="stay"><b>${esc(TP('notYet'))}</b><span>${U('stayBus')}</span></button></div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();if(k==='stay'){busPending=true;return}rideTo(k)})}
function rideTo(k){busPending=false;busLeaving=true;const st=STOPS[k];toast(esc(TP('nextStopT'))+esc(st.es),st.de);if(S.sound)speak(TP('nextStopT')+st.es);
 setTimeout(()=>fadeTo(()=>{busRide=false;busLeaving=false;teleport(st.x,st.z,0)}),3200)}
const TSTOPS={ciudad:{x:1200,z:35.5,r:PI,k:'la ciudad'},campo:{x:296,z:-46,r:0,k:'el campo'},montana:{x:900,z:35.5,r:PI,k:'la sierra',name:'st.sierra'},desierto:{x:-258,z:38,r:PI,k:'el desierto'}};
for(const k in TSTOPS){Object.defineProperty(TSTOPS[k],'es',{get(){return stopNm(this)[0]}});Object.defineProperty(TSTOPS[k],'de',{get(){return stopNm(this)[1]}})}
let trainFrom='campo';
function boardTrain(from,delay){if(trainBoarding)return;trainBoarding=true;trainFrom=TSTOPS[from]?from:'campo';setTimeout(()=>{toast(esc(TP('boardT')),TPn('boardT'));fadeTo(()=>{trainBoarding=false;teleport(0,523.6,PI)})},delay||0)}
let trainLeaving=false;function openTrain(){if(trainLeaving)return;const opts=trainDests(trainFrom);
 showModal(`<h2>${esc(TP('whereOff'))}</h2><p class="sub">${U('nextHalt')}</p><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(TSTOPS[k].es)}</b><span>${esc(TSTOPS[k].de)}</span></button>`).join('')}${TSTOPS[trainFrom]?`<button data-go="${trainFrom}" class="back"><b>${esc(TSTOPS[trainFrom].es)}</b><span>${U('backHere')}</span></button>`:''}<button data-go="stay"><b>${esc(TP('notYet'))}</b><span>${U('stayTrain')}</span></button></div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();if(k==='stay')return;const st=TSTOPS[k];toast(esc(TP('nextStation'))+esc(st.es),st.de);if(S.sound)speak(TP('nextStation')+st.es);
  trainLeaving=true;setTimeout(()=>fadeTo(()=>{trainLeaving=false;teleport(st.x,st.z,st.r)}),2000)})}
// Flugzeug zwischen Stadt, Valparaíso und Atacama (Staffel 3)
function openPlane(){if(typeof FLY==='undefined')return;const opts=Object.keys(FLY).filter(k=>k!==curReg.id&&canGo(k));if(!opts.length){toast(U('nowhere'));return}
 const nm=k=>stopNm(FLY[k]);showModal(`<h2>${esc(TP('flyWhere'))}</h2><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(nm(k)[0])}</b><span>${esc(nm(k)[1])}</span></button>`).join('')}</div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const st=FLY[b.dataset.go];closeModal();toast('✈ '+esc(nm(b.dataset.go)[0]),nm(b.dataset.go)[1]);fadeTo(()=>teleport(st.x,st.z,st.r))})}
function openTravel(){const opts=REGIONS.filter(r=>r.disc&&r.id!==curReg.id&&canGo(r.id)).map(r=>({k:r.id,es:placeName(r),de:TPx('reg.'+r.id,NL)!=='reg.'+r.id?TPx('reg.'+r.id,NL):(ZONES[r.id]?ZONES[r.id].de:'')}));
 if(curReg.env==='space'){['desierto','costa','campo','pueblo'].forEach(k=>{if(canGo(k)){const st=STOPS[k];opts.push({k:'E:'+k,es:TP('earth')+' · '+st.es,de:U('backEarth')+': '+st.de})}})}
 if(!opts.length){toast(U('noGoal'));return}
 showModal(`<h2>${esc(TP(curReg.env==='space'?'flyWhere':'toStars'))}</h2><p class="sub">${U(curReg.env==='space'?'birds':'telescope')}</p><div class="dest">${opts.map(o=>`<button data-go="${o.k}"><b>${esc(cap(o.es))}</b><span>${esc(o.de)}</span></button>`).join('')}</div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();
  if(k.startsWith('E:')){const st=STOPS[k.slice(2)];fadeTo(()=>teleport(st.x,st.z-3,0));return}const r=REGIONS.find(x=>x.id===k);fadeTo(()=>teleport(r.disc[0],r.disc[1]+3.4,PI))})}
// ---------- Lernstand ----------
const INT=[0,10*60e3,24*3600e3,3*24*3600e3,7*24*3600e3,16*24*3600e3,35*24*3600e3,90*24*3600e3];
// Tägliche Wiederholung: geübte Wörter je Tag, Serie, Tagesziel
const DAYGOAL=15;
function dayKey(t){const d=new Date(t==null?now():t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function todayN(){return (S.act&&S.act[dayKey()])||0}
function logAct(){S.act=S.act||{};const k=dayKey();S.act[k]=(S.act[k]||0)+1;const ks=Object.keys(S.act).sort();while(ks.length>60)delete S.act[ks.shift()];
 if(S.act[k]===DAYGOAL){toast(U('goalDone'));try{chime()}catch(e){}}}
function streak(){const a=S.act||{};const d=new Date(now());d.setHours(12,0,0,0);if(!a[dayKey(+d)])d.setDate(d.getDate()-1);let n=0;while(a[dayKey(+d)]){n++;d.setDate(d.getDate()-1)}return n}
function srsLine(){const n=streak();return (n?'🔥 '+(n===1?U('streak1'):U('streak',{n}))+' · ':'')+U('today',{a:todayN(),b:DAYGOAL})}
function seen(k,quiet){const d=DICT[k];if(!d||S.w[k])return false;S.w[k]={s:now(),b:0,d:now(),c:0,x:0};if(!quiet){toast(`${U('newWord')}${artHTML(k)}`,d.de,k);chime()}updateStats();save();return true}
function grade(k,ok){const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});logAct();if(ok){w.b=Math.min(INT.length-1,w.b+1);w.c++;w.d=now()+INT[w.b]}else{w.b=Math.min(1,w.b);w.x++;w.d=now()+INT[1]/2}save()}
const learned=k=>S.w[k]&&S.w[k].b>=2;
function dueList(){return Object.keys(S.w).filter(k=>DICT[k]&&S.w[k].d<=now()).sort((a,b)=>S.w[a].d-S.w[b].d)}
const PKEYS=DICT_ORDER.filter(k=>DICT[k].caps.length);
function updateStats(){const n=Object.keys(S.w).filter(k=>DICT[k]).length;$('#st-seen').textContent=n;$('#st-learn').textContent=Object.keys(S.w).filter(learned).length;$('#st-draw').textContent=(S.draws||[]).length+' / 7';
 const due=dueList().length;const b=$('#due');b.textContent=due;b.style.display=due?'grid':'none';if(S.story)renderObjective()}
function updateHUD(){}
// ---------- Sprache & Klang ----------
// Stimmenwahl: menschlich klingende Stimmen zuerst (Natural/Neural/Premium/Enhanced/Google), Spielerei-Stimmen nie
const VPREF={es:/M[oó]nica|Jorge|Marisol|Luc[ií]a|Helena|Laura|[ÁA]lvaro|Elvira/i,de:/Anna|Petra|Markus|Helena|Katja|Conrad/i,en:/Daniel|Kate|Serena|Arthur|Martha|Libby|Sonia|Ryan/i,fr:/Thomas|Am[ée]lie|Audrey|Marie|Julie|Denise|Henri/i,pt:/Luciana|Felipe|Fernanda|Francisca|Ant[oô]nio/i,it:/Alice|Federica|Luca|Elsa|Isabella|Diego|Paola/i,nds:/Anna|Petra|Markus|Helena|Katja|Conrad/i,ja:/Kyoko|Otoya|Hattori|O-?Ren|Nanami|Keita/i,zh:/Ting-?Ting|Tingting|Li-?mu|Yu-?shu|Xiaoxiao|Yunxi|Lili/i,ko:/Yuna|Sora|Jian|SunHi|InJoon/i,nb:/Nora|Pernille|Finn|Henrik|Iselin/i,nl:/Xander|Ellen|Claire|Fenna|Colette|Maarten/i,pl:/Zosia|Ewa|Marek|Paulina|Agnieszka/i,ru:/Milena|Yuri|Katya|Svetlana|Dmitry|Irina/i,tr:/Yelda|Emel|Ahmet|Filiz/i,id:/Damayanti|Gadis|Ardi/i,ar:/Maged|Laila|Hamed|Zariyah|Majed|Tarik/i,hi:/Lekha|Swara|Madhur|Kalpana|Hemant|Rishi/i};
const VFUN=/Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bubbles|Bells|Albert|Zarvox|Whisper|Bahh|Boing|Cellos|Jester|Organ|Superstar|Trinoids|Wobble|Bad News|Good News|Fred|Junior|Ralph|Kathy|eSpeak|espeak|compact/i;
function voiceScore(x){const LC=LOCALE[LT];let sc=0;const n=x.name||'';
 if(VFUN.test(n))return -999;
 if(/Natural|Neural|Wavenet|Studio/i.test(n))sc+=60;if(/Online/i.test(n))sc+=20;if(/Premium/i.test(n))sc+=55;if(/Enhanced|Erweitert|améliorée|mejorada|Siri/i.test(n))sc+=40;if(/^Google/i.test(n))sc+=30;
 if(VPREF[LT]&&VPREF[LT].test(n))sc+=12;if(new RegExp('^'+LC.replace('-','[-_]'),'i').test(x.lang||''))sc+=8;if(x.localService)sc+=2;return sc}
function voicesFor(){try{const L2=LOCALE[LT].slice(0,2);return speechSynthesis.getVoices().filter(x=>x.lang&&x.lang.toLowerCase().startsWith(L2)&&!VFUN.test(x.name)).sort((a,b)=>voiceScore(b)-voiceScore(a))}catch(e){return[]}}
let esVoice=null,voiceBad=false,badVoices=new Set();
function pickVoice(){try{const vs=voicesFor().filter(x=>!badVoices.has(x.name));const want=(S.voice||{})[LT];
 esVoice=(want&&vs.find(x=>x.name===want))||vs[0]||null;voiceBad=false}catch(e){}}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice()}catch(e){}
let spkU=null,spkT=0,spkId=0;
function speechText(t){return String(t).replace(/<[^>]+>/g,'').replace(/\([^)]*\)/g,'').replace(/[«»„“”"]/g,'').replace(/\s*[\/|]\s*/g,', ').replace(/[–—]/g,', ').replace(/…/g,'… ').replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/^[,\s]+/,'').trim()}
function speechChunks(s){// lange Texte in Sätze teilen: Chrome bricht sonst nach ~15 s ab, und Pausen klingen natürlicher
 if(s.length<160)return[s];const parts=s.match(/[^.!?。！？]+[.!?。！？…]*\s*/g)||[s];const out=[];let cur='';for(const p of parts){if((cur+p).length>160&&cur){out.push(cur.trim());cur=p}else cur+=p}if(cur.trim())out.push(cur.trim());return out}
function speak(text,vol){try{const ss=speechSynthesis;const s=speechText(text);if(!s)return;clearTimeout(spkT);
 const busy=ss.speaking||ss.pending;if(busy)ss.cancel();if(ss.paused)ss.resume();const myId=++spkId;
 const go=(useVoice)=>{const chunks=speechChunks(s);let started=false;
  chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang=LOCALE[LT];if(useVoice&&esVoice&&!voiceBad)u.voice=esVoice;u.rate=S.rate||1;u.pitch=1;u.volume=vol==null?1:Math.max(0.15,vol);
   u.onstart=()=>{started=true};
   u.onerror=e=>{if(i===0&&useVoice&&e.error!=='interrupted'&&e.error!=='canceled'&&esVoice){badVoices.add(esVoice.name);pickVoice();ss.cancel();go(!!esVoice)}};spkU=u;ss.speak(u)});
  // manche Online-Stimmen bleiben stumm, ohne einen Fehler zu melden: dann nächstbeste Stimme nehmen
  if(useVoice&&esVoice)setTimeout(()=>{if(myId===spkId&&!started&&!ss.speaking&&esVoice){badVoices.add(esVoice.name);pickVoice();ss.cancel();go(!!esVoice)}},2500)};
 if(busy)spkT=setTimeout(()=>go(true),80);else go(true)}catch(e){}}
let speechUnlocked=false;
function wakeAudio(){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
  // iOS: einmal einen stillen Ton im Tipp-Moment abspielen, sonst bleibt Web-Audio stumm
  if(!actx._unl){const b=actx.createBuffer(1,1,22050),src=actx.createBufferSource();src.buffer=b;src.connect(actx.destination);src.start(0);actx._unl=1}}catch(e){}
 try{if(speechSynthesis.paused)speechSynthesis.resume();
  // Handys erlauben Sprachausgabe erst, nachdem sie einmal direkt beim Tippen gestartet wurde
  if(!speechUnlocked){speechUnlocked=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang=LOCALE[LT];speechSynthesis.speak(u)}}catch(e){}
 try{if(S.started){Music.start();Amb.start()}}catch(e){}}
addEventListener('pointerdown',wakeAudio,true);addEventListener('keydown',wakeAudio,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeAudio()});
let actx=null;function chime(){try{if(!actx)return;if(actx.state==='suspended')actx.resume();const t=actx.currentTime;[784,988,1319].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*0.07);g.gain.linearRampToValueAtTime(0.07,t+i*0.07+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+i*0.07+0.35);o.connect(g).connect(actx.destination);o.start(t+i*0.07);o.stop(t+i*0.07+0.4)})}catch(e){}}
function blip(ok){try{if(!actx)return;if(actx.state==='suspended')actx.resume();const t=actx.currentTime;const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.setValueAtTime(ok?660:220,t);o.frequency.linearRampToValueAtTime(ok?990:180,t+0.15);g.gain.setValueAtTime(0.07,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.3);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+0.32)}catch(e){}}
// ---------- UI-Bausteine ----------
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function toast(html,de,k){const box=$('#toasts');const d=document.createElement('div');d.className='toast';d.innerHTML=`<div>${html}</div>${de?`<small>${esc(de)}</small>`:''}`;if(k&&DICT[k]){d.classList.add('click');d.onclick=()=>openCard(null,k)}box.prepend(d);
 while(box.children.length>2)box.lastChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},4200)}
function bubble(text){const b=$('#bubble');b.textContent=text;b.style.display='block';b._t=clock3.elapsedTime+3.4}
function posBubble(){const b=$('#bubble');if(b.style.display!=='block')return;if(clock3.elapsedTime>b._t){b.style.display='none';return}tmpV.copy(player.position);tmpV.y+=2.3;tmpV.project(camera);b.style.left=((tmpV.x*0.5+0.5)*innerWidth)+'px';b.style.top=((-tmpV.y*0.5+0.5)*innerHeight)+'px'}
let fading=false;function fadeTo(fn){const f=$('#fade');fading=true;f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{f.classList.remove('on');fading=false},250)},420)}
let ovOpen=null;function showOv(html,kind){const o=$('#ov');o.querySelector('.ovb').innerHTML=html;o.classList.add('show');o.dataset.kind=kind;ovOpen=kind}
function closeOv(){$('#ov').classList.remove('show');ovOpen=null}
function showLetter(done){showOv(`<div class="paper"><div class="hand">${esc(LETTER.es).replace(/\n/g,'<br>')}${RM(LETTER.es)}</div><div class="hand-de" id="lde">${esc(LETTER.de).replace(/\n/g,'<br>')}</div><div class="row"><button class="ghost" id="ltog">${NL.toUpperCase()}</button><button class="ghost" id="lsay" aria-label="${U('listen')}">${SPK}</button><button class="go" id="lok">${U('next')}</button></div></div>`,'letter');
 $('#ltog').onclick=()=>$('#lde').classList.toggle('on');$('#lsay').onclick=()=>speak(LETTER.es);$('#lok').onclick=()=>{closeOv();done&&done()}}
function showDrawing(n,done){S.draws=S.draws||[];if(!S.draws.includes(n))S.draws.push(n);save();updateStats();const d=DRAWINGS[n];chime();
 showOv(`<div class="paper center"><div class="dl">${esc(TP('drawingN').replace('{n}',n))}</div><canvas width="300" height="220" data-draw="${n}"></canvas><h3 class="hand">${esc(d.es)}</h3>${RM(d.es)}<small>${esc(d.de)}</small><div class="row"><button class="go" id="dok">${U('next')}</button></div></div>`,'draw');
 drawAll();$('#dok').onclick=()=>{closeOv();done&&done()}}
function drawAll(){document.querySelectorAll('canvas[data-draw]').forEach(c=>sketch(c.getContext('2d'),+c.dataset.draw,c.width,c.height,(S.draws||[]).includes(+c.dataset.draw)))}
function sketch(x,n,W,H,have){x.fillStyle='#fffdf6';x.fillRect(0,0,W,H);x.lineWidth=Math.max(2,W/90);x.lineCap='round';x.lineJoin='round';x.strokeStyle='#4a3a2c';const s=Math.min(W,H)/100,cx=W/2,cy=H/2;
 if(!have){x.fillStyle='#d8cfc0';x.font=`700 ${40*s}px "Caveat", cursive`;x.textAlign='center';x.textBaseline='middle';x.fillText('?',cx,cy);return}
 x.beginPath();const P=(a,b)=>[cx+a*s,cy+b*s];const L=(pts)=>{x.beginPath();x.moveTo(...P(...pts[0]));for(const p of pts.slice(1))x.lineTo(...P(...p));x.stroke()};const A=(a,b,r,s0,s1)=>{x.beginPath();x.arc(...P(a,b),r*s,s0,s1);x.stroke()};
 if(n===1){x.beginPath();x.moveTo(...P(-45,20));x.bezierCurveTo(...P(-25,18),...P(-20,-22),...P(0,-24));x.bezierCurveTo(...P(20,-22),...P(25,18),...P(45,20));x.closePath();x.fillStyle='#b98a5a';x.fill();x.stroke()}
 if(n===2){x.strokeRect(...P(-35,-22),70*s,44*s);[-15,0,15].forEach(a=>{x.beginPath();x.arc(...P(a,0),3*s,0,7);x.fillStyle='#4a3a2c';x.fill()})}
 if(n===3){L([[0,30],[0,-2]]);x.fillStyle='#e23b52';x.beginPath();x.arc(...P(0,-10),9*s,0,7);x.fill();x.stroke();x.strokeStyle='#7aa6c8';x.beginPath();x.ellipse(...P(0,-5),18*s,26*s,0,PI,0);x.stroke();L([[-18,-5],[-18,30],[18,30],[18,-5]])}
 if(n===4){x.fillStyle='#d9c79e';x.beginPath();x.arc(...P(0,12),26*s,0,7);x.fill();x.stroke();L([[0,-14],[0,-30]]);A(0,-34,4,0,7);L([[-8,-24],[8,-24]]);x.fillStyle='#ffd23f';x.fillRect(...P(-6,-22),12*s,3*s)}
 if(n===5){x.fillStyle='#f08a3a';x.beginPath();x.moveTo(...P(-22,-20));x.lineTo(...P(-10,-2));x.lineTo(...P(0,22));x.lineTo(...P(10,-2));x.lineTo(...P(22,-20));x.lineTo(...P(8,-8));x.lineTo(...P(-8,-8));x.closePath();x.fill();x.stroke();x.fillStyle='#4a3a2c';[[-6,2],[6,2]].forEach(p=>{x.beginPath();x.arc(...P(...p),2*s,0,7);x.fill()})}
 if(n===6){x.strokeRect(...P(-20,0),40*s,24*s);L([[-22,0],[-22,-30]]);L([[22,0],[22,-30]]);L([[-26,-30],[26,-30]]);A(0,-30,4,0,7);L([[0,-26],[0,-6]]);x.strokeRect(...P(-4,-6),8*s,7*s)}
 if(n===7){x.fillStyle='#ffd23f';for(const [a,b,r] of [[-28,-12,9],[10,-24,6],[26,6,8],[-6,16,5],[-34,22,4]]){x.beginPath();for(let i=0;i<10;i++){const ang=-PI/2+i*PI/5,rr=i%2?r*0.45:r;x.lineTo(...P(a+Math.cos(ang)*rr,b+Math.sin(ang)*rr))}x.closePath();x.fill();x.stroke()}}}
// ---------- Wortkarte ----------
let cardOb=null,cardKey=null;
const TL=new Proxy({},{get:(o,k)=>U('pos.'+String(k))});
function openCard(ob,k){if(!k||!DICT[k])return;cardOb=ob;cardKey=k;seen(k);renderCard();$('#card').classList.add('show');if(S.sound)speak(DICT[k].es)}
function closeCard(){$('#card').classList.remove('show');cardOb=null}
function chapterOf(k){for(let i=0;i<STORY.length;i++)if(STORY[i].words.includes(k))return i;return -1}
function renderCard(){const k=cardKey,d=DICT[k];let h='';
 const chips=cardOb?cardOb.words.filter(x=>DICT[x]&&AV.has(x)):[];
 if(chips.length>1)h+=`<div class="chips">${chips.map(x=>`<button class="chip ${x===k?'on':''} ${stCls(x)}" data-k="${esc(x)}">${esc(DICT[x].es)}</button>`).join('')}</div>`;
 h+=`<div class="wh"><span class="ww">${artHTML(k)}${RM(d.es)}</span><button class="spk" data-say="${esc(d.es)}" aria-label="${U('listen')}">${SPK}</button></div><div class="wde">${esc(d.de)}</div>`;
 const gg=d.tg||tSplit(d.es).g;const g=d.t==='n'&&gg&&LT!=='en'?(gg==='f'?U('fem'):gg==='n'?U('neut'):U('masc')):'';h+=`<div class="meta">${TL[d.t]}${g}${LT==='es'&&d.fem?' '+U('elA'):''}</div>`;
 if(d.ex)h+=`<div class="ex"><button class="say" data-say="${esc(d.ex)}">${SPK}<span>${esc(d.ex)}${RM(d.ex)}</span></button><small>${esc(d.exde)}</small></div>`;
 const ci=chapterOf(k);const tags=[];if(ci>=0)tags.push(`<span class="tag ep">${esc(STORY[ci].num)} · ${esc(STORY[ci].t)}</span>`);else tags.push(`<span class="tag ep">${U('extraWord')}</span>`);
 if(d.caps.length)tags.push(`<span class="tag pp">${esc(TP('book'))} · ${U('chap')} ${d.caps.map(c=>ROMAN[c-1]).join(', ')}</span>`);h+=`<div class="tags">${tags.join('')}</div>`;
 const w=S.w[k];h+=`<div class="srs"><span class="dot ${stCls(k)}"></span>${!w?U('new'):learned(k)?U('learned'):U('seen')}<button class="mini" data-know="1">${U('know')}</button></div>`;
 $('#card .in').innerHTML=h}
function stCls(k){return !S.w[k]?'s0':learned(k)?'s2':'s1'}
// ---------- Dialog ----------
let dlg=null;
function startDialog(n){const s=STEP();let lines,isStep=false;if(s&&s.talk===n.npc){lines=s.lines;isStep=true}else lines=[IDLE[n.npc]||[TP('hello'),TPn('hello'),[]]];
 dlg={npc:n,i:0,lines:lines.map(l=>({p:parseLine(l[0]),de:l[1],x:l[2]||[]})),de:false,step:isStep};closeCard();$('#dialog').classList.add('show');renderLine()}
function renderLine(){const n=dlg.npc,l=dlg.lines[dlg.i];let fresh=false;l.p.forEach(s=>{if(s.k&&AV.has(s.k)&&seen(s.k,true))fresh=true});(l.x||[]).forEach(k=>{if(AV.has(k)&&seen(k,true))fresh=true});if(fresh)chime();
 $('#dlg-name').textContent=l.n||n.name;$('#dlg-text').innerHTML=l.p.map(s=>s.k&&DICT[s.k]&&AV.has(s.k)?`<button class="kw ${DICT[s.k].t}" data-k="${esc(s.k)}">${esc(s.t)}</button>`:esc(s.t)).join('')+((l.x||[]).filter(k=>DICT[k]&&AV.has(k)).length?`<span class="dlg-x">${l.x.filter(k=>DICT[k]&&AV.has(k)).map(k=>`<button class="kw ${DICT[k].t}" data-k="${esc(k)}">${esc(DICT[k].es)}</button>`).join('')}</span>`:'')+RM(l.p.map(s=>s.t).join(''));
 $('#dlg-de').textContent=l.de;$('#dlg-de').style.display=dlg.de?'block':'none';const last=dlg.i>=dlg.lines.length-1;
 $('#dlg-next').textContent=last?U('done'):U('next');$('#dlg-prog').textContent=dlg.lines.length>1?(dlg.i+1)+' / '+dlg.lines.length:'';
 if(S.sound)speak(l.p.map(s=>s.t).join(''))}
function nextLine(){if(!dlg)return;if(dlg.i<dlg.lines.length-1){dlg.i++;renderLine()}else endDialog()}
function endDialog(){if(!dlg)return;const d=dlg;dlg=null;$('#dialog').classList.remove('show');try{speechSynthesis.cancel()}catch(e){}
 if(d.after){d.after();return}
 if(d.step&&STEP()&&STEP().talk===d.npc.npc){const s=STEP();if(s.ask)openAsk(s,d.npc);else completeStep()}}
// Meinungsfrage: Antwort wählen – so kommen auch abstrakte Wörter in Ruhe dran
function openAsk(s,npc){const a=s.ask;const kws=t=>parseLine(t).map(p=>p.k&&DICT[p.k]&&AV.has(p.k)?`<b class="kw ${DICT[p.k].t}">${esc(p.t)}</b>`:esc(p.t)).join('');
 showModal(`<h2>${esc(npc.name)}</h2><p class="ask-q">${kws(a.q[0])}</p><p class="sub">${esc(a.q[1])}</p><div class="dest ask">${a.opts.map((o,i)=>`<button data-go="ans${i}"><b>${kws(o[0])}</b><span>${esc(o[1])}</span></button>`).join('')}</div><p class="sub">${U('anyAnswer')}</p>`,'ask');
 if(S.sound)speak(parseLine(a.q[0]).map(p=>p.t).join(''));
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const o=a.opts[+b.dataset.go.slice(3)];closeModal();
  let fresh=false;a.opts.forEach(x=>{parseLine(x[0]).forEach(p=>{if(p.k&&AV.has(p.k)&&seen(p.k,true))fresh=true});(x[2]||[]).forEach(k=>{if(AV.has(k)&&seen(k,true))fresh=true})});if(fresh)chime();updateStats();
  dlg={npc,i:0,lines:[{p:parseLine(o[0]),de:o[1],x:o[2]||[],n:TP('you')},{p:parseLine(a.re[0]),de:a.re[1],x:a.re[2]||[]}],de:false,step:false,after:()=>completeStep()};$('#dialog').classList.add('show');renderLine()})}
// ---------- Modal ----------
let modalOpen=null;
function showModal(html,kind){const m=$('#modal');m.querySelector('.box').innerHTML=`<button class="x" aria-label="${U('close')}">×</button>`+html;m.classList.add('show');modalOpen=kind||'1';m.querySelector('.x').onclick=closeModal}
function closeModal(){$('#modal').classList.remove('show');modalOpen=null;const q=quiz;quiz=null;if(q&&q.opt&&q.opt.after)q.opt.after()}
// ---------- Quiz (immer klein: höchstens 5) ----------
let quiz=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/[¿?¡!.,;:«»"…]/g,'').replace(/\s+/g,' ').trim();
function startQuiz(list,title,opt){list=list.filter(k=>DICT[k]);if(!list.length){toast(U('noWords'));if(opt&&opt.after)opt.after();return}
 const qs=list.slice(0,5).map(makeQ);quiz={qs,i:0,ok:0,title,opt:opt||{},wrong:[]};if(dlg)endDialog();closeCard();showModal('<div id="qz"></div>','quiz');renderQ()}
function makeQ(k){const d=DICT[k];const types=['de2es','es2de'];if(S.w[k]&&S.w[k].b>=2&&d.t!=='f'&&d.es.split(' ').length<=3)types.push('type');
 const ty=types[Math.random()*types.length|0];const q={k,ty};
 if(ty!=='type'){const pool=DICT_ORDER.filter(x=>x!==k&&DICT[x].t===d.t&&DICT[x].de!==d.de);const pref=shuffle(pool.filter(x=>AV.has(x))).concat(shuffle(pool));const o=[k];for(const x of pref){if(o.length>=4)break;if(!o.includes(x))o.push(x)}q.opts=shuffle(o)}return q}
function renderQ(){const Q=quiz.qs[quiz.i],d=DICT[Q.k];let h=`<div class="qh"><span>${esc(quiz.title)}</span><span>${quiz.i+1} / ${quiz.qs.length}</span></div><div class="qbar"><i style="width:${quiz.i/quiz.qs.length*100}%"></i></div>`;
 if(Q.ty==='de2es')h+=`<p class="qp">${U('qTo',{L:U('ln.'+LT)})}</p><div class="qw">${esc(d.de)}</div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(DICT[x].es)}${RM(DICT[x].es)}</button>`).join('')}</div>`;
 if(Q.ty==='es2de')h+=`<p class="qp">${U('qMean')}</p><div class="qw"><button class="say big" data-say="${esc(d.es)}">${SPK}<span>${esc(d.es)}${RM(d.es)}</span></button></div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(DICT[x].de)}</button>`).join('')}</div>`;
 if(Q.ty==='type')h+=`<p class="qp">${U('qWrite',{L:U('ln.'+LT)})}${d.t==='n'&&!NOART.includes(LT)?U('withArt'):''}${ROMLANGS.includes(LT)?' '+U('orRom'):''}:</p><div class="qw">${esc(d.de)}</div><form class="tin"><input id="qin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…"><button class="go">${U('check')}</button></form><div class="acc">${({es:['á','é','í','ó','ú','ñ','¿','¡'],de:['ä','ö','ü','ß'],fr:['é','è','ê','à','ç','ô','î','ù'],pt:['ã','õ','á','é','ê','ó','ç','í','ú','â'],it:['à','è','é','ì','ò','ù'],en:[],nds:['ä','ö','ü','ß'],nb:['æ','ø','å'],nl:['é','ë','ï'],pl:['ą','ć','ę','ł','ń','ó','ś','ź','ż'],tr:['ç','ğ','ı','İ','ö','ş','ü'],ja:[],zh:[],ko:[]}[LT]||[]).map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
 h+='<div id="fb"></div>';$('#qz').innerHTML=h;const inp=$('#qin');if(inp&&!isTouch)setTimeout(()=>inp.focus(),50);
 $('#qz').querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(b.dataset.a,b));const f=$('#qz form');if(f)f.onsubmit=e=>{e.preventDefault();answer($('#qin').value)};
 $('#qz').querySelectorAll('.acc button').forEach(b=>b.onclick=()=>{const i=$('#qin');const p=i.selectionStart||i.value.length;i.value=i.value.slice(0,p)+b.dataset.c+i.value.slice(p);i.focus();i.setSelectionRange(p+1,p+1)});
 if(Q.ty==='es2de'&&S.sound)speak(d.es)}
function answer(a,btn){const Q=quiz.qs[quiz.i];if(Q.done)return;Q.done=true;const d=DICT[Q.k];let ok=false,note='';
 if(Q.ty!=='type'){ok=a===Q.k;$('#qz').querySelectorAll('.opt').forEach(b=>{if(b.dataset.a===Q.k)b.classList.add('good');else if(b===btn)b.classList.add('bad');b.disabled=true})}
 else{const A=norm(a),T=norm(d.es),W=norm(tSplit(d.es).w);if(A===T)ok=true;else if(deAcc(A)===deAcc(T)){ok=true;note=U('accents')+d.es}else if(A===W||deAcc(A)===deAcc(W)){ok=true;note=U('rightArt')+d.es}else if(ROMLANGS.includes(LT)&&romKey(a)&&(romKey(a)===romKey(romOf(d.es))||romKey(a)===romKey(romOf(d.es)).replace(/n(?=[^aeiouy]|$)/g,'n'))){ok=true;note=d.es+' ('+romOf(d.es)+')'}const i=$('#qin');if(i){i.disabled=true;i.classList.add(ok?'good':'bad')}}
 grade(Q.k,ok);if(ok)quiz.ok++;else quiz.wrong.push(Q.k);blip(ok);if(S.sound)speak(d.es);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${esc(TP(ok?'great':'almost'))}</b> ${!ok?esc(U('right')+d.es+' – '+d.de):note?esc(note):''}${d.ex?`<div class="fbx">${esc(d.ex)}<small>${esc(d.exde)}</small></div>`:''}<button class="next">${quiz.i<quiz.qs.length-1?U('next'):U('done')}</button></div>`;
 $('#fb .next').onclick=nextQ;setTimeout(()=>{const n=$('#fb .next');if(n)n.focus()},30)}
function nextQ(){if(!quiz)return;quiz.i++;if(quiz.i<quiz.qs.length){renderQ();return}quiz.finished=true;const more=quiz.opt.review&&dueList().length;
 $('#qz').innerHTML=`<div class="res"><div class="big">${quiz.ok} / ${quiz.qs.length}</div><p>${quiz.ok===quiz.qs.length?esc(TP('perfect')):U('goodJob')}</p><p class="srsl">${esc(srsLine())}</p><div class="row">${more?`<button class="ghost" id="qmore">${U('more5')}</button>`:''}<button class="go" id="qclose">${U('next')}</button></div></div>`;
 $('#qclose').onclick=closeModal;if(more)$('#qmore').onclick=()=>{closeModal();startReview()};updateStats()}
function startReview(){const due=dueList();if(!due.length){showModal(`<h2>${U('allDone')}</h2><p class="sub">${U('nothingDue')}</p>`,'info');return}
 startQuiz(due.slice(0,5),TP('review'),{review:true})}
// ---------- Cuaderno ----------
let bookTab='historia',bookSearch='';
function openBook(tab){bookTab=tab||bookTab;closeCard();showModal('<div id="bk"></div>','book');renderBook()}
function renderBook(){const tabs=[['historia',TP('tab.story')],['nivel',U('tab.level')],['repaso',U('srsTab')],['diario',TP('tab.diary')],['palabras',TP('tab.words')],['pp',TP('book')],['help',U('tab.help')]];const cur=S.story?S.story.ch:0;const fin=S.story&&S.story.fin;
 let h=`<h2>${esc(TP('notebook'))}</h2><div class="btabs">${tabs.map(([k,l])=>`<button class="${k===bookTab?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="bbody">`;
 if(bookTab==='historia'){h+=`<p class="sub">${U('histText')}</p><div class="row left"><button class="mini" id="bk-cp">${U('cpTitle')}</button><button class="mini" id="bk-save">${U('saveBtn')}</button></div><div class="eps">`;
  STORY.forEach((c,i)=>{const done=fin||i<cur,now_=!fin&&i===cur,vis=i<=cur+1||fin;
   h+=`<div class="ep ${done?'done':now_?'now':'lock'}"><span class="epn">${esc(c.num)}</span><div class="ept"><b>${vis?esc(c.t):'· · ·'}</b><small>${vis?esc(c.de):U('hidden')}</small></div>${done?`<button class="mini" data-epq="${i}">${U('w5')}</button>`:now_?`<em class="stamp blue">${U('now')}</em>`:''}</div>`});h+='</div>'}
 if(bookTab==='nivel'){const G={base:[],B1:[],B2:[]};DICT_ORDER.forEach(k=>G[DICT[k].lvl||'base'].push(k));
  const row=(lab,ks,sub)=>{const s=ks.filter(k=>S.w[k]).length,l=ks.filter(learned).length;return `<div class="lv"><div class="lvh"><b>${lab}</b><span>${U('lvRow',{s,l,n:ks.length})}</span></div><div class="bar"><i class="s1" style="width:${s/ks.length*100}%"></i><i class="s2" style="width:${l/ks.length*100}%"></i></div><small>${sub}</small></div>`};
  const lb=G.B1.concat(G.B2).filter(k=>S.w[k]).length,lB=G.B1.concat(G.B2).filter(learned).length,la=G.base.filter(learned).length;const est=Math.round((1500+la*0.4+lB)/10)*10;
  h+=`<p class="sub">${U('lvIntro')}</p>
  ${row(U('lvBase',{B:esc(TP('book'))}),G.base,U('lvBaseSub'))}${row('B1',G.B1,U('lvB1Sub'))}${row('B2',G.B2,U('lvB2Sub'))}
  <div class="est"><div class="lvh"><b>${U('est')}</b><span>${U('goalB2')}</span></div><div class="big">≈ ${est.toLocaleString(LOCALE[NL])}</div><div class="bar"><i class="s2" style="width:${Math.min(100,est/4500*100)}%"></i></div>
  <small>${U('estText',{b:lB,left:Math.max(0,4000-est).toLocaleString(LOCALE[NL])})}</small></div>`}
 if(bookTab==='repaso'){const ks=Object.keys(S.w).filter(k=>DICT[k]);const c=[0,0,0,0];ks.forEach(k=>{const b=S.w[k].b;c[b>=6?3:b>=4?2:b>=2?1:0]++});
  const due=dueList().length,tom=ks.filter(k=>S.w[k].d>now()&&S.w[k].d<=now()+24*3600e3).length,a=S.act||{};
  const days=[];for(let i=13;i>=0;i--){const d=new Date(now());d.setHours(12,0,0,0);d.setDate(d.getDate()-i);days.push([a[dayKey(+d)]||0,d])}const mx=Math.max(DAYGOAL,...days.map(x=>x[0]));
  const COL=['#f6d36a','#f3a25b','var(--leaf)','#4a8fd8'],tot=Math.max(1,ks.length);let x0=0;
  const hard=ks.filter(k=>S.w[k].x>=2&&S.w[k].b<4).sort((p,q)=>S.w[q].x-S.w[p].x).slice(0,12);
  h+=`<p class="sub">${U('srsIntro')}</p><div class="srs-top"><div><b>🔥 ${streak()}</b><small>${U('streakL')}</small></div><div><b>${todayN()} / ${DAYGOAL}</b><small>${U('todayL')}</small></div><div><b>${due}</b><small>${U('dueL')}</small></div></div>
  <div class="row left"><button class="mini" id="bk-rev" ${due?'':'disabled'}>${U('dailyT')}</button></div>
  <div class="lv"><div class="lvh"><b>${U('last14')}</b><span>${U('dueTom',{n:tom})}</span></div><div class="days">${days.map(([n,d],i)=>`<i class="${n?'':'z'} ${i===13?'t':''}" style="height:${Math.max(4,n/mx*100)}%" title="${d.toLocaleDateString(LOCALE[NL])}: ${n}"></i>`).join('')}</div></div>
  <div class="lv"><div class="lvh"><b>${U('boxesT')}</b><span>${ks.length}</span></div><div class="bar">${c.map((n,i)=>{const w=n/tot*100;const r=`<i style="left:${x0}%;width:${w}%;background:${COL[i]};border-radius:0"></i>`;x0+=w;return r}).join('')}</div>
  <div class="bxl">${c.map((n,i)=>`<span><i style="background:${COL[i]}"></i>${U('bx'+i)} ${n}</span>`).join('')}</div></div>
  ${hard.length?`<div class="lv"><div class="lvh"><b>${U('hard')}</b><button class="mini" id="bk-hard">${U('hardBtn')}</button></div><div class="hardw">${hard.map(k=>`<span>${esc(DICT[k].es)}</span>`).join('')}</div></div>`:''}`;
  setTimeout(()=>{const r=$('#bk-rev');if(r)r.onclick=()=>{closeModal();startReview()};const hb=$('#bk-hard');if(hb)hb.onclick=()=>{closeModal();startQuiz(shuffle(hard.slice()).slice(0,5),U('hard'))}},0)}
 if(bookTab==='diario'){h+=`<div class="draws">${[1,2,3,4,5,6,7].map(i=>`<figure><canvas width="150" height="110" data-draw="${i}"></canvas><figcaption>${(S.draws||[]).includes(i)?esc(DRAWINGS[i].es):'?'}</figcaption></figure>`).join('')}</div>`;
  const done=STORY.filter((c,i)=>fin||i<cur);if(!done.length)h+=`<p class="sub">${U('diaryEmpty')}</p>`;
  done.forEach((c,i)=>{h+=`<div class="page"><div class="dl">${esc(c.num)} · ${esc(c.t)}</div><p class="hand">${diaryHTML(c)}</p><details><summary>${esc(LNAME[NL])}</summary><p>${esc(c.diary[1])}</p></details></div>`})}
 if(bookTab==='palabras'){h+=`<div class="frow"><input id="bsearch" placeholder="${U('search')}" value="${esc(bookSearch)}"></div>`;const q=norm(bookSearch);
  const match=k=>!q||deAcc(norm(DICT[k].es)).includes(deAcc(q))||deAcc(norm(DICT[k].de)).includes(deAcc(q));
  STORY.forEach((c,i)=>{if(!(fin||i<=cur))return;const ws=c.words.filter(match);if(!ws.length)return;h+=`<h3>${esc(c.num)} · ${esc(c.t)}</h3><div class="wl">${ws.map(rowW).join('')}</div>`});
  const extra=Object.keys(S.w).filter(k=>DICT[k]&&chapterOf(k)<0&&match(k));if(extra.length)h+=`<h3>${U('extraWords')}</h3><div class="wl">${extra.map(rowW).join('')}</div>`}
 if(bookTab==='pp'){const pS=PKEYS.filter(k=>S.w[k]).length;h+=`<p class="sub">${U('ppText')}</p><div class="ppsum">${U('ppSum',{a:pS,b:PKEYS.length})}</div>`;
  CHAPTERS.forEach((c,i)=>{const ws=PKEYS.filter(k=>DICT[k].caps.includes(i+1));if(!ws.length)return;const got=ws.filter(k=>S.w[k]);const pct=got.length/ws.length;
   h+=`<details class="ch"><summary><span class="rn">${ROMAN[i]}</span><b>${esc(c)}</b><span class="cnt">${got.length}/${ws.length}</span>${pct>=0.8?`<em class="stamp">${U('ready')}</em>`:''}<span class="bar sm"><i class="s2" style="width:${pct*100}%"></i></span></summary><div class="chips">${got.map(k=>`<button class="chip ${stCls(k)}" data-k="${esc(k)}">${esc(DICT[k].es)}</button>`).join('')}${ws.length>got.length?`<span class="more">${U('toFind',{n:ws.length-got.length})}</span>`:''}</div></details>`})}
 if(bookTab==='help'){h+=`<div class="help">${U('helpHtml')}<h3>${U('langTitle')}</h3><p>${U('langText')}</p><div class="row left">${langPick('b')}</div><h3>${U('saveTitle')}</h3><p>${U('saveHere')}</p><button class="mini danger" id="reset">${U('reset')}</button></div>`}
 h+='</div>';$('#bk').innerHTML=h;drawAll();
 $('#bk').querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{bookTab=b.dataset.tab;renderBook()});
 const si=$('#bsearch');if(si)si.oninput=()=>{bookSearch=si.value;const p=si.selectionStart;renderBook();const n=$('#bsearch');n.focus();n.setSelectionRange(p,p)};
 $('#bk').querySelectorAll('[data-epq]').forEach(b=>b.onclick=()=>{const c=STORY[+b.dataset.epq];startQuiz(shuffle(c.words.slice()),TP('review')+' · '+c.t)});
 if($('#bk-cp'))$('#bk-cp').onclick=openCheckpoints;if($('#bk-save'))$('#bk-save').onclick=openSaveModal;bindLangPick('b');const rs=$('#reset');if(rs)rs.onclick=()=>{if(rs.dataset.sure){try{localStorage.removeItem(SKEY)}catch(e){}location.reload()}else{rs.dataset.sure=1;rs.textContent=U('resetSure')}}}
function rowW(k){return `<button class="wr" data-k="${esc(k)}"><span class="dot ${stCls(k)}"></span><span class="es">${S.w[k]?artHTML(k)+RM(DICT[k].es):'· · ·'}</span><span class="de">${esc(DICT[k].de)}</span>${DICT[k].caps.length?'<em>P</em>':''}</button>`}
// ---------- Start / Figur ----------
const SW={skin:[0xffe0c8,0xffd9b8,0xe8b88f,0xc48a5a,0x8d5a3b,0xf6f0ea,0xf08a3a,0xb8bcc6],hair:[0x2a2230,0x6b4a32,0xc8803a,0xf0c75a,0xe8584a,0x8a5ad6,0xffffff,0x5ab0ea],shirt:[0x7cc6f0,0xff9fc9,0x8fd36a,0xffd54f,0xffffff,0xa97fdb,0xec5b5b,0x3d3d4c],pants:[0x4f6fa8,0x3d3d4c,0x8a6a44,0x5fb062,0xff9fc9,0xffffff]};
const EARS=['none','blackcat','cat','rabbit','bear','dog','mouse','fox'].map(k=>[k,U('ear.'+k)]);
function langPick(p){const o=(L,sel)=>L.map(l=>`<option value="${l}" ${l===sel?'selected':''}>${LNAME[l]}${LANGS.includes(l)?'':' – '+esc(U('ln.'+l))}</option>`).join('');return `<label class="lsel"><span>${U('iSpeak')}</span><select id="${p}-ln">${o(LANGS,NL)}</select></label><label class="lsel"><span>${U('iLearn')}</span><select id="${p}-lt">${o(TLANGS,LT)}</select></label>`}
function bindLangPick(p){const a=$('#'+p+'-ln'),b=$('#'+p+'-lt');if(!a)return;const ch=()=>{let n=a.value,t=b.value;if(n===t){t=TLANGS.find(x=>x!==n&&x!==LT)||TLANGS.find(x=>x!==n);b.value=t}setLangs(n,t)};a.onchange=ch;b.onchange=ch}
function renderStart(){const L=lookOf();const sw=(k,lab)=>`<div class="sw"><span>${lab}</span><div>${SW[k].map(c=>`<button class="c ${L[k]===c?'on':''}" data-sw="${k}" data-c="${c}" style="background:#${c.toString(16).padStart(6,'0')}" aria-label="${lab}"></button>`).join('')}</div></div>`;
 $('#start .cr').innerHTML=`<div class="lrow">${langPick('s')}</div>${L.ears==='blackcat'?'':sw('skin',U('skin'))+sw('hair',U('hair'))+sw('shirt',U('shirt'))+sw('pants',U('pants'))}<div class="sw"><span>${U('ears')}</span><div class="ears">${EARS.map(([k,l])=>`<button class="e ${L.ears===k?'on':''}" data-ear="${k}">${l}</button>`).join('')}</div></div><label class="tg"><input type="checkbox" id="scarf" ${L.scarf?'checked':''}> ${U('scarf')}</label>`;bindLangPick('s');
 const has=!!S.story;$('#go').textContent=has?U('continue'):TP('begin');$('#newgame').style.display=has?'block':'none';
 if(has)$('#go-sub').textContent=S.story.fin?U('freeExplore'):`${CH().num} · ${CH().t}`+(STEP()?` – ${U('goalOf',{a:S.story.step+1,b:CH().steps.length})}: ${STEP().es}`:'');else $('#go-sub').textContent='';$('#b-cp').style.display=has?'':'none';
 if(has&&Object.keys(S.w).length&&!S.story.needStart){const due=dueList().length;const d=document.createElement('div');d.className='srsl';d.innerHTML=`${esc(srsLine())} · ${esc(U('dueNow',{n:due}))}${due?` <button class="linkbtn inl" id="s-rev">${U('dailyT')}</button>`:''}`;$('#go-sub').appendChild(d);
  const sr=$('#s-rev');if(sr)sr.onclick=()=>{beginPlay();setTimeout(()=>{if(!modalOpen)startReview()},700)}}
 $('#start').querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const L=lookOf();L[b.dataset.sw]=+b.dataset.c;S.look=L;rebuildPlayer();renderStart();save()});
 $('#start').querySelectorAll('[data-ear]').forEach(b=>b.onclick=()=>{const L=lookOf();L.ears=b.dataset.ear;L.tail=b.dataset.ear==='fox'?'fox':b.dataset.ear==='cat'?'cat':b.dataset.ear==='blackcat'?'blackcat':null;S.look=L;rebuildPlayer();renderStart();save()});
 $('#scarf').onchange=e=>{const L=lookOf();L.scarf=e.target.checked?0xffd23f:null;S.look=L;rebuildPlayer();save()}}
const isTouch=matchMedia('(pointer: coarse)').matches;
function beginPlay(){if(S.story&&S.story.max==null)S.story.max=S.story.ch;if(S.story&&S.story.needStart){delete S.story.needStart;save();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice();S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');camSnap=true;startChapter();updateStats();return}try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice();S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');camSnap=true;
 if(!S.story){S.story={ch:0,step:0,max:0,v:CL_ON?5:4};S.draws=[];save();startChapter()}else{computeAvail();refreshTargets();resumeSpot();renderObjective();if(CH().time!=null&&!S.story.fin)S.time=CH().time*60;toast(U('goal')+esc(STEP()?STEP().es:TP('exploreT'))+(STEP()?RM(STEP().es):''),STEP()?STEP().de:'')}updateStats()}
function bindUI(){if(S.story)computeAvail();renderStart();updateStats();
 $('#pts').innerHTML=U('pts',{n:STORY.length}).replace('<li>2 ',CL_ON?'<li>3 ':'<li>2 ');applyTemplateText();
 $('#go').onclick=beginPlay;$('#b-cp').onclick=openCheckpoints;$('#b-save').onclick=openSaveModal;$('#newgame').onclick=()=>{if($('#newgame').dataset.sure){S.story=null;S.w={};S.draws=[];S.pos=null;save();const p=STORY[0].start;teleport(p[0],p[1],p[2]);beginPlay()}else{$('#newgame').dataset.sure=1;$('#newgame').textContent=U('newSure')}};
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=true;if(!S.started)return;
  if(e.code==='Escape'){if(modalOpen)closeModal();else if(dlg)endDialog();else closeCard();return}
  if(ovOpen){if(e.code==='Enter'||e.code==='KeyE'){const b=$('#ov .go');if(b){b.click();e.preventDefault()}}return}
  if(modalOpen){if(e.code==='Enter'){const n=$('#fb .next');if(n){n.click();e.preventDefault()}}return}
  if(e.code==='KeyE'||e.code==='Enter'){e.preventDefault();if(dlg)nextLine();else if(cardOb&&cardOb===focus&&$('#card').classList.contains('show'))closeCard();else if(focus)interact(focus);else if(curReg.id==='bus'&&busPending)openBusMenu();return}
  if(e.code==='Space'){e.preventDefault();if(dlg){nextLine();return}if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}}
  if(e.code==='KeyB')openBook();if(e.code==='KeyR')startReview();if(e.code==='KeyM')toggleSound()});
 addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
 setInterval(()=>{if(!S.started||uiBlock())return;if(keys.KeyZ)S.yaw+=0.05;if(keys.KeyX)S.yaw-=0.05},16);
 setInterval(()=>{if(S.started&&player){S.pos=[player.position.x,player.position.z,player.userData.head||0];save()}},5000);
 // Zeiger: Finger ziehen = Joystick genau dort, wo der Finger aufsetzt; zweiter Finger oder Maus ziehen = Kamera drehen; kurz tippen = Ding benutzen
 const cv=renderer.domElement;cv.style.touchAction='none';const ptrs=new Map();let joyP=null;const jb=$('#joy'),jk=$('#joy i');
 cv.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x0:e.clientX,y0:e.clientY,t0:performance.now(),yaw0:S.yaw,type:e.pointerType,moved:false});try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x0,dy=e.clientY-p.y0;
  if(!p.moved&&Math.hypot(dx,dy)>10){p.moved=true;if(p.type!=='mouse'&&joyP==null&&!uiBlock()){joyP=e.pointerId;p.joy=true;jb.style.left=p.x0+'px';jb.style.top=p.y0+'px';jb.classList.add('on');autoWalk=null}}
  if(p.joy){const R=62;let jx=dx/R,jy=dy/R;const l=Math.hypot(jx,jy);if(l>1){jx/=l;jy/=l}joy={x:jx,y:jy,on:true};jk.style.transform=`translate(${jx*36}px,${jy*36}px)`}
  else if(p.moved)S.yaw=p.yaw0-dx*0.006});
 const ptrUp=e=>{const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);
  if(p.joy){joyP=null;joy={x:0,y:0,on:false};jk.style.transform='';jb.classList.remove('on')}
  else if(!p.moved&&e.type==='pointerup'&&performance.now()-p.t0<500)tapWorld(e.clientX,e.clientY)};
 addEventListener('pointerup',ptrUp);addEventListener('pointercancel',ptrUp);
 cv.addEventListener('wheel',e=>{camDist=Math.max(5,Math.min(20,(camDist||12)+e.deltaY*0.01));e.preventDefault()},{passive:false});
 $('#btnJ').onclick=()=>{if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}};
 $('#b-menu').onclick=()=>$('#tr').classList.toggle('open');$('#tr').addEventListener('click',e=>{if(e.target.closest('.rb')&&!e.target.closest('#b-menu'))$('#tr').classList.remove('open')});$('#b-mus').onclick=toggleMusic;renderMusicBtn();$('#b-lang').onclick=openLangModal;
 $('#b-book').onclick=()=>openBook();$('#b-rev').onclick=startReview;$('#b-snd').onclick=toggleSound;$('#b-help').onclick=()=>openBook('help');$('#obj').onclick=()=>openBook('historia');
 $('#dlg-next').onclick=nextLine;$('#dlg-detog').onclick=()=>{dlg.de=!dlg.de;$('#dlg-de').style.display=dlg.de?'block':'none'};$('#dlg-say').onclick=()=>{const l=dlg.lines[dlg.i];speak(l.p.map(s=>s.t).join(''))};
 document.body.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t){const k=t.dataset.k;if(!DICT[k])return;if(t.classList.contains('chip')&&t.closest('#card')){cardKey=k;seen(k);renderCard();if(S.sound)speak(DICT[k].es);return}
   if(t.classList.contains('wr')&&!S.w[k])return;openCard(null,k);return}
  const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}
  if(e.target.closest('[data-know]')){const k=cardKey;const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});w.b=Math.max(w.b,3);w.d=now()+INT[3];save();updateStats();renderCard()}});
 $('#card .x').onclick=closeCard;if(isTouch)document.body.classList.add('touch');if(RTL.includes(LT))document.body.classList.add('rtlT');const nar=()=>document.body.classList.toggle('narrow',innerWidth<700);nar();addEventListener('resize',nar);renderSoundBtn()}
function toggleSound(){S.sound=!S.sound;save();renderSoundBtn();if(!S.sound)try{speechSynthesis.cancel()}catch(e){}}
function renderSoundBtn(){$('#b-snd').classList.toggle('off',!S.sound);$('#b-snd').setAttribute('aria-label',S.sound?U('soundOff'):U('soundOn'))}
// ---------- Datenprüfung ----------
function validate(){const miss=[];const kOK=k=>DICT[k];
 STORY.forEach((c,i)=>{c.words.forEach(k=>{if(!kOK(k))miss.push(c.id+' word '+k)});c.steps.forEach((s,j)=>{
  if(s.f){if(!OBJS.some(o=>o.words.includes(s.f)))miss.push(c.id+' step'+j+' no obj '+s.f);if(!kOK(s.f))miss.push(c.id+' f '+s.f)}
  if(s.talk&&!NPCS.some(n=>n.npc===s.talk))miss.push(c.id+' npc '+s.talk);
  if(s.lines)s.lines.forEach(l=>parseLine(l[0]).forEach(p=>{if(p.k&&!kOK(p.k))miss.push(c.id+' line '+p.k)}));
  if(s.go&&!REGIONS.some(r=>r.id===s.go))miss.push(c.id+' go '+s.go);
  if(s.ask)[s.ask.q].concat(s.ask.opts,[s.ask.re]).forEach(l=>parseLine(l[0]).forEach(p=>{if(p.k&&!kOK(p.k))miss.push(c.id+' ask '+p.k)}));
  if(s.at){if(s.at[0]==='#'?!OBJS.some(o=>o.o.tag===s.at.slice(1)):!OBJS.some(o=>o.words.includes(s.at)))miss.push(c.id+' at '+s.at)}})});
 const core=new Set();STORY.forEach(c=>c.words.forEach(k=>core.add(k)));
 return {missing:miss,core:core.size,chapters:STORY.length,objs:OBJS.length}}
// Spielstand aus einem Link (…#s=PE2-…) übernehmen
function linkSave(){const h=location.hash;if(!/^#s=PE2-/.test(h))return;let d;try{d=decodeSave(decodeURIComponent(h.slice(3)))}catch(e){history.replaceState(null,'',location.href.split('#')[0]);return}
 showModal(`<h2>${U('linkFound')}</h2><p class="sub">${d.story?esc(STORY[Math.min(d.story.ch,STORY.length-1)].t):U('start0')} · ${Object.keys(d.w).length} ${U('words')} · ${(d.draws||[]).length} / 7 ${U('drawings')}</p><p class="sub">${U('linkAsk')}</p><div class="row"><button class="ghost" id="lk-no">${U('linkNo')}</button><button class="go" id="lk-yes">${U('linkYes')}</button></div>`,'save');
 const clear=()=>history.replaceState(null,'',location.href.split('#')[0]);
 $('#lk-no').onclick=()=>{clear();closeModal()};
 $('#lk-yes').onclick=()=>{clear();const lt=d.lt||LT;delete d.lt;const st=Object.assign({},S,d,{started:false});
  try{localStorage.setItem(lt==='es'?'pueblo-estrella-v2':'pueblo-estrella-v2-'+lt,JSON.stringify(st));if(lt!==LT)localStorage.setItem(LKEY,JSON.stringify({n:NL===lt?(lt==='es'?'de':'es'):NL,t:lt}))}catch(e){}location.reload()}}
function boot(){try{init();window.__ok=validate();$('#loading').remove();linkSave()}catch(e){console.error(e);$('#loading').textContent=U('loadErr')+': '+e.message}}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);

// Feste Texte im HTML in die Muttersprache bringen
function applyTemplateText(){document.documentElement.lang=NL;document.querySelectorAll('[data-u]').forEach(e=>{e.textContent=U(e.dataset.u)});document.querySelectorAll('[data-ua]').forEach(e=>{const v=U(e.dataset.ua);e.setAttribute('aria-label',v);e.setAttribute('title',v)});
 const tg=document.querySelector('#start .tag');if(tg)tg.innerHTML=U('tagline',{B:'<i>'+esc(TP('book'))+'</i>',L:U('ln.'+LT)});const j=$('#btnJ');if(j){j.title=TP('jump');j.setAttribute('aria-label',TP('jump'))}$('#dlg-detog').textContent=NL.toUpperCase()}

// Sicherheitsnetz gegen Hänger: Episode abgeschlossen, aber kein Fenster offen -> Abschlussfenster wieder zeigen
setInterval(()=>{if(!S.started||!S.story||S.story.fin||doneDue||STEP()||ovOpen||modalOpen||dlg||fading)return;doneDue=true;setTimeout(chapterDone,300)},1500);

// ---------- Hintergrundmusik: ruhige Gitarren-Arpeggios im andalusischen Stil, live erzeugt ----------
const Music=(()=>{let master=null,timer=0,next=0,step=0,on=false;const SEQS={
 day:{bpm:84,ch:[[57,64,69,72,76],[55,62,67,71,74],[53,60,65,69,72],[52,59,64,68,71]]},          // Am G F E
 city:{bpm:92,ch:[[60,64,67,72,76],[57,64,69,72,76],[53,60,65,69,72],[55,62,67,71,74]]},        // C Am F G
 night:{bpm:66,ch:[[57,64,69,72,76],[53,60,65,69,72],[50,57,62,65,69],[52,59,64,68,71]]},      // Am F Dm E
 sea:{bpm:76,ch:[[60,67,72,76,79],[65,72,77,81,84],[62,69,74,77,81],[67,74,79,83,86]]},          // C F Dm G
 space:{bpm:58,ch:[[60,67,71,76,79],[65,72,76,81,84],[57,64,69,72,79],[62,69,72,77,81]]}};      // Cmaj7 Fmaj7 Am7 Dm7
 const pat=[0,2,1,3,2,4,3,2];
 function mood(){const r=curReg||{};if(r.disc||r.env==='space')return 'space';if((r.id==='costa'||r.id==='valpo')&&!(typeof isNight==='function'&&isNight()))return 'sea';if((typeof isNight==='function'&&isNight()))return 'night';if(/^s2|ciudad|piso|metro/.test((CH()&&CH().id)||'')||r.city)return 'city';return 'day'}
 function hz(m){return 440*Math.pow(2,(m-69)/12)}
 function pluck(m,t,v){const o=actx.createOscillator(),o2=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();
  o.type='triangle';o2.type='sine';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2.003;f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(700,t+0.9);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
  o.connect(f);o2.connect(f);f.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.7)}
 function tick(){if(!on||!actx)return;const sq=SEQS[mood()];const dur=60/sq.bpm/2;
  // beim Vorlesen leiser
  try{master.gain.setTargetAtTime(speechSynthesis.speaking?0.035:0.09,actx.currentTime,0.25)}catch(e){}
  while(next<actx.currentTime+0.35){const bar=Math.floor(step/8)%sq.ch.length,ch=sq.ch[bar],i=step%8;
   if(i===0)pluck(ch[0]-12,next,0.5);pluck(ch[pat[i]],next,i%2?0.22:0.3);if(i===4&&step%16===4)pluck(ch[4]+12,next+dur*0.5,0.12);
   next+=dur*(i%2?0.94:1.06);step++}}
 return{start(){if(on||!S.music||!actx)return;on=true;if(!master){master=actx.createGain();master.gain.value=0;master.connect(actx.destination)}
   master.gain.setTargetAtTime(0.09,actx.currentTime,1.2);next=actx.currentTime+0.1;timer=setInterval(tick,120)},
  stop(){if(!on)return;on=false;clearInterval(timer);try{master.gain.setTargetAtTime(0,actx.currentTime,0.3)}catch(e){}},
  get on(){return on}}})();
// ---------- Geräusche je Ort: Vögel, Meer, Wind, Stadt, Menschen, Grillen, Zug – und Schritte ----------
const Amb=(()=>{let on=false,master=null,timer=0,cur='',grp=null,wb=null,bb=null,clackT=0;
 const SC={country:{wind:[0.018,700],ev:{bird:0.16}},night:{wind:[0.01,500],ev:{cricket:0.4}},sea:{waves:0.11,wind:[0.012,1100],ev:{gull:0.035}},
  mount:{wind:[0.05,420],ev:{bird:0.02}},desert:{wind:[0.035,900]},dnight:{wind:[0.02,600],ev:{cricket:0.25}},feria:{crowd:0.05,ev:{clap:0.02}},
  city:{hum:0.06,ev:{horn:0.012}},citynight:{hum:0.035,ev:{cricket:0.08}},crowd:{crowd:0.045},metro:{rumble:0.07},room:{hum:0.008},
  bus:{rumble:0.06},train:{rumble:0.07,clack:1},space:{drone:0.03}};
 function buf(brown){if(brown&&bb)return bb;if(!brown&&wb)return wb;const n=actx.sampleRate*3,b=actx.createBuffer(1,n,actx.sampleRate),d=b.getChannelData(0);let l=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+0.02*w)/1.02;d[i]=l*3.5}else d[i]=w*0.6}
  // weicher Übergang am Schleifenende
  for(let i=0;i<2000;i++){const k=i/2000;d[n-2000+i]=d[n-2000+i]*(1-k)+d[i]*k}if(brown)bb=b;else wb=b;return b}
 function noise(brown,dest){const s=actx.createBufferSource();s.buffer=buf(brown);s.loop=true;s.loopStart=0.05;s.loopEnd=s.buffer.duration-0.05;s.start(actx.currentTime,Math.random()*2);s.connect(dest);return s}
 function filt(type,f,q){const x=actx.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q||0.7;return x}
 function gain(v,dest){const g=actx.createGain();g.gain.value=v;if(dest)g.connect(dest);return g}
 function lfo(param,rate,depth){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(param);o.start();return o}
 function build(key){const sc=SC[key]||{};const G=gain(0,master);const src=[];G.mod=[];
  if(sc.wind){const g=gain(sc.wind[0],G),f=filt('bandpass',sc.wind[1],0.6);f.connect(g);src.push(noise(false,f));G.mod.push(()=>{const t=actx.currentTime;g.gain.setTargetAtTime(sc.wind[0]*(0.45+Math.random()*1.1),t,1.2);f.frequency.setTargetAtTime(sc.wind[1]*(0.7+Math.random()*0.7),t,1.5)})}
  if(sc.waves){const g=gain(sc.waves*0.55,G),f=filt('lowpass',700);f.connect(g);src.push(noise(true,f));src.push(lfo(g.gain,0.12,sc.waves*0.5));src.push(lfo(f.frequency,0.12,420))}
  if(sc.crowd){const g=gain(sc.crowd,G),f=filt('bandpass',520,1.3),f2=filt('bandpass',1150,2);f.connect(g);f2.connect(g);src.push(noise(false,f));src.push(noise(false,f2));
   G.mod.push(()=>g.gain.setTargetAtTime(sc.crowd*(0.6+Math.random()*0.8),actx.currentTime,0.15))}
  if(sc.hum){const g=gain(sc.hum,G),f=filt('lowpass',380);f.connect(g);src.push(noise(true,f));G.mod.push(()=>g.gain.setTargetAtTime(sc.hum*(0.7+Math.random()*0.6),actx.currentTime,0.8))}
  if(sc.rumble){const g=gain(sc.rumble,G),f=filt('lowpass',180);f.connect(g);src.push(noise(true,f));src.push(lfo(g.gain,0.7,sc.rumble*0.25))}
  if(sc.drone){const g=gain(sc.drone,G);[55,82.4,110.3].forEach((fr,i)=>{const o=actx.createOscillator();o.type='sine';o.frequency.value=fr;o.connect(g);o.start();src.push(o);src.push(lfo(o.frequency,0.05+i*0.03,0.6))})}
  G.src=src;G.sc=sc;G.gain.setTargetAtTime(1,actx.currentTime,1.2);return G}
 function drop(G){if(!G)return;const t=actx.currentTime;G.gain.setTargetAtTime(0,t,0.8);setTimeout(()=>{G.src.forEach(s=>{try{s.stop()}catch(e){}});try{G.disconnect()}catch(e){}},4000)}
 function tone(type,f0,f1,t,dur,v,dest,fq){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(0.02,dur/4));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  if(fq){const f=filt('bandpass',fq,3);o.connect(f);f.connect(g)}else o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+0.05)}
 function burst(t,dur,v,f,type,dest){const s=actx.createBufferSource();s.buffer=buf(false);const x=filt(type||'lowpass',f,1),g=actx.createGain();
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(x);x.connect(g);g.connect(dest||master);s.start(t,Math.random()*2);s.stop(t+dur+0.02)}
 const EV={
  bird(d){const t=actx.currentTime,n=2+(Math.random()*4|0),b=2200+Math.random()*1800;for(let i=0;i<n;i++)tone('sine',b*(0.9+Math.random()*0.2),b*(1.2+Math.random()*0.5),t+i*0.11,0.07,0.035,d)},
  gull(d){const t=actx.currentTime;for(let i=0;i<2+(Math.random()*2|0);i++)tone('sawtooth',1300,750,t+i*0.42,0.34,0.03,d,1400)},
  cricket(d){const t=actx.currentTime,f=4300+Math.random()*600;for(let i=0;i<3;i++)tone('sine',f,f,t+i*0.045,0.03,0.012,d)},
  horn(d){const t=actx.currentTime;tone('square',415,415,t,0.22,0.008,d,900);tone('square',523,523,t,0.22,0.006,d,900)},
  clap(d){const t=actx.currentTime;for(let i=0;i<4+(Math.random()*4|0);i++)burst(t+i*0.19+Math.random()*0.02,0.05,0.05,1800,'bandpass',d)}};
 function key(){const r=curReg||{};const n=typeof isNight==='function'&&isNight();
  if(r.env==='space')return 'space';if(r.id==='tren')return 'train';if(r.id==='bus')return 'bus';
  if(r.env==='in')return r.id==='bar'?'crowd':r.id==='metro'?'metro':'room';
  if(r.id==='costa'||r.id==='valpo')return 'sea';if(r.id==='montana')return 'mount';if(r.id==='desierto')return n?'dnight':'desert';if(r.id==='feria')return 'feria';
  if(r.city||r.id==='ciudad')return n?'citynight':'city';return n?'night':'country'}
 function tick(){if(!on||!actx)return;try{master.gain.setTargetAtTime(speechSynthesis.speaking?0.45:1,actx.currentTime,0.25)}catch(e){}
  const k=key();if(k!==cur){drop(grp);cur=k;grp=build(k)}const sc=grp.sc;
  if(Math.random()<0.25)grp.mod.forEach(f=>f());
  if(sc.ev)for(const e in sc.ev)if(Math.random()<sc.ev[e]*0.25)EV[e](grp);
  if(sc.clack&&actx.currentTime>clackT){const t=actx.currentTime;burst(t,0.06,0.07,500,'lowpass',grp);burst(t+0.16,0.06,0.06,500,'lowpass',grp);clackT=t+1.3}}
 return{start(){if(on||!S.music||!actx)return;on=true;if(!master){master=actx.createGain();master.gain.value=1;master.connect(actx.destination)}cur='';timer=setInterval(tick,250)},
  stop(){if(!on)return;on=false;clearInterval(timer);drop(grp);grp=null;cur=''},
  // Schritte: Untergrund je Ort
  step(){if(!on||!actx)return;const r=curReg||{},t=actx.currentTime;const v=0.05+Math.random()*0.02;
   if(r.env==='desert'||r.id==='costa'||r.id==='feria')burst(t,0.09,v*0.9,900,'lowpass');
   else if(r.env==='in'||r.env==='bus')burst(t,0.05,v*0.8,1700,'bandpass');
   else if(r.env==='space')burst(t,0.07,v*0.5,600,'lowpass');
   else if(r.id==='pueblo'||r.id==='ciudad')burst(t,0.05,v,2300,'bandpass');
   else burst(t,0.08,v*0.8,1300,'lowpass')},
  get key(){return cur}}})();
if(S.music==null)S.music=true;
function toggleMusic(){S.music=!S.music;save();if(S.music){wakeAudio();Music.start();Amb.start()}else{Music.stop();Amb.stop()}renderMusicBtn()}
function renderMusicBtn(){const b=$('#b-mus');if(b){b.classList.toggle('off',!S.music);b.setAttribute('aria-label',U(S.music?'musicOff':'musicOn'))}}

function voiceBox(){const vs=voicesFor();const cur=esVoice&&esVoice.name;const want=(S.voice||{})[LT]||'';
 return `<div class="vbox"><h3>${U('voiceT')}</h3><div class="vrow"><select id="vsel"><option value="">${U('voiceAuto')}${cur&&!want?' – '+esc(cur):''}</option>${vs.map(v=>`<option value="${esc(v.name)}" ${v.name===want?'selected':''}>${esc(v.name)}${voiceScore(v)>=40?' ★':''}</option>`).join('')}</select><button class="chipb" id="vtest">▶ ${U('voiceTest')}</button></div>
 <div class="vrow"><span>${U('speed')}</span>${[[0.85,'slow'],[1,'normalSp']].map(([r,k])=>`<button class="chipb ${(S.rate||1)===r?'on':''}" data-rate="${r}">${U(k)}</button>`).join('')}</div>
 <p class="lhint">${vs.some(v=>voiceScore(v)>=40)?U('voiceGood'):U('voiceHint')}</p></div>`}
function bindVoiceBox(){const sel=$('#vsel');if(!sel)return;sel.onchange=()=>{S.voice=S.voice||{};S.voice[LT]=sel.value;badVoices.clear();pickVoice();save();speak(STEP()?STEP().es:TP('hello'))};
 $('#vtest').onclick=()=>{wakeAudio();speak(STEP()?STEP().es:TP('hello'))};
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{S.rate=+b.dataset.rate;save();document.querySelectorAll('[data-rate]').forEach(x=>x.classList.toggle('on',x===b));speak(STEP()?STEP().es:TP('hello'))})}
function openLangModal(){showModal(`<h2>${U('langTitle')}</h2><div class="lrow">${langPick('m')}</div><p class="lhint">${U('langHint')}</p>${voiceBox()}`,'lang');bindLangPick('m');bindVoiceBox()}
// Antippen/Anklicken von Dingen in der Welt: nahe Dinge sofort benutzen, entfernte ansteuern
let autoWalk=null;
function pickAt(x,y){if(uiBlock()||modalOpen||ovOpen||dlg)return null;const list=(REGOBJ[curReg.id]||[]).concat(NPCS.filter(n=>n.reg===curReg.id));let best=null,bd=1e9;
 for(const ob of list){if(!ob.anchor||!(ob.kind==='door'||targets.includes(ob)||eligible(ob)))continue;const d3=Math.hypot(ob.x-player.position.x,ob.z-player.position.z);if(d3>28)continue;
  tmpV.copy(ob.anchor);tmpV.project(camera);if(tmpV.z>1)continue;const sx=(tmpV.x*0.5+0.5)*innerWidth,sy=(-tmpV.y*0.5+0.5)*innerHeight;
  const r=Math.max(46,Math.min(120,900/Math.max(3,d3)));const d=Math.hypot(sx-x,(sy-y)*0.8);if(d>r)continue;const sc=d-(targets.includes(ob)?25:0)+d3*1.5;if(sc<bd){bd=sc;best=ob}}
 return best}
function tapWorld(x,y){const ob=pickAt(x,y);if(!ob)return false;const d=edgeDist(ob,player.position.x,player.position.z);
 if(d<2.4){interact(ob,true)}else{autoWalk={ob,until:clock3.elapsedTime+12,last:d,lt:clock3.elapsedTime};toast(esc(TP('walkTo'))+' '+esc(ob.kind==='npc'?(ob.name||''):tPlain(wordIn(ob.words[0],LT).w)),'')}return true}

// Weiterspielen: Liegt das aktuelle Ziel woanders und ist hier nichts markiert, an einen passenden Ort setzen
function resumeSpot(){const s=STEP();if(!s||targets.length||S.story.fin)return;let ob=null;
 if(s.at)ob=OBJS.find(o=>s.at[0]==='#'?o.o.tag===s.at.slice(1):o.words.includes(s.at));else if(s.f)ob=OBJS.find(o=>o.kind!=='npc'&&o.words.includes(s.f));else if(s.talk)ob=NPCS.find(n=>n.npc===s.talk);
 if(!ob||ob.reg===curReg.id||ob.reg==='bus'||ob.reg==='tren')return;if(s.go&&regionUnlocked(curReg.id))return;const sp=spotNear(ob);if(sp){teleport(sp[0],sp[1],sp[2]);refreshTargets()}}
