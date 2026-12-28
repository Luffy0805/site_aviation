/* Animation d'accueil (SMIL) : pause quand elle n'est pas à l'écran (onglet masqué, autre page, hors du champ), reprise au retour. */
(()=>{const s=document.getElementById("plane");if(!s||!s.pauseAnimations||!window.IntersectionObserver)return;
 let vis=1,tab=!document.hidden;const sync=()=>{try{(vis&&tab)?s.unpauseAnimations():s.pauseAnimations()}catch(e){}};
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;sync()},{threshold:0}).observe(s);
 document.addEventListener("visibilitychange",()=>{tab=!document.hidden;sync()})})();
