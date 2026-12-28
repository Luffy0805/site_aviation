/* ===== Page Patrouilles ===== */
/* Photos placées à la main : en haut, en colonne à droite des cartes (Blue Angels vertical, puis Patrouille Suisse dessous), puis le face-à-face */
const pfig=(f,c,r)=>'<figure'+(r?' style="aspect-ratio:'+r+'"':"")+'><img class="ld" onload="this.classList.remove(\'ld\')" src="images/'+encodeURI(f)+'" alt="'+c+'" loading="lazy" decoding="async" onerror="this.closest(\'figure\').remove()"><figcaption>'+c+'</figcaption></figure>';
$("ptop").innerHTML=[["patrouilles/patrouille-de-france.jpg","Patrouille de France"],["patrouilles/red-arrows.jpg","Red Arrows"],["patrouilles/frecce-tricolori.avif","Frecce Tricolori"],["patrouilles/snowbirds.jpg","Snowbirds"]].map(x=>pfig(x[0],x[1])).join("");
$("pside").innerHTML=pfig("patrouilles/blue-angels-vertical.webp","Blue Angels","0.6663")+pfig("patrouilles/patrouille-suisse.jpg","Patrouille Suisse","0.625");
$("pduo").innerHTML=pfig("patrouilles/blue-angels-x-thunderbirds.jpg","Blue Angels et Thunderbirds","3/2")+pfig("patrouilles/thunderbirds-collee.jpg","Thunderbirds","3/2");
/* Cartes : [nom, pays, création, avion, texte] */
const PA=[["Patrouille de France", "France, armée de l’Air et de l’Espace", "Nom donné le 17 mai 1953 ; unité actuelle à Salon-de-Provence depuis 1964", "Alpha Jet E : 8 en démonstration, 10 au total", "Elle a volé sur F-84G Thunderjet, Ouragan, Mystère IV puis Fouga Magister, avant l’Alpha Jet en 1981 (7 avions, un huitième en 1982). Base aérienne 701. Elle s’entraîne chaque printemps à Solenzara, en Corse, avant la saison des meetings."], ["Red Arrows", "Royaume-Uni, Royal Air Force", "1965", "BAE Hawk T1 : 9 avions", "Issue des Yellowjacks (Folland Gnat), devenus Red Arrows en 1965. Fumée rouge, blanche et bleue."], ["Frecce Tricolori", "Italie, Aeronautica Militare", "1961", "Aermacchi MB-339 : 10 avions", "Les « Flèches tricolores », parmi les plus grandes patrouilles d’Europe. Précédemment sur F-86 Sabre."], ["Blue Angels", "États-Unis, US Navy", "1946, base en Floride", "F/A-18 Hornet depuis 1987, aujourd’hui Super Hornet", "Le nom vient d’un bar de New York apprécié des pilotes. Distance minimale entre avions : environ 45 cm."], ["Thunderbirds", "États-Unis, US Air Force", "1953, base de Nellis (Nevada)", "F-16C/D : 6 en démonstration", "Contrairement à la plupart des équipes, elle vole sur un chasseur de première ligne. Elle a déjà volé de concert avec la Patrouille de France."], ["Patrouille Suisse", "Suisse, armée de l’air suisse", "1964", "Northrop F-5E Tiger II", "Un chasseur léger supersonique des années 1970, utilisé en démonstration. Le F-5 est un avion de {northrop|Northrop}, aussi utilisé comme avion d’entraînement et d’adversaire (agresseur) par plusieurs armées de l’air."], ["Snowbirds", "Canada, forces canadiennes", "1971 *", "Canadair CT-114 Tutor : 9 avions", "Neuf avions rouges et blancs, des appareils d’entraînement. Base de Moose Jaw (Saskatchewan)."], ["Rafale Solo Display", "France, armée de l’Air et de l’Espace", "Depuis 2009, quand l’armée de l’Air reprend les démonstrations des pilotes d’essai de Dassault", "Rafale C de démonstration, Rafale B en secours", "Basée à Saint-Dizier (BA 113), dans l’escadron de transformation Rafale. Un pilote, un coach et une cinquantaine de mécaniciens. Pilote 2026-2027 : le capitaine « Rocky ». Nouvelle livrée bleu-blanc-rouge dévoilée en avril 2026. Entraînement à Solenzara."], ["F-16 Viper Demo Team", "États-Unis, US Air Force (Air Combat Command)", "Depuis 2015", "Un F-16CM : base de Shaw (Caroline du Sud)", "Née quand les équipes Est et Ouest ont été arrêtées en 2013. Environ 25 meetings par an et des livrées spéciales : « Venom » en 2020, puis 2024 pour les 50 ans du F-16."], ["F-35A Demo Team", "États-Unis, US Air Force (Air Combat Command)", "Fin 2018 à Luke, à Hill depuis 2019", "Un F-35A : base de Hill (Utah)", "Un pilote et environ 11 techniciens. La démonstration s’appuie sur les grandes incidences plutôt que sur la vitesse pure. Hill abrite le 388th Fighter Wing, premier escadre opérationnelle de F-35A."]];
$("pgrid").innerHTML=PA.map(p=>`<div class="card st"><h3>${p[0]}</h3><p><b>Pays</b> : ${p[1]}</p><p><b>Création</b> : ${p[2]}</p><p><b>Avion</b> : ${p[3]}</p><p style="margin-top:8px">${lk(p[4])}</p></div>`).join("");
/* Comparatif : [nom, pays, année, avion, en démonstration, exact ?] */
const PT=[["Frecce Tricolori","Italie",1961,"MB-339",10,1],["Red Arrows","Royaume-Uni",1965,"Hawk T1",9,1],["Snowbirds","Canada",1971,"CT-114 Tutor",9,0],["Patrouille de France","France",1953,"Alpha Jet",8,1],["Thunderbirds","États-Unis",1953,"F-16C/D",6,1],["Blue Angels","États-Unis",1946,"F/A-18 Super Hornet",6,0],["Patrouille Suisse","Suisse",1964,"F-5E Tiger II",6,0]];
TB("ptab",["Patrouille","Pays","Année","Avion","En démonstration"],PT.map(p=>[p[0],p[1],p[2]+(p[0]=="Snowbirds"?" *":""),p[3],p[4]+(p[5]?"":" *")]));
BARS($("pbars"),PT.map(p=>[p[0]+(p[5]?"":" *"),p[4],p[4]+" avions",p[0]=="Patrouille de France"]));
TL("ptl",[["17 mai 1953","Quatre F-84G Thunderjet reçoivent le nom « Patrouille de France » à Maison-Blanche (Algérie). Le nom est officialisé le 14 septembre."],["1954","L’Ouragan remplace le Thunderjet."],["1957","L’équipe passe au Mystère IV."],["1964","Pour raisons budgétaires, l’équipe de Mystère IV est dissoute. La patrouille de l’école de l’Air, à Salon-de-Provence, devient la Patrouille de France, sur Fouga Magister."],["16 septembre 1980","Dernière démonstration des Fouga Magister (9 avions)."],["1981","Arrivée de l’Alpha Jet, avec 7 avions. Un huitième s’ajoute en 1982."],["1986","Passage au-dessus de New York."],["25 novembre 2009","Première patrouille acrobatique du monde commandée par une femme : Virginie Guyot."],["vers 2035","Retrait prévu de l’Alpha Jet, sans successeur annoncé."]]);
/* Formations : positions (x,y) de 9 avions, nez vers la droite */
(()=>{const dx=34,mk=f=>Array.from({length:9},(_,i)=>f(i));
 const F={"Diamant":[[0,0],[1,-1],[1,1],[2,-2],[2,0],[2,2],[3,-1],[3,1],[4,0]].map(p=>[250-p[0]*dx,110+p[1]*24]),
 "Delta":mk(i=>{if(!i)return[250,110];const k=Math.ceil(i/2),s=i%2?-1:1;return[250-k*dx,110+s*k*22]}),
 "Ligne":mk(i=>[210,110+(i-4)*22]),
 "Échelon":mk(i=>[260-i*27,26+i*21])};
 const T={"Diamant":"Losange compact : un chef, deux ailiers, puis des rangées de plus en plus serrées.","Delta":"En flèche : chaque avion se cale sur le précédent, du côté opposé à son voisin.","Ligne":"Tous de front : l’alignement doit être parfait, c’est ce qui se voit le mieux du sol.","Échelon":"En diagonale : chaque ailier se place derrière et à côté du précédent."};
 const sv=$("fmsvg"),X="http://www.w3.org/2000/svg",pl="M14 0 6-2-2-12-6-12-3-2-10-1-12-5-14-5-12 0-14 5-12 5-10 1-3 2-6 12-2 12 6 2Z";
 const ic=Array.from({length:9},(_,i)=>{const g=document.createElementNS(X,"g");g.setAttribute("class","fp"+(i?"":" lead"));g.innerHTML=`<path d="${pl}"/>`;sv.append(g);return g});
 const go=n=>{F[n].forEach((p,i)=>{ic[i].style.transform=`translate(${p[0]}px,${p[1]}px)`});[...$("fmb").children].forEach(b=>b.classList.toggle("on",b.textContent==n));$("fmt").textContent=T[n]};
 Object.keys(F).forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>go(n);$("fmb").append(b)});go("Diamant")})();

