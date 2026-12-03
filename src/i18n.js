// ===== Sprachen: Muttersprache (NL) + Lernsprache (LT) – jede Kombination aus 6 Sprachen =====
const SIGNLOG=new Set();
const LANGS=['es','de','en','fr','pt','it'];
const LNAME={es:'Español',de:'Deutsch',en:'English',fr:'Français',pt:'Português',it:'Italiano'};
const LOCALE={es:'es-ES',de:'de-DE',en:'en-GB',fr:'fr-FR',pt:'pt-BR',it:'it-IT'};
const LKEY='pueblo-estrella-lang';
const LCFG=(()=>{let c=null;try{c=JSON.parse(localStorage.getItem(LKEY)||'null')}catch(e){}
 if(c&&LANGS.includes(c.n)&&LANGS.includes(c.t)&&c.n!==c.t)return c;
 let old=false;try{old=!!localStorage.getItem('pueblo-estrella-v2')}catch(e){}
 if(old)return {n:'de',t:'es'};
 const b=(navigator.language||'de').slice(0,2).toLowerCase();const n=LANGS.includes(b)?b:'en';return {n,t:n==='es'?'en':'es'}})();
const NL=LCFG.n,LT=LCFG.t;
function setLangs(n,t){if(n===t)return;try{localStorage.setItem(LKEY,JSON.stringify({n,t}))}catch(e){}location.reload()}
// ---- Oberfläche (U: Muttersprache) und Sätze im Spiel (TP: Lernsprache + Übersetzung) ----
const UL=['de','es','en','fr','pt','it'];
function U(k,v){const r=(typeof UI!=='undefined'&&UI[k])||null;let s=r?(r[UL.indexOf(NL)]||r[2]||r[0]):k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s}
function TPx(k,lang){const r=(typeof TPH!=='undefined'&&TPH[k])||null;return r?(r[UL.indexOf(lang)]||r[1]):k}
function TP(k){return TPx(k,LT)}function TPn(k){return TPx(k,NL)}
function SG(t){if(LT==='es'||!t)return t;const m=typeof SIGNS!=='undefined'&&SIGNS[t];return m?(m[UL.indexOf(LT)]||t):t}
// ---- Artikel / Genus je Lernsprache ----
const ARTS={es:/^(el|la|los|las|lo)\s+/i,de:/^(der|die|das)\s+/i,fr:/^(le|la|les)\s+|^(l['’])/i,pt:/^(o|a|os|as)\s+/i,it:/^(il|lo|la|i|gli|le)\s+|^(l['’])/i,en:/^(to)\s+/i};
const GEN={el:'m',los:'m',lo:'m',la:'f',las:'f',der:'m',die:'f',das:'n',le:'m',les:'m',o:'m',os:'m',a:'f',as:'f',il:'m',i:'m',gli:'m'};
function tSplit(s,lang){lang=lang||LT;s=String(s||'');let g=null;const m=s.match(/:(m|f)$/);if(m){g=m[1];s=s.slice(0,-2)}const re=ARTS[lang];const a=re&&s.match(re);
 if(!a)return {art:'',w:s,g};const art=(a[1]||a[2]);const w=s.slice(a[0].length);if(!g)g=lang==='en'?null:(GEN[art.toLowerCase()]||null);if(lang==='it'&&art.toLowerCase()==='le')g='f';return {art,w,g,sep:a[2]?'':' '}}
function tPlain(s){return String(s||'').replace(/:(m|f)$/,'')}
// ---- Wörter: DICT bleibt nach dem spanischen Schlüssel geordnet, Anzeige je Sprache ----
function deLemma(g){return g.replace(/\([^)]*\)/g,'').split(/[;,]/)[0].replace(/\s+/g,' ').trim()}
function wordIn(k,lang){const d=DICT[k];if(!d)return {w:k,g:k,ex:''};
 if(lang==='es')return {w:k,g:k,ex:d.ex0||''};
 if(lang==='de'){const o=(typeof DEFIX!=='undefined'&&DEFIX[k]);return {w:o||deLemma(d.de0),g:d.de0,ex:d.exde0||''}}
 const r=typeof W!=='undefined'&&W[lang]&&W[lang][k];if(r)return {w:r[0],g:tPlain(r[0]),ex:r[1]||''};
 return {w:k,g:d.de0,ex:d.ex0||''}}
