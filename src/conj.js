// ===== Spanischer Konjugator =====
const PERS=['yo','tú','él/ella','nosotros','vosotros','ellos'];
const RPRON=['me','te','se','nos','os','se'];
const HABER=['he','has','ha','hemos','habéis','han'];
const ws=s=>s.split(' ');
const IRR={
 ser:{p:ws('soy eres es somos sois son'),pa:ws('fui fuiste fue fuimos fuisteis fueron'),i:ws('era eras era éramos erais eran'),s:ws('sea seas sea seamos seáis sean'),im:'sé',g:'siendo',pp:'sido'},
 ir:{p:ws('voy vas va vamos vais van'),pa:ws('fui fuiste fue fuimos fuisteis fueron'),i:ws('iba ibas iba íbamos ibais iban'),s:ws('vaya vayas vaya vayamos vayáis vayan'),im:'ve',g:'yendo',pp:'ido'},
 estar:{p:ws('estoy estás está estamos estáis están'),pr:'estuv',s:ws('esté estés esté estemos estéis estén'),im:'está'},
 dar:{p:ws('doy das da damos dais dan'),pa:ws('di diste dio dimos disteis dieron'),s:ws('dé des dé demos deis den')},
 ver:{p:ws('veo ves ve vemos veis ven'),pa:ws('vi viste vio vimos visteis vieron'),i:ws('veía veías veía veíamos veíais veían'),pp:'visto'},
 tener:{y:'tengo',pr:'tuv',f:'tendr',im:'ten'},
 hacer:{y:'hago',pr:'hic',f:'har',im:'haz',pp:'hecho'},
 decir:{y:'digo',pr:'dij',f:'dir',im:'di',pp:'dicho'},
 poder:{pr:'pud',f:'podr',g:'pudiendo'},
 querer:{pr:'quis',f:'querr'},
 saber:{y:'sé',pr:'sup',f:'sabr',ss:'sep'},
 venir:{y:'vengo',pr:'vin',f:'vendr',im:'ven'},
 poner:{y:'pongo',pr:'pus',f:'pondr',im:'pon',pp:'puesto'},
 salir:{y:'salgo',f:'saldr',im:'sal'},
 traer:{y:'traigo',pr:'traj'},
 caer:{y:'caigo'},
 oír:{p:ws('oigo oyes oye oímos oís oyen'),im:'oye'},
 andar:{pr:'anduv'},
 conducir:{pr:'conduj'},
 traducir:{pr:'traduj'},
 oler:{p:ws('huelo hueles huele olemos oléis huelen'),s:ws('huela huelas huela olamos oláis huelan'),im:'huele'},
 avergonzar:{p:ws('avergüenzo avergüenzas avergüenza avergonzamos avergonzáis avergüenzan'),s:ws('avergüence avergüences avergüence avergoncemos avergoncéis avergüencen'),im:'avergüenza'},
 reír:{p:ws('río ríes ríe reímos reís ríen'),pa:ws('reí reíste rio reímos reísteis rieron'),s:ws('ría rías ría riamos riais rían'),g:'riendo',pp:'reído',im:'ríe'},
 escribir:{pp:'escrito'},describir:{pp:'descrito'},abrir:{pp:'abierto'},romper:{pp:'roto'},cubrir:{pp:'cubierto'},descubrir:{pp:'descubierto'},
 volver:{pp:'vuelto'},devolver:{pp:'devuelto'},morir:{pp:'muerto'},resolver:{pp:'resuelto'},
};
IRR['sonreír']=(()=>{const r=IRR['reír'],o={};for(const k in r)o[k]=Array.isArray(r[k])?r[k].map(x=>'son'+x):'son'+r[k];return o})();
// Stammwechsel-Flags
const VF={pensar:'ie',cerrar:'ie',empezar:'ie',comenzar:'ie',despertar:'ie',sentar:'ie',calentar:'ie',regar:'ie',merendar:'ie',nevar:'ie',
 entender:'ie',encender:'ie',perder:'ie',querer:'ie',defender:'ie',tener:'ie',venir:'ie',sentir:'ie',preferir:'ie',mentir:'ie',divertir:'ie',convertir:'ie',
 contar:'ue',encontrar:'ue',recordar:'ue',acordar:'ue',costar:'ue',mostrar:'ue',acostar:'ue',probar:'ue',soñar:'ue',volar:'ue',colgar:'ue',almorzar:'ue',sonar:'ue',
 volver:'ue',devolver:'ue',poder:'ue',mover:'ue',llover:'ue',doler:'ue',morder:'ue',resolver:'ue',dormir:'ue',morir:'ue',jugar:'ue',
 pedir:'i',vestir:'i',repetir:'i',seguir:'i',servir:'i',decir:'i',elegir:'i',despedir:'i',medir:'i',reír:'i'};
const VOW='aeiouáéíóúü';
function chgStem(st,type,inf){
 if(type==='ie'){const i=st.lastIndexOf('e');return st.slice(0,i)+'ie'+st.slice(i+1)}
 if(type==='ue'){const c=inf==='jugar'?'u':'o';const i=st.lastIndexOf(c);return st.slice(0,i)+'ue'+st.slice(i+1)}
 if(type==='i'||type==='e>i'){const i=st.lastIndexOf('e');return i<0?st:st.slice(0,i)+'i'+st.slice(i+1)}
 if(type==='o>u'){const i=st.lastIndexOf('o');return i<0?st:st.slice(0,i)+'u'+st.slice(i+1)}
 return st}