/* Comparatif élargi */
TB("pduel",["","Patrouille de France","Red Arrows","Frecce Tricolori","Blue Angels","Thunderbirds","Patrouille Suisse","Snowbirds"],[
["Pays","France","Royaume-Uni","Italie","États-Unis (Navy)","États-Unis (USAF)","Suisse","Canada"],
["Création","1953","1965","1961","1946","1953","1964","1971 *"],
["Avion","Alpha Jet E","Hawk T1","MB-339","F/A-18 Super Hornet","F-16C/D","F-5E Tiger II","CT-114 Tutor"],
["Type d’avion","Entraînement et appui","Entraînement","Entraînement","Chasseur de première ligne","Chasseur de première ligne","Chasseur léger","Entraînement"],
["Moteurs","2","1","1","2","1","2","1"],
["Masse maximale ≈","8 t","5,7 t","5,9 t","29,9 t","19,2 t","11,2 t","3,3 t"],
["Vitesse maximale ≈","1 000 km/h","1 040 km/h","900 km/h","Mach 1,8","Mach 2","Mach 1,6","750 km/h *"],
["Avions en démonstration","8","9","10","6 *","6","6 *","9"],
["Distance minimale entre avions","1,5 à 2 m","—","—","environ 45 cm","—","—","—"]]);
BARS($("pspd"),[["F-16C (Thunderbirds)",2100,"Mach 2"],["F/A-18 Super Hornet (Blue Angels)",1900,"Mach 1,8"],["F-5E (Patrouille Suisse)",1700,"Mach 1,6"],["Hawk T1 (Red Arrows)",1040,"≈ 1 040 km/h"],["Alpha Jet (Patrouille de France)",1000,"≈ 1 000 km/h",1],["MB-339 (Frecce Tricolori)",900,"≈ 900 km/h"],["CT-114 Tutor (Snowbirds)",750,"≈ 750 km/h *"]]);
TB("psolo",["","Rafale Solo Display","F-16 Viper Demo Team","F-35A Demo Team"],[
["Pays et armée","France, armée de l’Air et de l’Espace","États-Unis, US Air Force (Air Combat Command)","États-Unis, US Air Force (Air Combat Command)"],
["Création","2009","2015, après l’arrêt des équipes Est et Ouest en 2013","Fin 2018 (premier programme complet en 2019)"],
["Base","Saint-Dizier (BA 113), escadron de transformation Rafale","Shaw (Caroline du Sud, 20th Fighter Wing)","Hill (Utah, 388th Fighter Wing), Luke avant 2019"],
["Avion de démonstration","Rafale C (Rafale B en secours)","F-16CM","F-35A"],
["Équipe","1 pilote, 1 coach, environ 50 mécaniciens","1 pilote et son équipe de mainteneurs","1 pilote et environ 11 techniciens"],
["Spectacles par an","—","environ 25","—"],
["Livrée","Nouvelle livrée bleu-blanc-rouge (avril 2026)","Livrées spéciales : « Venom » (2020), 50 ans du F-16 (2024)","—"],
["Style de démonstration","Montre le Rafale en voltige et l’omnirôle","Manœuvres du F-16 de combat","Grandes incidences plutôt que vitesse pure"],
["Durée d’une démonstration","non précisée dans mes sources","non précisée dans mes sources","non précisée dans mes sources"]]);

