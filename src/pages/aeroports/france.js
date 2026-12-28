/* ===== Aéroports : la carte du monde se resserre sur la France (bouton Monde / France, zoom animé) =====
   Projection de la carte du monde retrouvée sur les 20 aéroports (écart < 0,1 point de carte) :
   x = 500 + lon·(2,7138 − 0,41375·φ² − 0,037253·φ⁴) ; y = 260,024 − 179,733·φ − 4,376·φ³ + 5,510·φ⁵ (φ en radians). */
/* [IATA, nom, longitude, latitude, passagers 2025 en millions (null = non renseigné), évolution 2025/2024 en %, position de l'étiquette] */
const FRAP=[
 ["CDG","Paris-Charles de Gaulle",2.548,49.010,72.0,2.5,"e"],["ORY","Paris-Orly",2.379,48.723,34.9,5.4,"b"],["NCE","Nice-Côte d’Azur",7.216,43.658,15.2,3.2,"w"],
 ["MRS","Marseille-Provence",5.221,43.439,11.3,1.1,"b"],["LYS","Lyon-Saint-Exupéry",5.081,45.726,10.7,2.3,"e"],["BSL","Bâle-Mulhouse",7.529,47.590,9.6,8.0,"e"],
 ["TLS","Toulouse-Blagnac",1.364,43.629,7.6,-2.8,"w"],["NTE","Nantes-Atlantique",-1.611,47.153,7.2,2.6,"w"],["BVA","Paris-Beauvais",2.113,49.454,6.7,1.8,"w"],
 ["BOD","Bordeaux-Mérignac",-.716,44.828,5.9,-10.9,"w"],
 ["LIL","Lille-Lesquin",3.089,50.562,null,null,"e"],["SXB","Strasbourg",7.628,48.538,null,null,"e"],["MPL","Montpellier",3.963,43.576,null,null,"w"],
 ["RNS","Rennes",-1.735,48.070,null,null,"w"],["BES","Brest-Bretagne",-4.419,48.448,null,null,"e"],["TLN","Toulon-Hyères",6.146,43.097,null,null,"e"],
 ["BIQ","Biarritz",-1.523,43.468,null,null,"w"],["CFE","Clermont-Ferrand",3.169,45.786,null,null,"e"],["AJA","Ajaccio",8.803,41.924,null,null,"w"],["BIA","Bastia",9.484,42.553,null,null,"e"]];
