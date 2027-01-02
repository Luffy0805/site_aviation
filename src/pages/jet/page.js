/* ===== Page courant-jet (modèle simplifié*) ===== */
(()=>{const R=Math.PI/180,WP=(lo,la)=>{const p=la*R;return[500+lo*(2.71381873-.413749749*p*p-.0372533282*p**4),260.02432747-179.73260463*p-4.37599424*p**3+5.51023973*p**5]};
const V=(lo,la)=>[Math.cos(la*R)*Math.cos(lo*R),Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R)],a=V(-73.8,40.6),b=V(2.55,49),o=Math.acos(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]);
const route=[...Array(41).keys()].map(i=>{const t=i/40,v=a.map((x,k)=>(Math.sin((1-t)*o)*x+Math.sin(t*o)*b[k])/Math.sin(o));return WP(Math.atan2(v[1],v[0])/R,Math.asin(v[2])/R)});
const d="M"+route.join("L"),jet="M"+[[-105,40],[-80,37],[-60,45],[-40,53],[-20,50],[0,53],[25,48]].map(p=>WP(...p)).join("L");
const svg=document.getElementById("jet-c"),w=document.getElementById("jet-w");
const h=t=>Math.floor(Math.round(t*60)/60)+" h "+String(Math.round(t*60)%60).padStart(2,"0");
const draw=()=>{const v=+w.value,al=5836/(900+v)+2/3,re=5836/(900-v)+2/3,plane=(c,t,rev)=>'<g><g transform="rotate(90)"><path fill="'+c+'" d="M0-7 1.2-5V-1.5L7 2V3.500L1.200 2V5L3 6.500V7.500L0 6.700-3 7.500V6.500L-1.200 5V2L-7 3.500V2L-1.200-1.500V-5Z"/></g><animateMotion rotate="'+(rev?'auto-reverse':'auto')+'" dur="'+t+'s" repeatCount="indefinite" path="'+d+'"'+(rev?' keyPoints="1;0" keyTimes="0;1" calcMode="linear"':'')+'/></g>';
svg.innerHTML='<path class="lnd" d="'+MAPD.land+'"/><path d="'+jet+'" fill="none" stroke="#5fd0a0" stroke-width="9" opacity="'+(v/900+.05)+'"/>'+(v?'<path d="'+jet+'" fill="none" stroke="#e8fff6" stroke-width="1.2" stroke-dasharray="6 10"><animate attributeName="stroke-dashoffset" from="64" to="0" dur="'+(220/v)+'s" repeatCount="indefinite"/></path>':'')+'<path d="'+d+'" fill="none" stroke="#9db4d6" stroke-width=".8" stroke-dasharray="2 3"/>'+plane("#4aa3ff",al)+plane("#ffb347",re,1)+[["New York",route[0]],["Paris",route[40]]].map(([n,p])=>'<text x="'+p[0]+'" y="'+(p[1]+11)+'" text-anchor="middle" font-size="8" fill="#fff">'+n+'</text>').join("");
document.getElementById("jet-v").textContent=v+" km/h";
document.getElementById("jet-t").innerHTML='<span style="color:#4aa3ff">● New York → Paris : '+h(al)+'</span><br><span style="color:#ffb347">● Paris → New York : '+h(re)+'</span>'};
w.oninput=draw;addEventListener("load",draw)})();
