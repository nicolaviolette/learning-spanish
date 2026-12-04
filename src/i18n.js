// ===== Sprachen: Muttersprache (NL) + Lernsprache (LT) – jede Kombination aus 6 Sprachen =====
const SIGNLOG=new Set();
const LANGS=['es','de','en','fr','pt','it'];            // Muttersprachen (Oberfläche)
const TLANGS=window.TLANGS0||LANGS.concat(['nds','nb','nl','pl','ru','tr','id','ar','hi','ja','zh','ko']);     // Lernsprachen (Daten kommen aus lang/xx.js)
const LNAME={es:'Español',de:'Deutsch',en:'English',fr:'Français',pt:'Português',it:'Italiano',nds:'Plattdüütsch',nb:'Norsk',nl:'Nederlands',pl:'Polski',ru:'Русский',tr:'Türkçe',id:'Bahasa Indonesia',ar:'العربية',hi:'हिन्दी',ja:'日本語',zh:'中文',ko:'한국어'};
const LOCALE={es:'es-ES',de:'de-DE',en:'en-GB',fr:'fr-FR',pt:'pt-BR',it:'it-IT',nds:'de-DE',nb:'nb-NO',nl:'nl-NL',pl:'pl-PL',ru:'ru-RU',tr:'tr-TR',id:'id-ID',ar:'ar-SA',hi:'hi-IN',ja:'ja-JP',zh:'zh-CN',ko:'ko-KR'};
const ROMLANGS=['ja','zh','ko','ru','ar','hi'];
const RTL=['ar'];const CJK=['ja','zh','ko'];
const NOART=['en','ja','zh','ko','ru','tr','id','ar','hi','pl'];
const LKEY='pueblo-estrella-lang';
const LCFG=window.LCFG0||(()=>{let c=null;try{c=JSON.parse(localStorage.getItem(LKEY)||'null')}catch(e){}
 if(c&&LANGS.includes(c.n)&&TLANGS.includes(c.t)&&c.n!==c.t)return c;
 let old=false;try{old=!!localStorage.getItem('pueblo-estrella-v2')}catch(e){}
 if(old)return {n:'de',t:'es'};
 const b=(navigator.language||'de').slice(0,2).toLowerCase();const n=LANGS.includes(b)?b:'en';return {n,t:n==='es'?'en':'es'}})();