// ---- Story-Texte je Sprache (Segment-IDs wie im Extraktor) ----
const stripMk=s=>String(s||'').replace(/\[([^\]=]+)=[^\]]+\]/g,'$1').replace(/\[([^\]]+)\]/g,'$1');
// „auf Spanisch“ & Co. folgen der gewählten Lernsprache ({L} in den Übersetzungen)
const LIN={es:{es:'en español',de:'en alemán',en:'en inglés',fr:'en francés',pt:'en portugués',it:'en italiano'},
 de:{es:'auf Spanisch',de:'auf Deutsch',en:'auf Englisch',fr:'auf Französisch',pt:'auf Portugiesisch',it:'auf Italienisch'},
 en:{es:'in Spanish',de:'in German',en:'in English',fr:'in French',pt:'in Portuguese',it:'in Italian'},
 fr:{es:'en espagnol',de:'en allemand',en:'en anglais',fr:'en français',pt:'en portugais',it:'en italien'},
 pt:{es:'em espanhol',de:'em alemão',en:'em inglês',fr:'em francês',pt:'em português',it:'em italiano'},
 it:{es:'in spagnolo',de:'in tedesco',en:'in inglese',fr:'in francese',pt:'in portoghese',it:'in italiano'}};
function segRaw(id,es,de,lang){if(lang==='es')return es||(TX.es&&TX.es[id])||'';if(lang==='de')return de||(TX.de&&TX.de[id])||'';
 const t=TX[lang]&&TX[lang][id];if(t)return t;return lang==='en'?(de||es):((TX.en&&TX.en[id])||de||es)}
function segIn(id,es,de,lang){let s=segRaw(id,es,de,lang);if(!s)return s;const l=LIN[lang]&&LIN[lang][LT];if(!l)return s;
 s=s.split('{L}').join(l);if(LT!=='es'){if(lang==='es')s=s.split('en español').join(l);if(lang==='de')s=s.split('auf Spanisch').join(l)}return s}
const TX=typeof TXD!=='undefined'?TXD:{};
// Lernwörter im übersetzten Satz automatisch markieren: [Fundstelle=Schlüssel]
const LETR='A-Za-zÀ-ÖØ-öø-ÿĀ-ž';
function formsOf(k){const raw=wordIn(k,LT).w;const alts=[];
 tPlain(raw).replace(/\([^)]*\)/g,'').split(/[;,/]/).forEach(x=>{let w=x.trim();if(!w)return;const t=tSplit(w);w=t.w.trim();
  if(LT==='en')w=w.replace(/^to\s+/i,'');w=w.replace(/[¡!¿?.…]+$/,'').replace(/^[¡¿]/,'').trim();if(w)alts.push(w)});
 const al=(typeof WALIAS!=='undefined'&&WALIAS[LT]&&WALIAS[LT][k])||[];al.forEach(x=>alts.unshift(x));
 const f=[];for(const base of alts){f.push(base);
  if(LT==='de')f.push(base+'e',base+'en',base+'n',base+'er',base+'s');
  else{f.push(base+'s',base+'es');if(LT==='en'){f.push(base+'d',base+'ed',base+'ing',base.replace(/e$/,'')+'ing',base.replace(/y$/,'ies'))}}
  const parts=base.split(/\s+/);const L=LT==='de'?2:3;
  if(parts.length===1&&base.length>5)f.push(base.slice(0,Math.max(4,base.length-L))+'*');
  else if(parts.length>1&&parts[0].length>4){f.push(parts[0].slice(0,Math.max(4,parts[0].length-L))+'*'+' '+parts.slice(1).join(' '))}}
 return f}
