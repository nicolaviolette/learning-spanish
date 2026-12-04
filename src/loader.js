// Lädt nur die Sprachpakete, die gebraucht werden (Muttersprache + Lernsprache), danach das Spiel.
(function(){
 var VER=__VER__,LANGS=['es','de','en','fr','pt','it'],TL=LANGS.concat(['nds','nb','nl','pl','ru','tr','id','ar','hi','ja','zh','ko'].filter(function(l){return VER[l]})),c=null;
 try{c=JSON.parse(localStorage.getItem('pueblo-estrella-lang')||'null')}catch(e){}
 if(!(c&&LANGS.indexOf(c.n)>=0&&TL.indexOf(c.t)>=0&&c.n!==c.t)){var old=false;try{old=!!localStorage.getItem('pueblo-estrella-v2')}catch(e){}
  if(old)c={n:'de',t:'es'};else{var b=(navigator.language||'de').slice(0,2).toLowerCase(),n=LANGS.indexOf(b)>=0?b:'en';c={n:n,t:n==='es'?'en':'es'}}}
 window.LCFG0=c;window.TLANGS0=TL;
 var add=function(src){var s=document.createElement('script');s.src=src;s.async=false;document.head.appendChild(s)};
 [c.n,c.t].forEach(function(l,i,a){if(VER[l]&&a.indexOf(l)===i)add('lang/'+l+'.js?v='+VER[l])});
 add('game.js?v=__GV__');
})();