const NL=LCFG.n,LT=LCFG.t;
function setLangs(n,t){if(n===t)return;try{localStorage.setItem(LKEY,JSON.stringify({n,t}))}catch(e){}location.reload()}
// ---- Oberfläche (U: Muttersprache) und Sätze im Spiel (TP: Lernsprache + Übersetzung) ----
const UL=['de','es','en','fr','pt','it'];
function U(k,v){const r=(typeof UI!=='undefined'&&UI[k])||null;let s=r?(r[UL.indexOf(NL)]||r[2]||r[0]):k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s}
function TPx(k,lang){if(!UL.includes(lang)){const t=typeof TPH2!=='undefined'&&TPH2[lang]&&TPH2[lang][k];if(t)return t.split('|')[0];lang='en'}const r=(typeof TPH!=='undefined'&&TPH[k])||null;return r?(r[UL.indexOf(lang)]||r[1]):k}
function TP(k){return TPx(k,LT)}function TPn(k){return TPx(k,NL)}
function SG(t){if(LT==='es'||!t)return t;if(!UL.includes(LT)){const x=typeof SIGNS2!=='undefined'&&SIGNS2[LT]&&SIGNS2[LT][t];return x?x.split('|')[0]:t}const m=typeof SIGNS!=='undefined'&&SIGNS[t];return m?(m[UL.indexOf(LT)]||t):t}
// ---- Artikel / Genus je Lernsprache ----
const ARTS={es:/^(el|la|los|las|lo)\s+/i,de:/^(der|die|das)\s+/i,nds:/^(de|dat)\s+/i,nb:/^(en|ei|et|å)\s+/i,nl:/^(de|het)\s+/i,fr:/^(le|la|les)\s+|^(l['’])/i,pt:/^(o|a|os|as)\s+/i,it:/^(il|lo|la|i|gli|le)\s+|^(l['’])/i,en:/^(to)\s+/i};
const GEN={dat:'n',en:'m',ei:'f',et:'n',het:'n',el:'m',los:'m',lo:'m',la:'f',las:'f',der:'m',die:'f',das:'n',le:'m',les:'m',o:'m',os:'m',a:'f',as:'f',il:'m',i:'m',gli:'m'};
function tSplit(s,lang){lang=lang||LT;s=String(s||'');let g=null;const m=s.match(/:(m|f)$/);if(m){g=m[1];s=s.slice(0,-2)}const re=ARTS[lang];const a=re&&s.match(re);
 if(!a)return {art:'',w:s,g};const art=(a[1]||a[2]);const w=s.slice(a[0].length);if(!g)g=lang==='en'?null:(GEN[art.toLowerCase()]||null);if(lang==='it'&&art.toLowerCase()==='le')g='f';if((lang==='nds'||lang==='nl')&&!g)g='m';if(lang==='nb'&&art.toLowerCase()==='å')g=null;return {art,w,g,sep:a[2]?'':' '}}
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
Object.assign(LIN.es,{nds:'en bajo alemán',ja:'en japonés',zh:'en chino',ko:'en coreano'});Object.assign(LIN.de,{nds:'auf Plattdeutsch',ja:'auf Japanisch',zh:'auf Chinesisch',ko:'auf Koreanisch'});
Object.assign(LIN.en,{nds:'in Low German',ja:'in Japanese',zh:'in Chinese',ko:'in Korean'});Object.assign(LIN.fr,{nds:'en bas allemand',ja:'en japonais',zh:'en chinois',ko:'en coréen'});
Object.assign(LIN.pt,{nds:'em baixo-alemão',ja:'em japonês',zh:'em chinês',ko:'em coreano'});Object.assign(LIN.it,{nds:'in basso tedesco',ja:'in giapponese',zh:'in cinese',ko:'in coreano'});
Object.assign(LIN.es,{nb:'en noruego',nl:'en neerlandés',pl:'en polaco',ru:'en ruso',tr:'en turco',id:'en indonesio',ar:'en árabe',hi:'en hindi'});
Object.assign(LIN.de,{nb:'auf Norwegisch',nl:'auf Niederländisch',pl:'auf Polnisch',ru:'auf Russisch',tr:'auf Türkisch',id:'auf Indonesisch',ar:'auf Arabisch',hi:'auf Hindi'});
Object.assign(LIN.en,{nb:'in Norwegian',nl:'in Dutch',pl:'in Polish',ru:'in Russian',tr:'in Turkish',id:'in Indonesian',ar:'in Arabic',hi:'in Hindi'});
Object.assign(LIN.fr,{nb:'en norvégien',nl:'en néerlandais',pl:'en polonais',ru:'en russe',tr:'en turc',id:'en indonésien',ar:'en arabe',hi:'en hindi'});
Object.assign(LIN.pt,{nb:'em norueguês',nl:'em neerlandês',pl:'em polonês',ru:'em russo',tr:'em turco',id:'em indonésio',ar:'em árabe',hi:'em híndi'});
Object.assign(LIN.it,{nb:'in norvegese',nl:'in olandese',pl:'in polacco',ru:'in russo',tr:'in turco',id:'in indonesiano',ar:'in arabo',hi:'in hindi'});
LIN.nb={nb:'på norsk'};LIN.nl={nl:'in het Nederlands'};LIN.pl={pl:'po polsku'};LIN.ru={ru:'по-русски'};LIN.tr={tr:'Türkçe'};LIN.id={id:'dalam bahasa Indonesia'};LIN.ar={ar:'بالعربية'};LIN.hi={hi:'हिन्दी में'};
LIN.nds={nds:'op Platt'};LIN.ja={ja:'日本語で'};LIN.zh={zh:'用中文'};LIN.ko={ko:'한국어로'};
const TX=typeof TXD!=='undefined'?TXD:{};
// ---- Umschrift (Rōmaji, Pinyin, Koreanisch automatisch) ----
const ROMMAP=new Map();
const romKey=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function hangulRom(t){// Revidierte Romanisierung mit Bindung und Nasalierung (vereinfacht)
 const I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],V=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],
 F=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'],
 FL=['','g','kk','gs','n','nj','n','d','r','lg','lm','lb','ls','lt','lp','r','m','b','bs','s','ss','ng','j','ch','k','t','p',''];
 const ch=[...t],syl=c=>{const x=c.codePointAt(0);return x>=0xac00&&x<=0xd7a3?x-0xac00:-1};let out='',prevF=-1;
 for(let i=0;i<ch.length;i++){const x=syl(ch[i]);if(x<0){out+=ch[i];prevF=-1;continue}const ii=Math.floor(x/588),vi=Math.floor(x%588/28),fi=x%28;
  let ini=I[ii];if((ii===5||ii===2)&&prevF===8)ini='l';if(ii===5&&prevF===4){out=out.replace(/n$/,'l');ini='l'}if(ii===11&&prevF>0&&prevF!==21&&prevF!==27&&prevF!==6&&prevF!==15)ini='';
  out+=ini+V[vi];const n=i+1<ch.length?syl(ch[i+1]):-1;const nIni=n>=0?Math.floor(n/588):-1;
  if(fi){if(nIni===11&&fi!==21)out+=FL[fi];else{let f=F[fi];if(nIni===2||nIni===6){if(f==='k')f='ng';else if(f==='t')f='n';else if(f==='p')f='m'}out+=f}}
  prevF=fi}
 return out}