function autoMark(text,keys,force){if(LT==='es'&&!force)return {t:text,x:[]};let t=String(text||'');const extra=[];
 const ks=[...new Set(keys)].filter(k=>DICT[k]).sort((a,b)=>tSplit(wordIn(b,LT).w).w.length-tSplit(wordIn(a,LT).w).w.length);
 for(const k of ks){let done=false;for(const f of formsOf(k)){const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const core=f.split('*').map(esc).join('['+LETR+']*');if(f.replace('*','').length<2)continue;
   const re=new RegExp('(^|[^'+LETR+'\\[=])('+core+')(?!['+LETR+'])','i');
   // nur außerhalb bereits markierter Stellen ersetzen
   const parts=t.split(/(\[[^\]]*\])/);for(let i=0;i<parts.length;i+=2){const m=parts[i].match(re);if(m){parts[i]=parts[i].replace(re,(all,pre,word)=>pre+'['+word+'='+k+']');done=true;break}}
   if(done){t=parts.join('');break}}
  if(!done)extra.push(k)}
 return {t,x:extra}}
function keysOfEs(es){const ks=[];if(typeof parseLine==='function')parseLine(es||'').forEach(p=>{if(p.k&&DICT[p.k])ks.push(p.k)});return ks}
function lineIn(id,es,de){// -> [Zieltext mit Markierungen, Übersetzung, nicht gefundene Wörter]
 const keys=keysOfEs(es);const tgt=LT==='es'?es:segIn(id,es,de,LT);const nat=stripMk(segIn(id,es,de,NL));
 if(LT==='es')return [es,nat,[]];const m=autoMark(stripMk(tgt),keys);return [m.t,nat,m.x]}
// ---- Alles auf die gewählten Sprachen umstellen ----
function applyLang(){
 for(const k of DICT_ORDER){const d=DICT[k];d.ex0=d.ex;d.de0=d.de;d.exde0=d.exde;const T=wordIn(k,LT),N=wordIn(k,NL);
  d.key=k;d.es=tPlain(T.w);d.tg=tSplit(T.w).g;d.de=N.g;d.ex=T.ex;d.exde=N.ex}
 for(const c of STORY){const p=c.id;const tt=segIn(p+'.t',c.t,c.de,LT),tn=segIn(p+'.t',c.t,c.de,NL);const insp=segIn(p+'.insp','',c.insp,NL);
  c.intro=c.intro.map((l,i)=>[segIn(p+'.in'+i,l[0],l[1],LT),segIn(p+'.in'+i,l[0],l[1],NL)]);
  c.steps.forEach((s,j)=>{const id=p+'.s'+j;const es=s.es,de=s.de;s.es=segIn(id,es,de,LT);s.de=segIn(id,es,de,NL);
   if(s.say)s.say=stripMk(segIn(id+'.say',s.say,'',LT));
   if(s.lines)s.lines=s.lines.map((l,i)=>lineIn(id+'.l'+i,l[0],l[1]));
   if(s.ask){const a=s.ask;s.ask={q:lineIn(id+'.q',a.q[0],a.q[1]),opts:a.opts.map((o,i)=>lineIn(id+'.o'+i,o[0],o[1])),re:lineIn(id+'.re',a.re[0],a.re[1])}}});
  c.diary=[segIn(p+'.diary',c.diary[0],c.diary[1],LT),segIn(p+'.diary',c.diary[0],c.diary[1],NL)];c.t=tt;c.de=tn;c.insp=insp}
 for(const k in IDLE){const l=IDLE[k];IDLE[k]=lineIn('idle.'+k,l[0],l[1])}
 const le=LETTER.es,ld=LETTER.de;LETTER.es=segIn('letter',le,ld,LT);LETTER.de=segIn('letter',le,ld,NL);
 DRAWINGS.forEach((x,i)=>{if(!x)return;const a=x.es,b=x.de;x.es=segIn('draw'+i,a,b,LT);x.de=segIn('draw'+i,a,b,NL)});
 for(let i=0;i<CHAPTERS.length;i++)CHAPTERS[i]=segIn('cap'+i,CHAPTERS[i],'',NL);
 // Episodennummern
 let n=1,m=1;STORY.forEach(c=>{if(c.season===2)c.num=TP('season2')+' · '+TP('episode')+' '+(m++);else if(c.id==='prologo')c.num=TP('prologue');else if(c.id==='epilogo')c.num=TP('epilogue');else c.num=TP('episode')+' '+(n++)});
}
// Regionen-/Ortsnamen in der Lernsprache
applyLang();
function placeName(r){if(!r)return '';if(DICT[r.es])return DICT[r.es].es;const t=TPx('reg.'+r.id,LT);return t!=='reg.'+r.id?t:r.es}
