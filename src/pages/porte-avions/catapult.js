/* ===== Porte-avions : catapultage et appontage en animation (même modèle que « Les G et l'éjection ») =====
   Catapultage : 0 à 250 km/h sur 75 m (ministère des Armées) → accélération constante v²/2d ≈ 3,3 g.
   Appontage : ≈ 260 km/h à 0 sur ≈ 100 m (Journal de l'Aviation) → décélération ≈ 2,7 g. */
(()=>{
const PXM=2,GR=120,CX0=318,HX=480,fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const CAT={d:75,v:250/3.6},ARR={d:100,v:260/3.6};CAT.a=CAT.v*CAT.v/(2*CAT.d);CAT.T=CAT.v/CAT.a;ARR.a=ARR.v*ARR.v/(2*ARR.d);ARR.T=ARR.v/ARR.a;
const box=$("cpbox");if(!box)return;box.parentNode.querySelectorAll(".src").forEach(q=>q.innerHTML=lk(q.innerHTML));
box.innerHTML='<div class="vz"><div class="chips" id="cpm"><button class="on" data-m="0">Catapultage</button><button data-m="1">Appontage</button><button id="cpr">↻ Rejouer</button></div><div class="vctl"><label>Vitesse de l’animation <b id="cpsv"></b><input type="range" id="cps" min="1" max="10" step="1" value="4"></label></div><svg id="cpsvg" viewBox="0 0 600 230" role="img" aria-label="Catapultage et appontage d’un Rafale M"></svg><div class="vnums" id="cpout"></div><p class="vst" id="cpst"></p></div>';
let mode=0,raf=0;
const plane=(x,y,ang)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(-1 1) rotate(${ang})"><path d="M-30 0L-18-5 6-6 30-1 26 3 -26 3Z" fill="#0d1628" stroke="#ffb347" stroke-width="1.6" stroke-linejoin="round"/><path d="M-26 0L-34-19-27-19-15-4Z" fill="#0d1628" stroke="#ffb347" stroke-width="1.4"/><path d="M2-5L13-12 17-12 11-4Z" fill="#0d1628" stroke="#ffb347" stroke-width="1.3"/><path d="M-6 3v5M12 3v4" stroke="#cfe0f5" stroke-width="2"/><circle cx="-6" cy="9" r="2.4" fill="#cfe0f5"/><circle cx="12" cy="8" r="2" fill="#cfe0f5"/><path d="M-30 3L-38 5" stroke="#ffb347" stroke-width="2"/></g>`;
const deck=m=>{let s='<path d="M0 205H600V230H0Z" fill="#1d4f91" opacity=".55"/><path d="M30 130L570 130L586 205H48Z" fill="#26324d" stroke="#3b4d73"/><path d="M30 '+GR+'H570" stroke="#cfe0f5" stroke-width="3"/><path d="M360 '+(GR-46)+'h46v46h-46Z" fill="#33415f" stroke="#3b4d73"/><path d="M372 '+(GR-62)+'h20v16h-20Z" fill="#33415f" stroke="#3b4d73"/>';
 if(m==0)s+='<path d="M'+(CX0-CAT.d*PXM)+' '+(GR+2)+'H'+CX0+'" stroke="#ffb347" stroke-width="3" stroke-dasharray="6 4"/><text x="'+(CX0-CAT.d*PXM/2)+'" y="'+(GR+22)+'" text-anchor="middle" fill="#ffb347" font-size="12" font-weight="600">catapulte : 75 m</text>';
 else s+='<path d="M'+HX+' '+(GR-7)+'v10" stroke="#ff7a7a" stroke-width="3"/><text x="'+HX+'" y="'+(GR+22)+'" text-anchor="middle" fill="#ff7a7a" font-size="12" font-weight="600">brin d’arrêt</text><path d="M'+(HX-ARR.d*PXM)+' '+(GR+30)+'H'+HX+'" stroke="#5fd0a0" stroke-width="3"/><text x="'+(HX-ARR.d*PXM/2)+'" y="'+(GR+46)+'" text-anchor="middle" fill="#5fd0a0" font-size="12" font-weight="600">distance de freinage : 100 m</text>';
 return s};
const state=(t)=>{ // t : secondes de simulation ; renvoie {x,y,ang,v,g,cable}
 if(mode==0){const T=CAT.T;if(t<0)return{x:CX0,y:GR-9,ang:0,v:0,g:0};if(t<=T){const s=.5*CAT.a*t*t,v=CAT.a*t;return{x:CX0-s*PXM,y:GR-9,ang:0,v:v,g:CAT.a/9.81}}
  const u=t-T,x0=CX0-CAT.d*PXM,v=CAT.v;return{x:x0-v*u*PXM,y:GR-9-Math.min(70,u*v*.09),ang:-Math.min(14,u*18),v:v,g:0}}
 const T=ARR.T,hx=HX;if(t<0){const k=(t+1.6)/1.6,x=hx+ARR.v*1.6*PXM*(-t/1.6)+12;return{x:x,y:GR-9-Math.max(0,-t/1.6)*60,ang:3.5,v:ARR.v,g:0,cable:0}}
 if(t<=T){const s=ARR.v*t-.5*ARR.a*t*t,v=ARR.v-ARR.a*t;return{x:hx-s*PXM+12,y:GR-9,ang:0,v:v,g:-ARR.a/9.81,cable:s}}
 return{x:hx-ARR.d*PXM+12,y:GR-9,ang:0,v:0,g:0,cable:ARR.d}};
const draw=t=>{const st=state(t);let s=deck(mode)+plane(st.x,st.y,st.ang);
 if(mode==1&&st.cable>0)s+='<path d="M'+HX+' '+(GR+1)+'L'+(st.x+36).toFixed(1)+' '+(st.y+5).toFixed(1)+'" stroke="#ff7a7a" stroke-width="2.2"/>';
 s+='<text x="20" y="26" fill="#cfe0f5" font-size="13" font-weight="700">'+fr(st.v*3.6,0)+' km/h</text><rect x="20" y="34" width="150" height="10" rx="5" fill="#0a1222" stroke="#22314f"/><rect x="20" y="34" width="'+(Math.abs(st.g)/3.5*150).toFixed(1)+'" height="10" rx="5" fill="'+(mode?"#5fd0a0":"#ffb347")+'"/><text x="178" y="43" fill="'+(mode?"#5fd0a0":"#ffb347")+'" font-size="12" font-weight="700">'+(st.g?fr(Math.abs(st.g),1)+" g"+(st.g<0?" (freinage)":""):"0 g")+'</text>';
 $("cpsvg").innerHTML=s};
const info=()=>{const M=mode?ARR:CAT;$("cpout").innerHTML=[[fr(M.v*3.6,0)+" km/h",mode?"vitesse à l’impact (environ)":"vitesse en bout de catapulte"],[fr(M.d)+" m",mode?"distance de freinage":"course de la catapulte"],[fr(M.T,1)+" s","durée"],[fr(M.a/9.81,1)+" g","accélération moyenne (v² ÷ 2d)"]].map(x=>"<div><b>"+x[0]+"</b><span>"+x[1]+"</span></div>").join("");
 $("cpst").className="vst";$("cpst").textContent=mode?"Le Rafale touche le pont à plus de 250 km/h, crosse baissée. Le pilote met plein gaz à l’impact, au cas où le brin raterait la crosse (il redécolle alors aussitôt). Quand le brin accroche, la décélération moyenne est d’environ 2,7 g : il faut moins de 3 secondes pour passer de plus de 250 km/h à l’arrêt (calcul à décélération constante ; la réalité a des pointes plus fortes).":"La catapulte à vapeur pousse l’avion de 0 à environ 250 km/h en 75 m : une accélération moyenne d’environ 3,3 g, environ 11 fois ce que sent un passager d’A320 au décollage. Le pilote est plaqué dans son siège, la tête contre l’appui-tête (calcul à accélération constante ; des pointes de 4 à 5 g sont citées)."};
const play=()=>{cancelAnimationFrame(raf);info();const k=+$("cps").value/10,t0=performance.now(),Tend=(mode?ARR.T:CAT.T)+1.6,tstart=mode?-1.6:-.4;$("cpsv").textContent="× "+k.toLocaleString("fr-FR");
 if(RM){draw(mode?ARR.T:CAT.T);return}
 const st=n=>{const t=tstart+(n-t0)/1000*k;draw(Math.min(t,Tend));if(t<Tend)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)};
$("cpm").querySelectorAll("button[data-m]").forEach(b=>b.onclick=()=>{mode=+b.dataset.m;$("cpm").querySelectorAll("button[data-m]").forEach(x=>x.classList.toggle("on",x==b));play()});
$("cpr").onclick=play;$("cps").addEventListener("input",play);
draw(-.4);info();$("cpsv").textContent="× 0,4";
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)play();else{cancelAnimationFrame(raf)}}),{threshold:.5}).observe(box);
})();