function cyrRom(t){const M={'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'};
 return [...t].map(c=>{const l=c.toLowerCase();const r=M[l];if(r==null)return c;return c!==l&&r?r[0].toUpperCase()+r.slice(1):r}).join('')}
function devaRom(t){// Devanagari -> lesbare Umschrift mit Schwa-Tilgung (vereinfacht)
 const C={'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h'};
 const NK={'क':'q','ख':'kh','ग':'gh','ज':'z','ड':'r','ढ':'rh','फ':'f'};
 const V={'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o'},MT={'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o'};
 return String(t).split(/([^ऀ-ॿ]+)/).map(w=>{if(!/[ऀ-ॿ]/.test(w))return w;
  const ch=[...w.normalize('NFD')];const seg=[];
  for(let i=0;i<ch.length;i++){const c=ch[i];
   if(C[c]!=null){let cc=C[c];if(ch[i+1]==='़'){cc=NK[c]||cc;i++}let v='a';const n=ch[i+1];if(n==='्'){v='';i++}else if(MT[n]!=null){v=MT[n];i++}seg.push({c:cc,v,sch:v==='a'})}
   else if(V[c]!=null)seg.push({c:'',v:V[c]});
   else if(c==='ं'||c==='ँ'){if(seg.length)seg[seg.length-1].n=1}
   else if(c==='ः'){if(seg.length)seg[seg.length-1].v+='h'}
   else if(c==='।')seg.push({c:'.',v:''});else if(c!=='़')seg.push({c,v:''})}
  const L=seg.length;if(L>1&&seg[L-1].sch&&!seg[L-1].n)seg[L-1].v='';
  for(let i=L-2;i>=1;i--){const x=seg[i];if(x.sch&&!x.n&&seg[i-1].v&&seg[i+1].c&&seg[i+1].v)x.v=''}
  return seg.map(x=>x.c+x.v+(x.n?'n':'')).join('')}).join('')}
function romOf(text){if(!ROMLANGS.includes(LT))return '';const p=stripMk(text).trim();if(!p)return '';const r=ROMMAP.get(p);if(r!=null)return r;if(LT==='ko')return hangulRom(p);if(LT==='ru')return cyrRom(p);if(LT==='hi')return devaRom(p);return ''}
function RM(text,cls){const r=romOf(text);return r?`<span class="rom${cls?' '+cls:''}">${String(r).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\n/g,'<br>')}</span>`:''}
// Lernwörter im übersetzten Satz automatisch markieren: [Fundstelle=Schlüssel]
// Endungen, mit denen ein Lernwort im Satz noch erkannt wird
const SUFX={de:['e','en','n','er','s'],nds:['e','en','n','er','s'],nb:['en','et','a','er','ene','e','t','r','te','de','s'],nl:['en','e','s','t','de','te','je','tje','n'],
 pl:['a','u','y','e','ie','em','ą','ę','ami','ach','om','i','ów','owi','ej','ego','emu','ym','ach'],ru:['а','у','ы','е','и','ой','ом','ах','ами','ам','я','ю','ей','ого','ому','ую','ая','ые','ых'],
 tr:['i','ı','u','ü','e','a','de','da','den','dan','ler','lar','yi','yı','yu','yü','ya','ye','in','ın','un','ün','nin','nın'],id:['nya','kan','an','i','lah']};