// Rechtschreibung vor e (ar-Verben): c->qu, g->gu, z->c
const fixE=s=>s.endsWith('c')?s.slice(0,-1)+'qu':s.endsWith('g')?s+'u':s.endsWith('z')?s.slice(0,-1)+'c':s;
// Rechtschreibung vor a/o (er/ir): g->j, gu->g, c(nach Vokal)->zc, c(nach Kons.)->z
function fixAO(s,inf){
 if(/gu$/.test(s)&&/guir$/.test(inf))return s.slice(0,-1);
 if(/g$/.test(s)&&/g[ei]r$/.test(inf))return s.slice(0,-1)+'j';
 if(/c$/.test(s)&&/c[ei]r$/.test(inf))return VOW.includes(s[s.length-2])?s.slice(0,-1)+'zc':s.slice(0,-1)+'z';
 return s}
function stressAcc(w){ // Akzent auf betonte Silbe setzen (für Imperativ + Pronomen)
 const t=w.replace(/qu([ei])/g,'q#$1').replace(/gu([ei])/g,'g#$1');
 if(/[áéíóú]/.test(t))return w;
 const nuc=[];let i=0;while(i<t.length){if(VOW.includes(t[i])){let j=i;while(j<t.length&&VOW.includes(t[j]))j++;nuc.push([i,j]);i=j}else i++}
 if(nuc.length<2)return w;
 const [a,b]=nuc[nuc.length-2];const g=t.slice(a,b);
 let k=a;if(g.length>1){const strong=[...g].findIndex(c=>'aeo'.includes(c));k=a+(strong>=0?strong:g.length-1)}
 const m={a:'á',e:'é',i:'í',o:'ó',u:'ú'};const ch=t[k];
 const out=t.slice(0,k)+(m[ch]||ch)+t.slice(k+1);return out.replace(/#/g,'u')}
function conj(v0){
 let refl=/[aeií]rse$/.test(v0);const inf=refl?v0.slice(0,-2):v0;
 const X=IRR[inf]||{};const cls=inf.slice(-2).replace('í','i');const st=inf.slice(0,-2);
 const fl=VF[inf]||'';const isIr=cls==='ir';
 const vstem=cls!=='ar'&&/[aeo]$/.test(st); // leer, caer, oír
 const uir=/[^g]uir$/.test(inf);
 const chg=fl?chgStem(st,fl,inf):st;
 const ir2=isIr&&fl?chgStem(st,fl==='ue'?'o>u':'e>i',inf):st; // pret 3/6, subj 4/5, gerundio
 // Presente
 const E={ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']}[cls];
 let p=X.p;
 if(!p){p=E.map((e,i)=>{const sc=[0,1,2,5].includes(i);let s=sc?chg:st;if(uir&&sc)s+='y';return s+e});
  p[0]=X.y||(cls==='ar'?chg+'o':fixAO(chg,inf)+(uir?'yo':'o'));if(uir)p[0]=chg+'yo'}
 // Subjuntivo
 let s=X.s;
 if(!s){const yo=p[0];let ys=X.ss||(yo.endsWith('o')?yo.slice(0,-1):chg);
  const SE=cls==='ar'?['e','es','e','emos','éis','en']:['a','as','a','amos','áis','an'];
  s=SE.map((e,i)=>{let b=ys;if((i===3||i===4)&&fl&&!X.y&&!X.ss){b=cls==='ar'?st:(isIr?(fl==='i'?ys:fixAO(ir2,inf)):fixAO(st,inf))}
   return (cls==='ar'?fixE(b):b)+e})}
 // Indefinido
 let pa=X.pa;
 if(!pa){if(X.pr){const j=X.pr.endsWith('j');pa=['e','iste','o','imos','isteis',j?'eron':'ieron'].map(e=>X.pr+e);if(X.pr==='hic')pa[2]='hizo'}
  else if(cls==='ar')pa=[fixE(st)+'é',st+'aste',st+'ó',st+'amos',st+'asteis',st+'aron'];
  else if(vstem)pa=[st+'í',st+'íste',st+'yó',st+'ímos',st+'ísteis',st+'yeron'];
  else if(uir)pa=[st+'í',st+'iste',st+'yó',st+'imos',st+'isteis',st+'yeron'];
  else pa=[st+'í',st+'iste',ir2+'ió',st+'imos',st+'isteis',ir2+'ieron'];}
 // Imperfecto
 const i=X.i||(cls==='ar'?['aba','abas','aba','ábamos','abais','aban']:['ía','ías','ía','íamos','íais','ían']).map(e=>st+e);
 const fs=X.f||inf.replace('í','i');
 const f=['é','ás','á','emos','éis','án'].map(e=>fs+e);
 const c=['ía','ías','ía','íamos','íais','ían'].map(e=>fs+e);
 const g=X.g||(cls==='ar'?st+'ando':(vstem||uir)?st+'yendo':ir2+'iendo');
 const pp=X.pp||(cls==='ar'?st+'ado':vstem?st+'ído':st+'ido');
 let im=X.im||p[2];
 const pf=HABER.map(h=>h+' '+pp);
 const T={Presente:p,Indefinido:pa,Imperfecto:i,Perfecto:pf,Futuro:f,Condicional:c,Subjuntivo:s};
 let gg=g;
 if(refl){for(const k in T)T[k]=T[k].map((x,n)=>RPRON[n]+' '+x);
  im=inf==='ir'?'vete':stressAcc(im)+'te';gg=g.replace(/ando$/,'ándo').replace(/endo$/,'éndo')+'se'}
 return {T,im,g:gg,pp,refl}
}
