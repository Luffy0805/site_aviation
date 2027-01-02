/* ===== Fiche : Airbus A350 ===== */
FI.push({
  id:"a350",c:"civil",hide:1,
  kw:"airbus a350 a350-900 a350-1000 xwb long-courrier composite trent",
  t:"Airbus A350",
  d:"Le long-courrier d’Airbus en matériaux composites.",
  sub:"Biréacteur gros-porteur, décliné en A350-900 et A350-1000.",
  pres:["L’A350 est un biréacteur long-courrier à deux couloirs. Son fuselage et sa voilure font largement appel aux matériaux composites en fibre de carbone.","L’A350-900 entre en service avec Qatar Airways le 15 janvier 2015. L’A350-1000, plus long d’environ 7 m, suit en février 2018."],
  spec:[
    ["Longueur","66,8 m (900) · 73,8 m (1000)"],
    ["Envergure","64,75 m"],
    ["Hauteur","17,05 m (900) · 17,08 m (1000)"],
    ["Masse maximale au décollage","283 t (900) · 322 t (1000)"],
    ["Moteurs","2 Rolls-Royce Trent XWB-84 (900) ou XWB-97 (1000)"],
    ["Passagers en trois classes","300 à 350 (900) · 350 à 410 (1000)"],
    ["Portée","15 740 km (900) · 16 480 km (1000), données Airbus 2025"],
    ["Croisière","Mach 0,85"]
  ],
  tl:[
    ["1er décembre 2006","Lancement industriel de l’A350 XWB."],
    ["14 juin 2013","Premier vol, à Toulouse."],
    ["15 janvier 2015","Mise en service de l’A350-900, Qatar Airways."],
    ["24 novembre 2016","Premier vol de l’A350-1000."],
    ["Février 2018","Mise en service de l’A350-1000."]
  ],
  see:["{a380|Airbus A380}","{a320|Airbus A320}","{b777|Boeing 777}","{liners|Avions de ligne}"],
  charts(){
    ACTION("a350",{sil:"a350",ray:"a359",dec:"a359"});
    ADDTOP("a350","Chiffres clés",el=>el.innerHTML=NUMS([["64,75 m","d’envergure"],["322 t","au décollage (A350-1000)"],["410","passagers en trois classes (A350-1000)"],["16 480 km","de portée (A350-1000)"]]));
  }
});