const LETR='A-Za-zÀ-ÖØ-öø-ÿĀ-žƀ-ɏЀ-ӿ\u0900-\u0963\u0966-\u097F';
function formsOf(k){const raw=wordIn(k,LT).w;const alts=[];
 tPlain(raw).replace(/\([^)]*\)/g,'').split(/[;,/،؛]/).forEach(x=>{let w=x.trim();if(!w)return;const t=tSplit(w);w=t.w.trim();
  if(LT==='en')w=w.replace(/^to\s+/i,'');w=w.replace(/[¡!¿?.…]+$/,'').replace(/^[¡¿]/,'').trim();if(w)alts.push(w)});
 const al=(typeof WALIAS!=='undefined'&&WALIAS[LT]&&WALIAS[LT][k])||[];al.forEach(x=>alts.unshift(x));
 const f=[];for(const base of alts){f.push(base);
  if(CJK.includes(LT)){const b=base.replace(/^[～~…]+|[～~…。．！？!?]+$/g,'').trim();if(b&&b!==base)f.push(b);
   const st=LT==='ja'?b.replace(/(します|する|[るうくぐすつぬぶむいなのた])$/,''):LT==='ko'?b.replace(/다$/,''):'';if(st&&st!==b&&st.length>=1)f.push(st+'*');
   if(LT==='ko'&&/하다$/.test(b)&&b.length>=4)f.push(b.slice(0,-2));continue}
  if(SUFX[LT])SUFX[LT].forEach(x=>f.push(base+x));
  else{f.push(base+'s',base+'es');if(LT==='en'){f.push(base+'d',base+'ed',base+'ing',base.replace(/e$/,'')+'ing',base.replace(/y$/,'ies'))}}
  if(LT==='nb'&&/e$/.test(base)&&!/\s/.test(base)){const st=base.slice(0,-1);f.push(st+'a',base+'n',base+'ne',base+'ns',st+'ene')}
  if(LT==='ru'||LT==='pl'){const st=w=>w.length>=4?w.replace(LT==='ru'?/(ый|ий|ой|ая|яя|ое|ее|ые|ие|ться|ть|ти|[аяоеьйыиу])$/:/(y|i|a|e|o|ą|ę|ć|ać|ić|yć|eć|ować|ywać|ć)$/,'')+'*':w;f.push(base.split(/\s+/).map(st).join(' '))}
  if(LT==='tr'||LT==='id'){if(base.length>=(LT==='tr'?3:4)&&!/\s/.test(base))f.push(base+'*')}
  if(LT==='hi'&&base.length>=3&&!/\s/.test(base))f.push(base+'*');
  if(LT==='hi'){const st=w=>/ना$/.test(w)&&w.length>=3?w.slice(0,-2)+'*':/[ाेीं]$/.test(w)&&w.length>=3?w.slice(0,-1)+'*':w;const v=base.split(/\s+/).map(st).join(' ');if(v!==base)f.push(v)}
  if(LT==='tr'){const SOFT={k:'ğ',p:'b',t:'d',ç:'c'};const st=w=>{if(/m[ae]k$/.test(w)&&w.length>=5){const s=w.slice(0,-3);return (SOFT[s.slice(-1)]&&s.length<=3?s.slice(0,-1)+'['+s.slice(-1)+SOFT[s.slice(-1)]+']':s)+'*'}return w};
   const v=base.split(/\s+/).map(st).join(' ');if(v!==base)f.push(v.replace(/\[(.)(.)\]/,'$1'),v.replace(/\[(.)(.)\]/,'$2'));
   if(!/\s/.test(base)&&base.length>=3&&SOFT[base.slice(-1)])f.push(base.slice(0,-1)+SOFT[base.slice(-1)]+'*')}
  const parts=base.split(/\s+/);const L=LT==='de'||LT==='nb'||LT==='nl'?2:3;
  if(parts.length===1&&base.length>5)f.push(base.slice(0,Math.max(4,base.length-L))+'*');
  else if(parts.length>1&&parts[0].length>4){f.push(parts[0].slice(0,Math.max(4,parts[0].length-L))+'*'+' '+parts.slice(1).join(' '))}}
 return f}