$("psolos").innerHTML=[["patrouilles/rafale-solo-display-2026-montee.jpg","Rafale Solo Display"],["patrouilles/f-16-viper-demo-team.jpg","F-16 Viper Demo Team"],["patrouilles/f-35a-demo-team.jpg","F-35A Demo Team"]].map(x=>pfig(x[0],x[1],"3/2")).join("");

$("pfhist").innerHTML=pfig("patrouilles/patrouille-de-france-montagne.jpg","Patrouille de France en montagne","16/9");

/* Colonne de droite : les deux photos verticales en entier, la colonne prend la largeur qui égale la hauteur de la grille */
(()=>{const g=$("pgrid"),lay=g&&g.parentElement;if(!lay||!window.ResizeObserver)return;let busy=0;
 const fit=()=>{if(busy||innerWidth<=900){lay.style.removeProperty("--pw");return}const h=g.getBoundingClientRect().height;if(!h)return;busy=1;
  const k=1/.6663+1/.625,w=Math.max(330,Math.min(520,Math.round((h-14)/k)));if(Math.abs(w-(parseFloat(lay.style.getPropertyValue("--pw"))||0))>3)lay.style.setProperty("--pw",w+"px");setTimeout(()=>busy=0,120)};
 new ResizeObserver(fit).observe(g);addEventListener("resize",fit)})();

