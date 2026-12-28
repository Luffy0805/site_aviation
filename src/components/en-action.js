/* ===== « Cet avion en action » : bloc replié sur les fiches (même mécanique que Savoirs : <details>) =====
   Construit à la première ouverture, avec les vraies données (AVI) et les fonctions exposées par les pages
   Ordres de grandeur (SILX), Rayon d’action (RYX) et Décollage (DCX).
   cfg = {sil:id silhouette, ray:id rayon, dec:id décollage, dn:remarque sur le décollage} ; une section sans donnée est omise. */
function ACTION(fid,cfg){ADD(fid,"Cet avion en action",el=>actMount(el,cfg))}
function actMount(el,cfg){
 {
  el.innerHTML='<details class="act"><summary>Déplier : silhouette à l’échelle, rayon d’action, décollage</summary><div class="actb"></div></details>';
  const d=el.firstChild;let done=0;
  d.addEventListener("toggle",()=>{if(d.open&&!done){done=1;actBuild(d.querySelector(".actb"),cfg)}});
 }
}
function actBuild(box,c){
 const fr=(n,d)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
 const sec=(t,h)=>{const s=document.createElement("div");s.className="acs";s.innerHTML="<h4>"+t+"</h4>"+h;box.append(s);return s};
 const miss=[];
 /* 1. silhouette à l’échelle */
 const X=window.SILX,a=X&&c.sil&&X.AC.find(q=>q[0]==c.sil);
 if(a){const rid={a320:"a380",reaper:"c172",f22:"rafale",gripen:"rafale"}[c.sil]||"a320",r=X.AC.find(q=>q[0]==rid),L=[a,r],COL=["#ffb347","#4aa3ff"];
  const s=Math.min(500/(a[3]+r[3]+40),230/Math.max(a[2],r[2])),W=560,tw=(a[3]+r[3])*s+40,x0=(W-tw)/2,top=30;let g="",x=x0;
  L.forEach((q,i)=>{const sh=X.shape(q[2],q[3],q[4]),cx=x+q[3]*s/2;
   g+='<g transform="translate('+cx.toFixed(1)+' '+top+') scale('+s.toFixed(3)+')"><path d="'+sh.d+'" fill="#0d1628" fill-opacity=".9" stroke="'+COL[i]+'" stroke-width="'+(1.6/s).toFixed(3)+'" stroke-linejoin="round"/></g>';
   g+='<text x="'+cx.toFixed(1)+'" y="'+(top+q[2]*s+16).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="600" fill="'+COL[i]+'">'+q[1]+'</text><text x="'+cx.toFixed(1)+'" y="'+(top+q[2]*s+30).toFixed(1)+'" text-anchor="middle" font-size="10.5" fill="#8fa1c0">'+fr(q[3],1)+" m d’envergure × "+fr(q[2],1)+" m</text>";
   x+=q[3]*s+40});
  const H=top+Math.max(a[2],r[2])*s+54,bar=[5,10,20,50].find(v=>v*s>40&&v*s<200)||10;
  g+='<path d="M24 '+(H-14)+"h"+bar*s+"M24 "+(H-20)+"v12M"+(24+bar*s)+" "+(H-20)+'v12" stroke="#cfe0f5" stroke-width="1.5"/><text x="24" y="'+(H-26)+'" font-size="11" fill="#cfe0f5">'+bar+" m</text>";
  sec("Sa taille réelle","<svg viewBox=\"0 0 560 "+(H+6)+"\" class=\"acsv\" role=\"img\" aria-label=\"Silhouettes à l’échelle\">"+g+"</svg><p class=\"vst\">"+a[1]+" fait "+fr(a[3]/r[3],2)+" fois l’envergure et "+fr(a[2]/r[2],2)+" fois la longueur "+(/^[AEIOUH]/.test(r[1])?"d’":"de ")+r[1]+" (même échelle, vue de dessus).</p>")
 }else miss.push("silhouette");
 /* 2. rayon d’action */
 const Y=window.RYX,ay=Y&&c.ray&&Y.AC.find(q=>q[0]==c.ray);
 if(ay){const s=sec("Jusqu’où il peut aller",'<label>Depuis <select class="acb"></select></label><div class="chips acm"><button class="on" data-m="1">Aller simple</button><button data-m="2">Aller-retour</button></div><svg viewBox="0 0 1000 520" class="acmap" role="img" aria-label="Cercle de portée"></svg><p class="vst"></p>');
  const sel=s.querySelector("select"),svg=s.querySelector("svg"),st=s.querySelector("p.vst");let m=1;
  sel.innerHTML=Y.BASES.map((b,i)=>'<option value="'+i+'">'+b[1]+" ("+b[0]+")</option>").join("");sel.value=Y.BASES.findIndex(b=>b[0]=="CDG");
  svg.innerHTML='<path class="sph" d="'+MAPD.sphere+'"/><path class="grt" d="'+MAPD.grat+'"/><path class="lnd" d="'+MAPD.land+'"/><g class="acg"></g>';
  const draw=()=>{const bs=Y.BASES[+sel.value],km=ay[2]/m,[x,y]=Y.WP(bs[2],bs[3]);
   const n=AIRP.filter(q=>Y.dist(bs[2],bs[3],q.lon,q.lat)<=km&&q.i!=bs[0]).length,tot=AIRP.filter(q=>q.i!=bs[0]).length;
   svg.querySelector(".acg").innerHTML='<path d="'+Y.circle(bs[2],bs[3],km)+'" fill="#ffb34722" stroke="#ffb347" stroke-width="2.4" stroke-linejoin="round"/>'+AIRP.map(q=>{const p=Y.WP(q.lon,q.lat);return'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.1" fill="#e6efff" fill-opacity=".75"/>'}).join("")+'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="#fff" stroke="#0b1226" stroke-width="1.5"/>';
   st.textContent=fr(km)+" km de "+(m==2?"rayon (portée "+fr(ay[2])+" km)":"portée")+(ay[3]?" · "+ay[3]:"")+(ay[4]?"":" *")+" : atteint "+n+" des "+tot+" autres grands aéroports."};
  s.querySelector(".acm").onclick=e=>{const b=e.target.closest("button");if(!b)return;m=+b.dataset.m;s.querySelectorAll(".acm button").forEach(q=>q.classList.toggle("on",q==b));draw()};sel.onchange=draw;draw();
 }else miss.push("rayon d’action");
 /* 3. décollage */
 const Z=window.DCX,ad=Z&&c.dec&&Z.AC.find(q=>q[0]==c.dec);
 if(ad){const kg=ad[3]<5,lo=ad[2]+.12*(ad[3]-ad[2]),hi=ad[3],step=hi<5?.005:hi<50?.1:.5,mu=v=>kg?fr(v*1000)+" kg":fr(v,v<50?1:0)+" t";
  const s=sec("Peut-il décoller d’ici ?",'<label>Piste <select class="acp"></select></label><label>Masse au décollage <b class="acmv"></b><input type="range" class="acm2"></label><label>Température <b class="actv"></b><input type="range" class="act2" min="-10" max="45" step="1" value="15"></label><div class="acrw"><i class="acr1"></i><i class="acr2"></i></div><p class="vst"></p>');
  const sel=s.querySelector(".acp"),M=s.querySelector(".acm2"),T=s.querySelector(".act2"),st=s.querySelector("p.vst"),r1=s.querySelector(".acr1"),r2=s.querySelector(".acr2");
  sel.innerHTML=Z.PIS.map((q,i)=>'<option value="'+i+'">'+q[1]+" · "+fr(q[2])+" m · "+fr(q[3])+" m d’altitude</option>").join("");
  M.min=lo.toFixed(3);M.max=hi;M.step=step;M.value=Math.round((lo+.75*(hi-lo))/step)*step;
  const upd=()=>{const p=Z.PIS[+sel.value],L=p[2],H=p[3],t=+T.value,m=+M.value,sg=Z.sigma(H,t),need=Z.req(ad,m,sg),k=ad[4]*Math.pow(sg,-1.8),mx=Math.min(hi,hi*Math.sqrt(L/k)),ok=need<=L,tot=Math.max(L,need);
   s.querySelector(".acmv").textContent=mu(m);s.querySelector(".actv").textContent=t+" °C";
   r1.style.width=(L/tot*100)+"%";r2.style.width=(need/tot*100)+"%";r2.style.background=ok?(need>.85*L?"#ffd84d":"#5fd0a0"):"#ff7a7a";
   st.textContent=(mx<lo?"Non : même presque vide, il ne décollerait pas ici. ":ok?(need>.85*L?"Oui, mais juste. ":"Oui. ")+"":"Non. ")+"Il lui faut environ "+fr(need)+" m ; la piste en offre "+fr(L)+" m."+(!ok&&mx>=lo?" Il faudrait alléger à "+mu(mx)+" au plus.":"")+(p[4]?" "+p[4]:"")+(c.dn?" "+c.dn:"")};
  [sel,M,T].forEach(q=>q.oninput=upd);upd();
 }else miss.push("décollage");
 if(miss.length)sec("Pas encore disponible",'<p class="vst">'+miss.join(", ")+" : les chiffres de cet avion ne sont pas encore recoupés, je ne les affiche donc pas.</p>");
 const l=document.createElement("p");l.className="src";l.innerHTML='Version complète : <a href="#decollage">simulateur de décollage</a> · <a href="#rayon">carte du rayon d’action</a> · <a href="#ordres">comparer les tailles</a>';box.append(l);
}
