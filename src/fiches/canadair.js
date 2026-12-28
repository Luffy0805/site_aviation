/* ===== Fiche : Canadair CL-215 et CL-415 ===== */
/* Simulateur de noria : n Canadair font la navette entre un plan d’eau et le feu */
const NORIA=el=>{el.innerHTML='<div class="vz"><div class="vctl"><label>Distance entre l’eau et le feu <b id="nod"></b><input type="range" id="nd" min="2" max="40" step="1" value="10"></label><label>Avions dans la noria <b id="non"></b><input type="range" id="nn" min="1" max="6" step="1" value="4"></label></div><svg id="nsvg" viewBox="0 0 600 240" role="img" aria-label="Noria de bombardiers d’eau"></svg><div class="vnums" id="nout"></div><p class="vst" id="nst"></p></div>';
 /* Canadair vu de dessus, nez vers la droite : fuselage-coque, aile haute droite, 2 turbopropulseurs, flotteurs de bout d’aile, empennage */
 const CLP='<path d="M27 0C27 3.5 21 4.5 10 4.5L-20 3-28 0-20-3 10-4.5C21-4.5 27-3.5 27 0Z"/><path d="M4-31-5-31-5 31 4 31Z"/><ellipse cx="4" cy="-11" rx="6.5" ry="2.5"/><ellipse cx="4" cy="11" rx="6.5" ry="2.5"/><ellipse cx="-1" cy="-30" rx="4.5" ry="1.8"/><ellipse cx="-1" cy="30" rx="4.5" ry="1.8"/><path d="M-20-11-27-11-27 11-20 11Z"/>',fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
 const f=()=>{const d=+$("nd").value,n=+$("nn").value,cyc=2*d/260*60+3,xf=230+d/40*250,x0=150,path="M"+x0+" 92H"+xf+"A32 32 0 0 1 "+xf+" 156H"+x0+"A32 32 0 0 1 "+x0+" 92Z",dur=Math.max(4,cyc*.9);
  $("nod").textContent=d+" km";$("non").textContent=n+(n>1?" avions":" avion");
  let s='<rect x="20" y="62" width="110" height="124" rx="12" fill="#1d4f91" opacity=".6"/><text x="75" y="206" text-anchor="middle" fill="#cfe0f5" font-size="13" font-weight="600">plan d’eau</text><text x="75" y="222" text-anchor="middle" fill="#cfe0f5" font-size="11">(écopage)</text><rect x="'+(xf+14)+'" y="62" width="84" height="124" rx="12" fill="#ff7a3a" opacity=".55"/><text x="'+(xf+56)+'" y="206" text-anchor="middle" fill="#ffe3c4" font-size="13" font-weight="600">feu</text><text x="'+(xf+56)+'" y="222" text-anchor="middle" fill="#ffe3c4" font-size="11">(largage)</text>'
   +'<path id="np" d="'+path+'" fill="none" stroke="#4aa3ff" stroke-dasharray="4 6" opacity=".6"/><path d="M130 40H'+(xf+14)+'M130 34v12M'+(xf+14)+' 34v12" stroke="#cfe0f5" stroke-width="1.4"/><text x="'+((130+xf+14)/2)+'" y="30" text-anchor="middle" fill="#cfe0f5" font-size="12" font-weight="600">distance eau–feu : '+d+' km</text>';
  for(let i=0;i<n;i++)s+='<g><g fill="#0d1628" stroke="#ffb347" stroke-width="1.5" transform="scale(.9)">'+CLP+'</g><animateMotion dur="'+dur+'s" begin="'+(-i*dur/n)+'s" repeatCount="indefinite" rotate="auto"><mpath href="#np"/></animateMotion></g>';
  $("nsvg").innerHTML=s;
  $("nout").innerHTML=[[fr(cyc,1)+" min","durée d’un cycle (eau, vol, largage, retour)"],[fr(cyc/n*60)+" s","entre deux largages sur le feu"],[fr(n*6137*10/cyc/1000,1)+" m³","d’eau sur le feu toutes les 10 minutes"]].map(x=>"<div><b>"+x[0]+"</b><span>"+x[1]+"</span></div>").join("");
  const st=$("nst");st.className="vst"+(d>25?" warn":"");st.textContent=d>25?"À plus de 25 km, la noria perd en efficacité : le cycle s’allonge, chaque avion passe plus de temps à voler qu’à larguer. On ajoute des avions, ou on change de plan d’eau.":n==1?"Un seul avion : chaque largage est séparé du suivant par tout un cycle.":"Pendant que l’un largue sur le feu, un autre écope, un troisième revient. Chaque avion ajoute un largage dans le même cycle : c’est le principe de la noria."};
 ["nd","nn"].forEach(i=>$(i).addEventListener("input",f));f()};
