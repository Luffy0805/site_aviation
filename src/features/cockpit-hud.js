/* Cockpit HUD : la progression de lecture vue comme un vol (altitude = avancement dans la page, V/S = vitesse de défilement).
   Touche H ou bouton × pour le masquer. Respecte prefers-reduced-motion (pas de lissage animé). */
(()=>{const hud=document.createElement("div");hud.id="ckh";hud.setAttribute("aria-hidden","true");
 hud.innerHTML='<div class="ckh-top"><span>ALT</span><b id="ckha">0</b><i>ft</i></div><div class="ckh-lad" id="ckhl"></div><div class="ckh-row"><span>V/S</span><b id="ckhv">+0</b><i>ft/min</i></div><div class="ckh-row"><span>WPT</span><b id="ckhw">—</b></div><button type="button" id="ckhx" title="Masquer (H)">×</button>';
 document.body.appendChild(hud);let on=1;try{on=localStorage.getItem("ckh")!=="0"?1:0}catch(e){}
 const lad=document.getElementById("ckhl");lad.innerHTML='<div class="ckh-fill" id="ckhf"></div>'+[0,1,2,3,4,5,6,7,8,9,10].map(i=>'<u style="left:'+i*10+'%"></u>').join("");
 const set=v=>{on=v;hud.classList.toggle("off",!v);try{localStorage.setItem("ckh",v?"1":"0")}catch(e){}};set(on);
 document.getElementById("ckhx").onclick=()=>set(0);addEventListener("keydown",e=>{if((e.key==="h"||e.key==="H")&&!/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||""))set(!on)});
 const MAX=45000,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;let last=scrollY,lt=performance.now(),vs=0,cur=0;
 const wpt=()=>{const h=(document.querySelector("section.page:not([hidden]) h2,section:target h2")||document.querySelector("h2"));return h?h.textContent.trim().slice(0,16):"—"};
 const tick=()=>{const t=performance.now(),dt=Math.max(.016,(t-lt)/1000),y=scrollY,doc=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=Math.min(1,Math.max(0,y/doc));
  const inst=(y-last)/dt*(MAX/doc);vs+=(inst-vs)*(rm?1:.12);last=y;lt=t;cur+=(p*MAX-cur)*(rm?1:.2);
  document.getElementById("ckha").textContent=Math.round(cur/10)*10;document.getElementById("ckhf").style.width=(p*100).toFixed(1)+"%";
  const v=Math.round(vs/50)*50;document.getElementById("ckhv").textContent=(v>=0?"+":"−")+Math.abs(v);document.getElementById("ckhw").textContent=wpt();
  hud.classList.toggle("hi",y<40);if(Math.abs(vs)>2||Math.abs(cur-p*MAX)>8)raf=requestAnimationFrame(tick);else raf=0};let raf=0;const kick=()=>{if(!raf){lt=performance.now();raf=requestAnimationFrame(tick)}};addEventListener("scroll",kick,{passive:true});addEventListener("hashchange",()=>setTimeout(kick,60));addEventListener("resize",kick);kick()})();
