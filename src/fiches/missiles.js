/* ===== Fiche : Missiles et armement ===== */
/* Carte des portées : cercles autour d'une base française, à l'échelle de la carte des bases (PX : ≈ 0,495 px par km) */
function MISSMAP(el){const KM=.495,MR=[["MICA",80,"≈ 80 km (version radar)"],["Meteor",110,"plus de 100 km"],["AASM Hammer",70,"15 à plus de 70 km"],["Exocet AM39",60,"≈ 50 à 70 km"],["SCALP-EG",250,"plus de 250 km"],["AIM-120",130,"100 à 160 km"],["PL-15",200,"≈ 200 km (estimation)"],["R-77",95,"≈ 80 à 110 km"],["AIM-9X",30,"quelques dizaines de km"]];
 const COL=MR.map((m,i)=>"hsl("+Math.round((i*137.508+15)%360)+" 85% 62%)"),CT=[["Paris",2.35,48.86],["Lille",3.06,50.63],["Strasbourg",7.75,48.58],["Lyon",4.84,45.76],["Marseille",5.37,43.3],["Toulouse",1.44,43.6],["Bordeaux",-.58,44.84],["Nantes",-1.55,47.22],["Londres",-.13,51.51],["Bruxelles",4.35,50.85],["Francfort",8.68,50.11],["Genève",6.14,46.2],["Barcelone",2.17,41.39]];
 const R=Math.PI/180,dist=(a,b,c,d)=>{const p=(c-a)*R,q=(d-b)*R,h=Math.sin(q/2)**2+Math.cos(b*R)*Math.cos(d*R)*Math.sin(p/2)**2;return 12742*Math.asin(Math.sqrt(h))};
 let sel=["MICA","Meteor","AASM Hammer","SCALP-EG"],bi=BS.findIndex(b=>b[0]=="Saint-Dizier");
 el.innerHTML='<div class="vz"><label>Base de départ <select id="mmb">'+BS.map((b,i)=>"<option value=\""+i+"\">"+b[0]+" ("+b[1]+")</option>").join("")+'</select></label></div><div class="chips" id="mmc"></div><svg id="mmsvg" viewBox="-10 -20 640 600" role="img" aria-label="Carte de France avec les portées des missiles autour d\'une base"></svg><div id="mml"></div>';
 const $$=id=>document.getElementById(id);$$("mmb").value=bi;
 MR.forEach((m,i)=>{const b=document.createElement("button");b.dataset.i=i;b.innerHTML='<i class="ryd" style="background:'+COL[i]+'"></i>'+m[0]+" · "+m[1]+" km";$$("mmc").append(b)});
 function draw(){const b=BS[+$$("mmb").value],[cx,cy]=PX(b[2],b[3]).map(Number);$$("mmc").querySelectorAll("button").forEach(x=>x.classList.toggle("on",sel.includes(MR[+x.dataset.i][0])));
  let g='<polygon points="'+FR2.map(p=>PX(...p)).join(" ")+'" fill="#12264a" stroke="#9db4d6" stroke-width="1.3" stroke-linejoin="round"/><polygon points="'+COR.map(p=>PX(...p)).join(" ")+'" fill="#12264a" stroke="#9db4d6" stroke-width="1.3" stroke-linejoin="round"/>',L="";
  CT.forEach(c=>{const[x,y]=PX(c[1],c[2]);g+='<circle cx="'+x+'" cy="'+y+'" r="2.5" fill="#e6efff"/><text x="'+(+x+5)+'" y="'+(+y+3.5)+'" font-size="10" fill="#cfe0f5" stroke="#0b1226" stroke-width="3" paint-order="stroke">'+c[0]+"</text>"});
  const order=MR.map((m,i)=>i).filter(i=>sel.includes(MR[i][0])).sort((a,c)=>MR[c][1]-MR[a][1]);
  order.forEach((i,k)=>{const m=MR[i],r=m[1]*KM,a=(-70+k*57)*R,ca=Math.cos(a),an=ca>.3?"start":ca<-.3?"end":"middle",ro=r+5;g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r.toFixed(1)+'" fill="'+COL[i]+'" fill-opacity=".07" stroke="'+COL[i]+'" stroke-width="2"/><text x="'+(cx+ca*ro).toFixed(1)+'" y="'+(cy+Math.sin(a)*ro+4).toFixed(1)+'" text-anchor="'+an+'" font-size="11.5" font-weight="700" fill="'+COL[i]+'" stroke="#0b1226" stroke-width="3.5" paint-order="stroke">'+m[0]+" · "+m[1]+" km</text>";
   const ok=CT.filter(c=>dist(b[2],b[3],c[1],c[2])<=m[1]).map(c=>c[0]);L+='<div class="ryrow"><i style="background:'+COL[i]+'"></i><b>'+m[0]+"</b><span>"+m[2]+"</span><em>"+(ok.length?"atteint : "+ok.join(", "):"n’atteint aucune des villes repères")+"</em></div>"});
  g+='<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#fff" stroke="#0b1226" stroke-width="1.5"/><text x="'+(cx+8)+'" y="'+(cy-7)+'" font-size="12" font-weight="700" fill="#fff" stroke="#0b1226" stroke-width="3" paint-order="stroke">'+b[0]+"</text>";
  $$("mmsvg").innerHTML=g;$$("mml").innerHTML=L||'<p class="vst">Choisis au moins un missile.</p>'}
 $$("mmc").onclick=e=>{const b=e.target.closest("button");if(!b)return;const n=MR[+b.dataset.i][0],k=sel.indexOf(n);k>=0?sel.splice(k,1):sel.push(n);draw()};$$("mmb").onchange=draw;draw()}