FI.push({
  id:"canadair",
  c:"civil",
  hide:1,
  kw:"canadair cl-215 cl-415 dhc-515 bombardier d’eau pélican sécurité civile incendie amphibie écopage",
  t:"Canadair CL-215 et CL-415",
  d:"Les bombardiers d’eau amphibies, l’outil des feux de forêt.",
  sub:"Écoper 6 137 litres en 12 secondes, puis larguer sur le feu : le Canadair, c’est une noria du ciel.",
  pres:["Le Canadair CL-215 est le premier avion conçu dès l’origine pour lutter contre les feux de forêt. Amphibie, il prend son eau en écopant : il glisse sur un plan d’eau et remplit ses réservoirs en vol, sans s’arrêter. Son successeur turbopropulsé, le CL-415, est le « Pélican » de la Sécurité civile française.","Le CL-415 recharge 6 137 litres en 12 secondes, sur environ 410 mètres, à 130 km/h. Il lui faut 1 340 m de plan d’eau dégagé pour descendre de 15 m, écoper et remonter. La France exploite 12 CL-415, tous basés à Nîmes-Garons, après avoir compté 15 CL-215 de 1969 à 1996. Ils vont de pair avec les Dash 8 et, parfois, l’{a400m|A400M}.","La noria est la technique de base : plusieurs avions font la navette entre un plan d’eau et le feu, en rotation continue. La doctrine française retient une noria de 4 appareils, soit plus de 25 000 litres délivrés toutes les 10 minutes, avec une rotation complète d’environ 8 minutes sur un feu côtier. Un avion de commandement, un Beechcraft King Air (indicatifs Bengale ou Icare), coordonne le ballet depuis l’altitude avec le commandant des opérations de secours au sol. Le simulateur plus bas permet de la tester.","Le programme est repris en 2016 par Viking Air, puis par De Havilland Canada, qui produit le DHC-515, successeur du CL-415. La France en a commandé deux via le programme européen rescEU, attendus vers 2028."],
  spec:[
    ["Constructeur","Canadair, puis Bombardier, Viking Air et De Havilland Canada"],
    ["CL-215 : premier vol","23 octobre 1967 (service en 1969)"],
    ["CL-215 : construits","125 (1969–1990)"],
    ["CL-215 : moteurs","2 moteurs à pistons (non recoupé : Pratt & Whitney R-2800)"],
    ["CL-415 : premier vol","6 décembre 1993 (service en 1994)"],
    ["CL-415 : construits","95 (1993–2015)"],
    ["CL-415 : moteurs","2 turbopropulseurs Pratt & Whitney Canada PW123AF"],
    ["Capacité d’eau","6 137 L (DHC-515 : plus 680 L de mousse)"],
    ["Écopage","12 s, 410 m, à 130 km/h"],
    ["Vitesse de croisière du CL-415","environ 290 km/h"],
    ["Masse maximale au décollage (CL-415)","19 890 kg"],
    ["Rôle opérationnel","Attaque directe du feu, idéal près des points d’eau (noria)"]
  ],
  tl:[
    ["Février 1966","Feu vert au CL-215"],
    ["23 octobre 1967","Premier vol du CL-215"],
    ["1969","Première livraison, à la Protection civile française"],
    ["1990","Fin de la production du CL-215 (125 construits)"],
    ["6 décembre 1993","Premier vol du CL-415"],
    ["1995","Premiers « Pélican » en service en France"],
    ["2015","Fin de la production du CL-415 (95 construits)"],
    ["Octobre 2016","Le programme passe à Viking Air"],
    ["2022","Début de production du DHC-515"],
    ["vers 2028","Premiers DHC-515 attendus en France (2 commandés via rescEU)"]
  ],
  see:["{a400m|Airbus A400M}","{transport|Transport et ravitailleurs}","{bases|Bases aériennes}","{atmosphere|Atmosphère et Mach}"],
  charts(){
    ADDTOP("canadair","Chiffres clés",el=>el.innerHTML=NUMS([["6 137 L","d’eau par largage"],["12 s","pour remplir le réservoir en écopant"],["410 m","de plan d’eau parcourus pour écoper"],["12","CL-415 dans la flotte française"]]));
    ADD("canadair","La noria : le ballet des bombardiers d’eau",el=>NORIA(el),"Modèle simplifié : vitesse moyenne de 260 km/h et 3 minutes par cycle pour l’écopage, le largage et les virages (hypothèses). Avec 4 avions à 10 km, le modèle donne environ 32 m³ toutes les 10 minutes, cohérent avec « plus de 25 000 litres toutes les 10 minutes » (feuxdeforet.fr).");
    ADD("canadair","Combien d’avions en service, par pays (CL-215 et CL-415)",el=>BARS(el,[["Canada",64],["Italie",19],["Grèce",18],["France",12,"12",1],["Croatie",6],["Malaisie",2]]),"Source : AvioRadar. Les pays figurent avec le nombre d’appareils actifs, tous types confondus. La France a compté jusqu’à 15 appareils dans les années 2000.");
    ACTION("canadair",{sil:"cl415",ray:"cl415",dec:"cl415"});
  }
});