// Arabisch: Vokalzeichen ignorieren, Alef/Ta-marbuta/Ya-Varianten gleichsetzen, ganzes Wort (mit Artikel, Präfixen, Suffixen) markieren
const AR_L='ء-يٱ-ۓ',AR_D='[ً-ٰٟـ]*';
function arRe(f){const cls=c=>/[اأإآ]/.test(c)?'[اأإآ]':/[ةه]/.test(c)?'[ةه]':/[ىي]/.test(c)?'[ىي]':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const g=String(f).replace(/[ً-ٰٟـ]/g,'').trim();let core='';for(const c of g){if(c==='*')core+='['+AR_L+']*'+AR_D;else if(/\s/.test(c))core+='\\s+(?:ال)?';else core+=cls(c)+AR_D}
 const W='(?:['+AR_L+']'+AR_D+')*';return new RegExp('(^|[^'+AR_L+'ً-ٰٟـ])('+W+core+W+')')}
function autoMark(text,keys,force){if(LT==='es'&&!force)return {t:text,x:[]};let t=String(text||'');const extra=[];
 const ks=[...new Set(keys)].filter(k=>DICT[k]).sort((a,b)=>tSplit(wordIn(b,LT).w).w.length-tSplit(wordIn(a,LT).w).w.length);
 for(const k of ks){let done=false;for(const f of formsOf(k)){const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const STAR=CJK.includes(LT)?'[\u3040-\u30ff\uac00-\ud7af]*':LT==='ar'?'[\u0600-\u06FF]*':'['+LETR+']*';const core=f.split('*').map(esc).map(x=>LT==='tr'?x.replace(/i/g,'[iİ]'):x).join(STAR);if(f.replace('*','').length<(CJK.includes(LT)?1:2))continue;
   const re=LT==='ar'?arRe(f):new RegExp('(^|[^'+LETR+'\\[=])('+core+')(?!['+LETR+'])','i');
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
 let n=1,m=1,o=1;STORY.forEach(c=>{if(c.season===3)c.num=TP('season3')+' · '+TP('episode')+' '+(o++);else if(c.season===2)c.num=TP('season2')+' · '+TP('episode')+' '+(m++);else if(c.id==='prologo')c.num=TP('prologue');else if(c.id==='epilogo')c.num=TP('epilogue');else c.num=TP('episode')+' '+(n++)});
}
function buildRom(){if(!ROMLANGS.includes(LT))return;const R=(typeof TXR!=='undefined'&&TXR[LT])||{};const T=TX[LT]||{};
 for(const id in R){if(T[id]!=null)ROMMAP.set(stripMk(T[id]).trim(),R[id])}
 const w=(typeof W!=='undefined'&&W[LT])||{};for(const k in w){const r=w[k];if(r[2])ROMMAP.set(tPlain(r[0]).trim(),r[2]);if(r[3]&&r[1])ROMMAP.set(r[1].trim(),r[3])}
 for(const src of [typeof TPH2!=='undefined'&&TPH2[LT],typeof SIGNS2!=='undefined'&&SIGNS2[LT]])if(src)for(const k in src){const [a,b]=String(src[k]).split('|');if(b)ROMMAP.set(a.trim(),b)}}
// Regionen-/Ortsnamen in der Lernsprache
applyLang();buildRom();
function placeName(r){if(!r)return '';if(DICT[r.es])return DICT[r.es].es;const t=TPx('reg.'+r.id,LT);return t!=='reg.'+r.id?t:r.es}