/* ---------- Blue Angels : formation serrée à l'échelle ---------- */
(()=>{const svg=$("bafsvg"),zs=$("bafz");if(!svg||!zs)return;const LEN=18.3,SP=13.6,K=8,BACK=4;
 const half=[[0,0],[.7,2.4],[1.25,5.2],[1.3,6.4],[6.8,10.6],[6.8,12.2],[1.45,13.6],[3.9,16.8],[3.9,18.0],[1.1,17.4],[.8,LEN]];
 const path=(()=>{const R=half,Lf=half.slice().reverse().map(([x,y])=>[-x,y]);return"M"+R.concat(Lf.slice(1)).map(p=>(p[0]*K).toFixed(1)+" "+(p[1]*K).toFixed(1)).join("L")+"Z"})();
 const col=["#ffb347","#4aa3ff","#4aa3ff","#5fd0a0"];let g="";
 for(let i=0;i<4;i++)g+='<g id="baf'+i+'"><path d="'+path+'" fill="#0f1b36" fill-opacity=".92" stroke="'+col[i]+'" stroke-width="1.6" stroke-linejoin="round"/><text x="0" y="'+(10.5*K)+'" text-anchor="middle" font-size="14" font-weight="700" fill="'+col[i]+'">'+(i+1)+'</text></g>';
 svg.innerHTML='<g id="baftr" stroke="#9db4d6" stroke-opacity=".22" stroke-width="1.3" stroke-dasharray="6 10"></g>'+g+'<g id="bafdim"></g><g><line x1="16" y1="424" x2="'+(16+10*K)+'" y2="424" stroke="#9db4d6" stroke-width="2"/><path d="M16 419V429M'+(16+10*K)+' 419V429" stroke="#9db4d6" stroke-width="2"/><text x="'+(16+5*K)+'" y="416" text-anchor="middle" font-size="12" fill="#9db4d6">10 m</text></g>';
 const fm=v=>v<1?Math.round(v*100)+" cm":v.toFixed(1).replace(".",",")+" m";
 const place=d=>{const lat=SP+d,slot=LEN+d,cx=320,top=22,P=[[0,0],[-lat,BACK],[lat,BACK],[0,slot]];
  P.forEach((p,i)=>$("baf"+i).setAttribute("transform","translate("+(cx+p[0]*K).toFixed(1)+" "+(top+p[1]*K).toFixed(1)+")"));
  const xa=cx-SP/2*K,xb=cx-(lat-SP/2)*K,ya=top+(BACK+11.4)*K;
  $("bafdim").innerHTML='<path d="M'+(xb-5)+' '+(ya+7)+'H'+(xb)+'M'+(xa)+' '+(ya+7)+'H'+(xa+5)+'" stroke="#ff7a7a" stroke-width="2.5"/><text x="'+((xa+xb)/2).toFixed(1)+'" y="'+(ya+24)+'" text-anchor="middle" font-size="12" fill="#ff7a7a" font-weight="700">'+fm(d)+'</text>';
  $("baftr").innerHTML=P.map(p=>{const x=cx+p[0]*K;return'<line x1="'+x.toFixed(1)+'" y1="'+(top+(p[1]+LEN)*K).toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="404"/>'}).join("")};
 /* loupe : deux bouts d'ailes et un humain vu de dessus (épaules 0,5 m, profondeur 0,28 m, tête 0,2 m), même échelle */
 const zoom=d=>{const Z=Math.min(110,430/(d+3)),cx=320,x0=cx-d*Z/2,x1=cx+d*Z/2,ch=1.6*Z,y0=40,W=150,sw=Math.tan(30*Math.PI/180)*W/Z;
  const wl='M'+x0+' '+y0+'L'+(x0-W)+' '+(y0-sw*Z)+'V'+(y0+ch+.8*Z)+'L'+x0+' '+(y0+ch)+'Z',wr='M'+x1+' '+y0+'L'+(x1+W)+' '+(y0-sw*Z)+'V'+(y0+ch+.8*Z)+'L'+x1+' '+(y0+ch)+'Z';
  const py=y0+ch/2,hx=cx,hy=py;
  zs.innerHTML='<path d="'+wl+'" fill="#0f1b36" stroke="#4aa3ff" stroke-width="2.5" stroke-linejoin="round"/><path d="'+wr+'" fill="#0f1b36" stroke="#ffb347" stroke-width="2.5" stroke-linejoin="round"/>'
  +'<ellipse cx="'+hx+'" cy="'+hy+'" rx="'+(.25*Z)+'" ry="'+(.14*Z)+'" fill="#ffd84d" fill-opacity=".9"/><circle cx="'+hx+'" cy="'+hy+'" r="'+(.1*Z)+'" fill="#b8941f"/>'
  +'<path d="M'+x0+' '+(y0+ch+30)+'H'+x1+'M'+x0+' '+(y0+ch+22)+'V'+(y0+ch+38)+'M'+x1+' '+(y0+ch+22)+'V'+(y0+ch+38)+'" stroke="#ff7a7a" stroke-width="2.5"/>'
  +'<text x="'+cx+'" y="'+(y0+ch+56)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#ff7a7a">écart : '+fm(d)+'</text>'
  +'<ellipse cx="22" cy="288" rx="9" ry="5" fill="#ffd84d"/><text x="38" y="292" font-size="12" fill="#ffd84d">toi, vu de dessus (épaules ≈ 50 cm), à la même échelle</text>'
  +'<text x="14" y="18" font-size="12" fill="#9db4d6">Loupe ×'+(Z/K).toFixed(0).replace(".",",")+' sur deux bouts d’ailes</text>'};
 const CMP=[[.7,"à peu près la largeur de tes épaules"],[1.4,"un grand pas"],[2.4,"la taille d’un homme debout"],[4,"la largeur d’une voie de circulation"],[7,"la longueur d’une voiture"],[99,"environ la moitié de la longueur d’un autobus"]];
 const upd=()=>{const d=+$("bafd").value,v=+$("bafv").value,ms=v/3.6;
  $("bafdv").textContent=fm(d);$("bafvv").textContent=v+" km/h";place(d);zoom(d);
  const t=d/ms*1000,dist=ms*.25,c=CMP.find(x=>d<x[0])[1];
  $("bafn").innerHTML=[[t.toFixed(t<10?1:0).replace(".",",")+" ms","pour franchir l’écart à cette vitesse"],[Math.round(dist)+" m","parcourus pendant un temps de réaction (0,25 s)"],[Math.round(dist/d)+" ×","l’écart : on ne peut pas réagir, on vole à vue"],[(d/SP*100).toFixed(0)+" %","de l’envergure d’un avion"]].map(x=>"<div><b>"+x[0]+"</b><span>"+x[1]+"</span></div>").join("");
  $("bafs").textContent=fm(d)+" : "+c+". "+(d<1?"À cet écart, une erreur de quelques centimètres suffit à toucher le voisin : les pilotes se calent sur des repères visuels et corrigent en continu, bien plus vite qu’un réflexe.":"À cet écart, la formation est visuellement sûre, mais loin de l’effet « un seul avion » du diamant serré.")};
 $("bafd").oninput=$("bafv").oninput=upd;upd()})();