/* Rafale à pleine charge : photo annotée (coordonnées en pixels de l'image d'origine, 1600 x 1066).
   Configuration « très lourdement armée » présentée par Dassault : 6 AASM Hammer, 4 MICA (2 IR + 2 EM), 2 Meteor, 3 réservoirs de 2 000 L. */
function RAFARM(el){
 const W=1024,H=683,R=19,F=W/1600,LW=520,L=[
  {k:"MICA IR ×2",s:"Infrarouge · ≈ 60 km * · 112 kg pièce",c:"#5fd0a0",t:[[710,64],[763,598]]},
  {k:"MICA EM ×2",s:"Radar actif · ≈ 80 km * · 112 kg pièce",c:"#4aa3ff",t:[[672,108],[713,534]]},
  {k:"AASM Hammer ×6",s:"Bombe guidée · 15 à 70 km · 340 kg pièce",c:"#ffb347",t:[[630,155],[640,487]]},
  {k:"Réservoirs ×3",s:"2 000 L chacun · 1 600 kg de carburant",c:"#c58bff",t:[[605,215],[562,317],[625,431]]},
  {k:"Meteor ×2",s:"Longue portée · > 100 km * · 190 kg pièce",c:"#ff7a7a",t:[[668,248],[682,386]]}];
 let g='<defs>'+L.map((l,i)=>'<marker id="rfa'+i+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="'+l.c+'"/></marker>').join("")+'</defs>';
 L.forEach((l,i)=>{const w=LW*F,h=76*F,x=24*F,y=(20+i*86)*F,[tx,ty]=l.t[0],sx=x+w,sy=y+h/2,dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy),ex=tx-dx/d*(R+3),ey=ty-dy/d*(R+3);
  g+='<line x1="'+sx.toFixed(1)+'" y1="'+sy.toFixed(1)+'" x2="'+ex.toFixed(0)+'" y2="'+ey.toFixed(0)+'" stroke="'+l.c+'" stroke-width="2.6" marker-end="url(#rfa'+i+')"/>';
  l.t.forEach(p=>g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+R+'" fill="'+l.c+'" fill-opacity=".14" stroke="'+l.c+'" stroke-width="2.6"/>');
  g+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="7" fill="#070c18" fill-opacity=".82" stroke="'+l.c+'" stroke-width="2"/><text x="'+(x+12).toFixed(1)+'" y="'+(y+21).toFixed(1)+'" font-size="20" font-weight="700" fill="'+l.c+'">'+l.k+'</text><text x="'+(x+12).toFixed(1)+'" y="'+(y+40).toFixed(1)+'" font-size="15.5" fill="#e6efff">'+l.s+'</text>'});
const MS=[["AASM Hammer 250 kg",6,340,"#ffb347"],["MICA",4,112,"#4aa3ff"],["Meteor",2,190,"#ff7a7a"],["Carburant des 3 réservoirs (2 000 L × 0,8 kg/L)",3,1600,"#c58bff"]],ext=MS.reduce((q,m)=>q+m[1]*m[2],0),VID=10300,INT=4700,MAXT=24500,TOT=VID+INT+ext,fk=n=>n.toLocaleString("fr-FR");
 const seg=[["Avion à vide *",VID,"#5b6b87"],["Carburant interne *",INT,"#8a6fd0"]].concat(MS.map(m=>[m[0].split(" (")[0].replace(" 250 kg",""),m[1]*m[2],m[3]])),bw=720;let bx=20,bs="";
 seg.forEach((q,i)=>{const w=q[1]/MAXT*bw;bs+='<rect x="'+bx.toFixed(1)+'" y="14" width="'+w.toFixed(1)+'" height="30" fill="'+q[2]+'" stroke="#070c18"><title>'+q[0]+" : "+fk(q[1])+" kg</title></rect>";bx+=w});
 bs+='<rect x="'+bx.toFixed(1)+'" y="14" width="'+(20+bw-bx).toFixed(1)+'" height="30" fill="none" stroke="#9db4d6" stroke-dasharray="4 4"/><text x="'+(20+bw)+'" y="62" text-anchor="end" font-size="12" fill="#9db4d6">masse max au décollage : '+fk(MAXT)+' kg *</text><text x="20" y="62" font-size="12" fill="#e6efff" font-weight="700">total ≈ '+fk(TOT)+' kg</text>';
 const mt='<div class="rafm"><svg viewBox="0 0 760 72" role="img" aria-label="Répartition de la masse au décollage du Rafale armé">'+bs+'</svg><p class="lgd">'+seg.map(q=>'<b style="background:'+q[2]+'"></b>'+q[0]).join("")+'</p><div class="tw"><table><tr><th>Élément</th><th>Nombre</th><th>Masse unitaire</th><th>Masse totale</th></tr>'+MS.map(m=>"<tr><td>"+m[0]+"</td><td>"+m[1]+"</td><td>"+fk(m[2])+" kg</td><td><b>"+fk(m[1]*m[2])+" kg</b></td></tr>").join("")+'<tr><td><b>Charge externe</b></td><td></td><td></td><td><b>≈ '+fk(ext)+' kg</b></td></tr><tr><td>Avion à vide *</td><td></td><td></td><td>≈ '+fk(VID)+' kg</td></tr><tr><td>Carburant interne *</td><td></td><td></td><td>≈ '+fk(INT)+' kg</td></tr><tr><td><b>Masse au décollage</b></td><td></td><td></td><td><b>≈ '+fk(TOT)+" kg</b> (marge ≈ "+fk(MAXT-TOT)+' kg)</td></tr></table></div></div>';
 el.innerHTML='<div class="raf-annot"><img src="images/missiles/rafale-arme.jpg" alt="Rafale armé : trois réservoirs, six bombes AASM Hammer, quatre MICA et deux Meteor" onerror="this.closest(\'.blk\').remove()"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Annotations : types de missiles, bombes et réservoirs">'+g+'</svg></div>'+mt}

FI.push({
  id:"missiles",
  c:"militaire",
  t:"Missiles et armement",
  d:"Portées, types et avions porteurs.",
  sub:"Les ordres de grandeur des principaux missiles : les portées réelles dépendent de la version et du profil de tir.",
  tab:[
    ["Missile","Origine","Type","Porté par"],
    [
      ["Meteor","Europe (MBDA)","Air-air longue portée, statoréacteur","{rafale|Rafale}, {typhoon|Typhoon}, Gripen"],
      ["MICA","France (MBDA)","Air-air moyenne portée, radar ou infrarouge","{rafale|Rafale}, {mirage|Mirage 2000-5}"],
      ["AIM-120 AMRAAM","États-Unis","Air-air moyenne à longue portée","F-16, F-15, {f22|F-22}, {f35|F-35}"],
      ["AIM-9X Sidewinder","États-Unis","Air-air courte portée, infrarouge","F-16, F-15, F-22, F-35"],
      ["R-77","Russie","Air-air moyenne portée","Su-35, MiG-29"],
      ["PL-15","Chine","Air-air longue portée","J-20, J-16"],
      ["SCALP-EG","France et Royaume-Uni (MBDA)","Missile de croisière","{rafale|Rafale}, {mirage|Mirage 2000D}"],
      ["AASM Hammer","France (Safran)","Bombe guidée modulaire","{rafale|Rafale}"],
      ["Exocet AM39","France (MBDA)","Antinavire","{rafale|Rafale M}"]
    ]
  ],
  bars:[
    "Portées comparées (km, ordres de grandeur)",
    [
      ["PL-15",200,"environ 200 (estimation)"],
      ["SCALP-EG",250,"plus de 250"],
      ["AIM-120",130,"100 à 160 selon la version"],
      ["Meteor",110,"plus de 100"],
      ["R-77",95,"environ 80 à 110"],
      ["MICA",80,"environ 80"],
      ["AASM Hammer",70,"15 à plus de 70"],
      ["Exocet AM39",60,"environ 50 à 70"],
      ["AIM-9X",30,"quelques dizaines"]
    ]
  ],
  charts(){
    ADDTOP("missiles","Un Rafale à pleine charge : qui porte quoi ?",el=>RAFARM(el),"Configuration « très lourdement armée » annoncée par Dassault : 6 bombes AASM Hammer, 4 MICA (2 infrarouges, 2 à radar), 2 Meteor et 3 réservoirs de 2 000 L. Les cercles marquent tous les exemplaires, la flèche en désigne un. Masses unitaires : AASM Hammer 250 kg ≈ 340 kg (Safran, presse spécialisée), MICA 112 kg (DGA), Meteor 190 kg (MBDA, presse). Carburant : 2 000 L × 0,8 kg/L ; la masse des réservoirs vides, des pylônes et du canon n’est pas comptée. * Avion à vide (≈ 10,3 t), carburant interne (≈ 4,7 t) et masse maximale (24,5 t) : ordres de grandeur non recoupés. Sources : Dassault Aviation et Safran (AASM : environ 15 km largué bas, plus de 70 km largué haut). * Portées des MICA (≈ 60 km IR, ≈ 80 km EM) : valeurs publiées non officielles ; Meteor : plus de 100 km selon MBDA, davantage selon la presse spécialisée. La répartition IR / EM (IR en bout d’aile) est déduite de l’emport habituel, non lue sur l’image.");
    ADD("missiles","Jusqu’où portent-ils ? Les portées sur la carte",el=>MISSMAP(el),"Cercles centrés sur la base choisie, à l’échelle de la carte (la distance est la portée de chaque missile en ligne droite). Les portées réelles dépendent de la version, de l’altitude et de la vitesse du tireur, du profil de tir et de la cible : ce sont des ordres de grandeur, comme dans le graphique ci-dessus. Villes repères : distance à vol d’oiseau.");
  },
  see:["{rafale|Rafale}","{typhoon|Typhoon}","{chasseurs|Comparatif des chasseurs}"]
});
