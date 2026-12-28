/* ===== Page : Rayon d'action ===== */
SE("rysee",["{decollage|Cet avion peut-il décoller d’ici ?}","{aeroports|Aéroports}","{liners|Avions de ligne}","{transport|Transport et ravitailleurs}","{conso|Consommation par passager}"]);
(()=>{const svg=$("rymap");const fm=n=>n.toLocaleString("fr-FR",{maximumFractionDigits:0});
 /* [id, nom, portée annoncée (km), précision, fiabilité 1 = valeur constructeur recoupée] */
 const AC=AVI.ray();
 /* une couleur propre à chaque avion (teintes réparties selon l'angle d'or) : deux avions ne partagent jamais la même */
 const COL=AC.map((a,i)=>"hsl("+Math.round((i*137.508+25)%360)+" 85% 62%)");
 const WP=(lo,la)=>{const p=la*Math.PI/180;return[500+lo*(2.71381873-.413749749*p*p-.0372533282*p**4),260.02432747-179.73260463*p-4.37599424*p**3+5.51023973*p**5]};
 const BASES=AIRP.map(a=>[a.i,a.n,a.lon,a.lat]).concat(FRAP.filter(f=>!AIRP.some(a=>a.i==f[0])).map(f=>[f[0],f[1],f[2],f[3]]));
 $("rybase").innerHTML=BASES.map((b,i)=>'<option value="'+i+'">'+b[1]+" ("+b[0]+")</option>").join("");$("rybase").value=BASES.findIndex(b=>b[0]=="CDG");
 const ch=$("rych");AC.forEach((a,i)=>{const b=document.createElement("button");b.innerHTML='<i class="ryd" style="background:'+COL[i]+'"></i>'+a[1]+" · "+fm(a[2])+" km";b.dataset.i=i;ch.append(b)});
 let sel=["a320n","b77w","rafale"],mode=1;const R=Math.PI/180;
 const dist=(a,b,c,d)=>{const p=(c-a)*R,q=(d-b)*R,h=Math.sin(q/2)**2+Math.cos(b*R)*Math.cos(d*R)*Math.sin(p/2)**2;return 12742*Math.asin(Math.sqrt(h))};
 const dest=(lo,la,km,th)=>{const dl=km/6371,f=la*R,l0=lo*R,f2=Math.asin(Math.sin(f)*Math.cos(dl)+Math.cos(f)*Math.sin(dl)*Math.cos(th)),l2=l0+Math.atan2(Math.sin(th)*Math.sin(dl)*Math.cos(f),Math.cos(dl)-Math.sin(f)*Math.sin(f2));return[((l2/R+540)%360)-180,f2/R]};
 const circle=(lo,la,km)=>{let d="",px=null;for(let t=0;t<=360;t+=2){const[a,b]=dest(lo,la,km,t*R),[x,y]=WP(a,b);d+=(px===null||Math.abs(x-px)>300?"M":"L")+x.toFixed(1)+" "+y.toFixed(1);px=x}return d};
 svg.innerHTML='<path class="sph" d="'+MAPD.sphere+'"/><path class="grt" d="'+MAPD.grat+'"/><path class="lnd" d="'+MAPD.land+'"/><g id="rycir"></g><g id="rylab"></g><g id="rypts"></g>';
 function draw(){const bs=BASES[+$("rybase").value];let g="",L="",T="";const placed=[];
  ch.querySelectorAll("button").forEach(b=>b.classList.toggle("on",sel.includes(AC[+b.dataset.i][0])));
  const order=sel.map(id=>AC.findIndex(a=>a[0]==id)).sort((a,b)=>AC[b][2]-AC[a][2]);
  order.forEach((ix,k)=>{const a=AC[ix],c=COL[ix],km=a[2]/mode;g+='<path d="'+circle(bs[2],bs[3],km)+'" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round"/>';
   /* étiquette posée directement sur la ligne : on cherche un point visible, loin des autres étiquettes */
   let best=null;for(let s=0;s<72&&!best;s++){const th=((k*47+20+s*5)%360)*R,[a2,b2]=dest(bs[2],bs[3],km,th),[x,y]=WP(a2,b2);if(x>70&&x<930&&y>24&&y<496&&placed.every(q=>Math.hypot(q[0]-x,q[1]-y)>34))best=[x,y]}
   if(best){placed.push(best);T+='<text x="'+best[0].toFixed(1)+'" y="'+(best[1]-5).toFixed(1)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="'+c+'" stroke="#07101f" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">'+a[1].replace(/ \(.*$/,"")+"</text>"}
   AIRP.forEach(x=>{if(dist(bs[2],bs[3],x.lon,x.lat)<=km){const[u,v]=WP(x.lon,x.lat);g+='<circle cx="'+u+'" cy="'+v+'" r="3.5" fill="'+c+'" stroke="#fff" stroke-width=".8"/>'}});
   const n=AIRP.filter(x=>dist(bs[2],bs[3],x.lon,x.lat)<=km&&x.i!=bs[0]).length,tot=AIRP.filter(x=>x.i!=bs[0]).length;
   L+='<div class="ryrow"><i style="background:'+c+'"></i><b>'+a[1]+"</b><span>"+fm(km)+" km"+(mode==2?" de rayon (portée "+fm(a[2])+" km)":" de portée")+(a[3]?" · "+a[3]:"")+(a[4]?"":" *")+"</span><em>atteint "+n+" des "+tot+" autres grands aéroports</em></div>"});
  $("rycir").innerHTML=g;$("rylab").innerHTML=T;const[x,y]=WP(bs[2],bs[3]);$("rypts").innerHTML=AIRP.map(a=>{const q=WP(a.lon,a.lat);return'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="2.1" fill="#e6efff" fill-opacity=".75"/>'}).join("")+'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="#fff" stroke="#0b1226" stroke-width="1.5"/><text x="'+(x+8).toFixed(1)+'" y="'+(y-7).toFixed(1)+'" font-size="12" font-weight="700" fill="#fff" stroke="#0b1226" stroke-width="3" paint-order="stroke">'+bs[1].split("-")[0]+"</text>";
  $("rylist").innerHTML=L||"<p class=\"vst\">Choisis au moins un avion.</p>"}
 ch.onclick=e=>{const b=e.target.closest("button");if(!b)return;const id=AC[+b.dataset.i][0],k=sel.indexOf(id);if(k>=0)sel.splice(k,1);else{if(sel.length>=8)sel.shift();sel.push(id)}draw()};
 $("rymode").onclick=e=>{const b=e.target.closest("button");if(!b)return;mode=+b.dataset.m;$("rymode").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));draw()};$("rybase").onchange=draw;draw();
 $("rysrc").textContent="Les cercles sont tracés sur la sphère (distance du grand cercle, rayon terrestre 6 371 km) puis projetés sur la carte : ils paraissent déformés, mais toutes les distances à la base sont exactes. Portées annoncées par les constructeurs, hors réserves et vent ; les valeurs marquées * ne sont pas recoupées. Un aller-retour sans escale exige la moitié de la portée dans chaque sens, au mieux. Les 20 plus grands aéroports sont les points blancs. Chaque avion a sa propre couleur, la même dans le bouton, sur la carte et dans la liste.";window.RYX={BASES,circle,dest,dist,AC,WP}})();

addEventListener("load",()=>{const ch=$("rych"),m=$("rymap").parentNode,g=document.createElement("div"),side=document.createElement("div"),q=document.createElement("input");g.className="ryg";q.type="search";q.placeholder="Chercher un avion…";q.oninput=()=>ch.querySelectorAll("button").forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q.value.toLowerCase()));m.before(g);side.append(q,ch);g.append(side,m)});
