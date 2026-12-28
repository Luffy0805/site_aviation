/* ===== Fiche : Antonov An-225 ===== */
FI.push({
  id:"an225",
  c:"civil",
  hide:1,
  kw:"an225 an-225 antonov mriya bourane hostomel cargo géant six réacteurs",
  t:"Antonov An-225 Mriya",
  d:"L’avion le plus lourd ayant jamais volé.",
  sub:"Six réacteurs, 88,4 m d’envergure, 640 t au décollage : un cargo construit à un seul exemplaire.",
  pres:["L’An-225 « Mriya » (« rêve » en ukrainien) est une version agrandie de l’An-124, conçue pour porter la navette soviétique Bourane sur son dos. Il a volé pour la première fois le 21 décembre 1988.","Après la fin de l’Union soviétique, il reste longtemps au sol, puis reprend du service en 2001 comme cargo d’Antonov Airlines pour les chargements hors gabarit. Son nez se relève pour charger la soute par l’avant.","Il est détruit à Hostomel, près de Kiev, le 27 février 2022. Une deuxième cellule, commencée, n’a jamais été terminée."],
  spec:[
    ["Longueur","84 m"],["Envergure","88,4 m"],["Hauteur","18,1 m"],["Surface alaire","905 m²"],
    ["Masse à vide","environ 285 t (de 175 à 350 t selon les publications) *"],["Masse maximale au décollage","640 t"],
    ["Moteurs","6 × Progress D-18T, environ 229 kN chacun"],["Soute","43,35 × 6,4 × 4,4 m, 1 300 m³"],
    ["Charge record","253,8 t (11 septembre 2001)"],["Équipage","6"],["Roues","32"],
    ["Vitesse de croisière","environ 800 km/h *"],["Distance franchissable","environ 4 000 km à pleine charge, 15 400 km à vide *"]
  ],
  tl:[
    ["21 décembre 1988","Premier vol."],["22 mars 1989","Série de records en un seul vol, avec 156 t à bord."],
    ["1989","Vols avec la navette Bourane, présentation au salon du Bourget."],["2001","Reprise de service comme cargo d’Antonov Airlines."],
    ["11 septembre 2001","253,8 t soulevées : record de charge."],["2020","Transport de matériel médical pendant la pandémie."],["27 février 2022","Détruit à Hostomel."]
  ],
  see:["{a380|Airbus A380}","{b747|Boeing 747}","{compar|Comparateur d’avions}","{ordres|Ordres de grandeur}","{transport|Transport militaire}"],
  charts(){
    const fr=(n,d=1)=>n.toLocaleString("fr-FR",{maximumFractionDigits:d}),sil=id=>SILX.AC.find(q=>q[0]==id);
    ADDTOP("an225","Chiffres clés",el=>el.innerHTML=NUMS([["640 t","au décollage"],["88,4 m","d’envergure"],["6","réacteurs"],["253,8 t","de charge record"]]));
    ADD("an225","Face aux géants",el=>el.innerHTML='<svg id="ansvg" viewBox="0 0 900 320" role="img" aria-label="An-225, A380 et 747-8 à la même échelle">'+[["an225","#ffb347",150],["a380","#4aa3ff",450],["b747","#5fd0a0",750]].map(([id,c,x])=>{const a=sil(id),sh=SILX.shape(a[2],a[3],a[4]);return'<g class="ang"><g transform="translate('+x+' 6) scale(3)"><path d="'+sh.d+'" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-width=".5" stroke-linejoin="round"/></g><text x="'+x+'" y="285" text-anchor="middle" fill="'+c+'" font-size="15" font-weight="700">'+a[1]+'</text><text x="'+x+'" y="305" text-anchor="middle" fill="#8fa1c0" font-size="12">'+fr(a[3])+" m × "+fr(a[2])+" m</text></g>"}).join("")+"</svg>","Même échelle. Passe sur un avion pour l’isoler.");
    ADD("an225","Une soute plus longue que le premier vol",el=>{const m=17,x0=60;let g="";for(let i=0;i<=45;i+=5)g+='<path d="M'+(x0+i*m)+' 132V140" stroke="#8fa1c0"/><text x="'+(x0+i*m)+'" y="156" text-anchor="middle" font-size="11" fill="#8fa1c0">'+i+" m</text>";
      el.innerHTML='<svg id="ansoute" viewBox="0 0 900 164" role="img" aria-label="Soute comparée au premier vol des frères Wright"><path d="M'+x0+" 136H"+(x0+45*m)+'" stroke="#8fa1c0" fill="none"/>'+g+'<rect x="'+x0+'" y="22" width="'+43.35*m+'" height="44" rx="6" fill="#ffb347" fill-opacity=".18" stroke="#ffb347"/><text x="'+(x0+43.35*m/2)+'" y="49" text-anchor="middle" font-size="14" font-weight="700" fill="#ffb347">Soute de l’An-225 : 43,35 m</text><rect x="'+x0+'" y="82" width="'+37*m+'" height="32" rx="6" fill="#4aa3ff" fill-opacity=".18" stroke="#4aa3ff"/><text x="'+(x0+37*m/2)+'" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#4aa3ff">Premier vol des frères Wright : environ 37 m</text></svg>'});
    ADD("an225","Ce que représentent 253,8 t",el=>{el.innerHTML='<div class="anp">'+[["a320","Airbus A320 à vide"],["rafale","Rafale à vide"],["q400","Dash 8 Q400 à vide"]].map(([id,t])=>{const v=AVI.get(id).vide,n=253.8/v,k=Math.round(n),a=SILX.AC.find(q=>q[0]==id),sh=SILX.shape(a[2],a[3],a[4]),ic='<svg width="22" height="26" viewBox="'+(-a[3]/2)+" 0 "+a[3]+" "+a[2]+'"><path d="'+sh.d+'" fill="#ffb347" fill-opacity=".25" stroke="#ffb347" stroke-width="'+(a[2]/40)+'"/></svg>';return'<div class="card st"><h3>≈ '+k+" "+t+'</h3><div class="ani">'+ic.repeat(k)+"</div><p>"+v.toLocaleString("fr-FR",{maximumFractionDigits:2})+" t l’unité</p></div>"}).join("")+"</div>"});
    ACTION("an225",{sil:"an225",ray:"an225",dec:"an225"});
  }
});