const FRSH={CDG:"Roissy-CDG",ORY:"Orly",BVA:"Beauvais",BSL:"Bâle-Mulhouse",BOD:"Bordeaux",TLS:"Toulouse",LYS:"Lyon",NCE:"Nice",MRS:"Marseille",NTE:"Nantes",BES:"Brest",AJA:"Ajaccio",BIA:"Bastia"};
(()=>{const X=window.APX;if(!X)return;const{svg,AP,sec}=X,fm1=n=>n.toLocaleString("fr-FR",{minimumFractionDigits:1,maximumFractionDigits:1});
 const WP=(lo,la)=>{const p=la*Math.PI/180;return[500+lo*(2.71381873-.413749749*p*p-.0372533282*p**4),260.02432747-179.73260463*p-4.37599424*p**3+5.51023973*p**5]};
 const poly=P=>"M"+P.map(q=>WP(q[0],q[1]).map(v=>v.toFixed(2)).join(",")).join("L")+"Z";
 const WVB=[0,0,1000,520],FVB=[474,97.5,64,33.3],rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 /* couches ajoutées à la carte : contour détaillé de la France et aéroports français */
 svg.querySelector(".lnd").insertAdjacentHTML("afterend",'<path id="frland" d="'+poly(FR2)+poly(COR)+'"/>');
 svg.insertAdjacentHTML("beforeend",'<g id="fapts">'+FRAP.slice().sort((a,b)=>(b[4]||0)-(a[4]||0)).map(a=>{const[x,y]=WP(a[2],a[3]),r=a[4]?3+Math.sqrt(a[4])*1.25:3.5,p=a[6],ax=p=="e"?"start":p=="w"?"end":"middle",tx=p=="e"?r+4:p=="w"?-r-4:0,ty=p=="b"?r+12:4;
  return'<g class="fa'+(a[4]?"":" nodata")+'" data-i="'+FRAP.indexOf(a)+'" data-x="'+x.toFixed(2)+'" data-y="'+y.toFixed(2)+'"><circle class="fad" r="'+r.toFixed(1)+'"/><text class="fal" text-anchor="'+ax+'" x="'+tx+'" y="'+ty+'">'+(FRSH[a[0]]||a[1].split("-")[0])+'</text>'+(a[4]?'<text class="fav" text-anchor="'+ax+'" x="'+tx+'" y="'+(ty+11)+'">'+fm1(a[4])+' M</text>':"")+"</g>"}).join("")+"</g>");
 /* bouton Monde / France */
 const mapw=svg.closest(".mapw"),blk=mapw.closest(".blk"),h3=blk.querySelector("h3"),src=blk.querySelector("p.src"),sub=sec.querySelector("p.sub");
 const W_SUB=sub.textContent,W_SRC=src.textContent,F_SUB="Les principaux aéroports français en 2025 : trafic passagers des dix premiers (DGAC) et position des autres.",F_SRC="Molette ou boutons pour zoomer, glisser pour se déplacer. Survole un point pour voir le trafic. Source : DGAC, ministère de la Transition écologique (bulletin tendanCIEL, trafic 2025) pour les dix premiers ; les points bleus sont des aéroports dont le trafic n’est pas renseigné ici. Positions indicatives.";
 mapw.insertAdjacentHTML("beforebegin",'<div class="chips" id="apmode"><button class="on" data-m="w">Monde</button><button data-m="f">France</button></div>');
 let mode="w",busy=0;
 const anim=(to,ms,done)=>{const from=X.vb.slice();if(rm){X.vb=to.slice();X.draw();done&&done();return}const t0=performance.now();
  const step=t=>{let e=Math.min(1,(t-t0)/ms);e=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;const w=from[2]*Math.pow(to[2]/from[2],e),cx=(from[0]+from[2]/2)*(1-e)+(to[0]+to[2]/2)*e,cy=(from[1]+from[3]/2)*(1-e)+(to[1]+to[3]/2)*e;
   X.vb=[cx-w/2,cy-w*.26,w,w*.52];X.draw();if(e<1)requestAnimationFrame(step);else{X.vb=to.slice();X.draw();done&&done()}};requestAnimationFrame(step)};
 const setMode=m=>{if(m==mode||busy)return;mode=m;busy=1;const f=m=="f";$("apmode").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m==m));
  svg.classList.toggle("modefr",f);sec.dataset.apm=m;h3.textContent=f?"Carte de France":"Carte du monde";src.textContent=f?F_SRC:W_SRC;sub.textContent=f?F_SUB:W_SUB;AP.hidden=true;
  anim(f?FVB:WVB,1100,()=>busy=0)};
 $("apmode").onclick=e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.m)};
 $("mzr").addEventListener("click",e=>{if(mode=="f"){e.stopImmediatePropagation();setMode("w")}},true);
 /* info-bulle des aéroports français */
 svg.addEventListener("mousemove",e=>{const g=e.target.closest(".fa");if(!g||mode!="f")return;const a=FRAP[g.dataset.i];AP.dataset.i="fa"+g.dataset.i;
  AP.innerHTML='<div class="pinfo"><b>'+a[1]+" ("+a[0]+")</b>"+(a[4]?"n° "+(FRAP.filter(x=>x[4]).indexOf(a)+1)+" en France · "+fm1(a[4])+" millions de passagers en 2025 ("+(a[5]>0?"+":"")+fm1(a[5])+" % sur un an)":"<i>trafic non renseigné ici</i>")+"</div>";AP.hidden=false;
  const w=AP.offsetWidth,h=AP.offsetHeight;let x=e.clientX+22;if(x+w>innerWidth-10)x=e.clientX-22-w;AP.style.transform="translate("+Math.max(10,x)+"px,"+Math.max(10,Math.min(e.clientY-60,innerHeight-h-10))+"px)"});
 /* les blocs existants (classement mondial, photos, pistes, mouvements…) sont propres au monde ; les blocs français les remplacent en mode France */
 [...sec.children].forEach(b=>{if(b.classList.contains("blk")&&!b.contains(svg)&&!/Voir aussi/.test((b.querySelector("h3")||{}).textContent||""))b.classList.add("apw")});
 const R=FRAP.filter(a=>a[4]),tot=R.reduce((s,a)=>s+a[4],0),pa=R[0][4]+R[1][4],mn=R.reduce((m,a)=>a[5]<m[5]?a:m),mx=R.reduce((m,a)=>a[5]>m[5]?a:m);
 ADDTOP("aeroports","Chiffres clés France 2025",el=>el.innerHTML=NUMS([[fm1(R[0][4])+" millions","de passagers à Paris-CDG, 1ᵉʳ aéroport français"],[fm1(pa)+" millions","pour Paris-CDG et Orly réunis"],[fm1(tot)+" millions","pour les dix premiers aéroports"],[(mn[5]<0?"−":"+")+fm1(Math.abs(mn[5]))+" %","à "+FRSH[mn[0]]+", la plus forte baisse des dix"]]),"Source : DGAC, ministère de la Transition écologique (bulletin tendanCIEL, trafic 2025). Sommes calculées à partir des chiffres de la source.");
 ADD("aeroports","Le classement des aéroports français (millions de passagers)",el=>BARS(el,R.map((a,i)=>[(i+1)+". "+a[1]+" ("+a[0]+")",a[4]*1e6,fm1(a[4])+" M"])),"Source : DGAC, ministère de la Transition écologique, trafic 2025. Seuls les dix premiers sont chiffrés ici.");
 ADD("aeroports","Évolution du trafic en un an",el=>{el.innerHTML='<div class="tw"><table><tr><th>#</th><th>Aéroport</th><th>Passagers 2025</th><th>2025 / 2024</th></tr>'+R.map((a,i)=>"<tr><td>"+(i+1)+"</td><td><b>"+a[1]+"</b> ("+a[0]+")</td><td>"+fm1(a[4])+" M</td><td>"+(a[5]>0?"+":"")+fm1(a[5])+" %</td></tr>").join("")+"</table></div>"},"Plus forte hausse : "+FRSH[mx[0]]+" ("+(mx[5]>0?"+":"")+fm1(mx[5])+" %). Plus forte baisse : "+FRSH[mn[0]]+" ("+fm1(mn[5])+" %).");
 [...sec.children].forEach(b=>{if(b.classList.contains("blk")&&!b.classList.contains("apw")&&!b.contains(svg)&&!/Voir aussi/.test((b.querySelector("h3")||{}).textContent||""))b.classList.add("apf")});
 FRAP.forEach(a=>INDEX.push([a[1]+" ("+a[0]+")","Aéroport français"+(a[4]?" · "+fm1(a[4])+" M de passagers en 2025":""),"aeroports",(a[1]+" "+a[0]+" france aeroport").toLowerCase()]));
 INDEX.push(["Carte de France des aéroports","Bouton Monde / France sur la carte des aéroports","aeroports","aeroports france carte cdg orly nice lyon marseille toulouse bordeaux nantes bale mulhouse beauvais"])})();
