/* ===== Fiche : Boeing défense ===== */
FI.push({
  id:"boeing-defense",
  c:"militaire",
  hide:1,
  kw:"boeing défense defense space security f-15 f/a-18 kc-46 p-8 apache chinook f-47 t-7 c-17 mcdonnell douglas constructeur",
  t:"Boeing défense",
  d:"Chasseurs F-15, ravitailleur KC-46, hélicoptères, F-47.",
  sub:"La branche Defense, Space & Security de Boeing, héritière de McDonnell Douglas.",
  pres:["Boeing Defense, Space & Security regroupe les activités militaires de Boeing, élargies par le rachat de Rockwell (1996) et la fusion avec McDonnell Douglas (1997). On y trouve le F-15 (dont le F-15EX), le F/A-18E/F Super Hornet, le ravitailleur KC-46A, l’avion de patrouille P-8, les hélicoptères Apache et Chinook et l’avion-école T-7A.","Le C-17, produit jusqu’en 2015, reste en service (voir {transport|Transport et ravitailleurs}). Les chasseurs figurent dans la page {chasseurs|Chasseurs}.","En 2025, la division a réalisé 27,2 Md$ de revenus (+14 %) et livré 131 appareils, contre 112 en 2024. Elle a encore perdu de l’argent (−128 M$ au niveau opérationnel, contre −5,4 Md$ en 2024), à cause surtout du KC-46A (0,6 Md$ de pertes au quatrième trimestre). En mars 2025, l’US Air Force a choisi Boeing pour le chasseur de nouvelle génération F-47."],
  spec:[
    ["Siège de Boeing","Arlington, Virginie (États-Unis)"],
    ["Revenus de la division en 2025","27,2 Md$ (+14 %)"],
    ["Résultat opérationnel 2025","−128 M$ (2024 : −5,4 Md$)"],
    ["Appareils livrés en 2025","131 (112 en 2024)"],
    ["Carnet de commandes","85 Md$ (26 % hors États-Unis)"],
    ["Groupe Boeing, revenus 2025","89,5 Md$"],
    ["Principales commandes du 4e trimestre","15 KC-46A, 96 AH-64E Apache"],
    ["Chasseur de nouvelle génération","F-47 (choisi en mars 2025)"]
  ],
  tabT:"Les avions les plus connus de Boeing et McDonnell Douglas",
  tab:[["Avion", "Rôle", "Premier vol", "Statut"], [["B-17 Flying Fortress", "Bombardier de la Seconde Guerre mondiale", "1935", "Historique"], ["B-52 Stratofortress", "Bombardier stratégique", "1952", "En service, modernisé"], ["F-4 Phantom II (McDonnell)", "Chasseur-bombardier", "1958", "Retiré presque partout"], ["{chasseurs|F-15 Eagle et F-15EX}", "Chasseur de supériorité aérienne et d’attaque", "1972", "Le F-15EX est en production"], ["{chasseurs|F/A-18 Hornet et Super Hornet}", "Chasseur embarqué", "1978 puis 1995", "En service"], ["AV-8B Harrier II", "Avion à décollage vertical", "1978 (prototype)", "En voie de retrait"], ["{transport|C-17 Globemaster III}", "Transport stratégique", "1991", "Production terminée en 2015"], ["KC-135 et KC-46A Pegasus", "Ravitailleurs", "1956 puis 2014", "En service"], ["P-8 Poseidon", "Patrouille maritime", "2009", "En service"], ["AH-64 Apache", "Hélicoptère d’attaque", "1975", "Toujours produit"], ["CH-47 Chinook", "Hélicoptère de transport lourd", "1961", "Toujours produit"], ["F-47", "Chasseur de nouvelle génération", "pas encore volé", "Choisi en mars 2025"]]],
  tl:[
    ["1916","Fondation de Boeing"],
    ["1952","Premier vol du B-52"],
    ["1972","Premier vol du F-15 (McDonnell Douglas)"],
    ["1978","Premier vol du F/A-18 (McDonnell Douglas)"],
    ["1997","Fusion avec McDonnell Douglas"],
    ["2011","Le KC-46 remporte l’appel d’offres des ravitailleurs"],
    ["2015","Fin de production du C-17"],
    ["2025","F-47 : Boeing choisi pour le chasseur de nouvelle génération"]
  ],
  see:["{lockheed|Lockheed Martin}","{northrop|Northrop Grumman}","{chasseurs|Chasseurs}","{transport|Transport et ravitailleurs}","{constructeurs|Constructeurs civils}"],
  charts(){
    ADDTOP("boeing-defense","Chiffres clés",el=>el.innerHTML=NUMS([["27,2 Md$","de revenus de la division en 2025"],["131","appareils militaires livrés en 2025"],["85 Md$","de carnet de commandes, un record"],["600","avions commerciaux livrés par le groupe en 2025"]]));
    ADD("boeing-defense","Revenus et livraisons de la défense, 2024 contre 2025",el=>GBARS(el,[["Revenus (Md$)",23.9,27.2],["Appareils livrés",112,131]],["2024","2025"]),"Source : communiqué de résultats de Boeing du 27 janvier 2026. Les deux lignes ont des échelles différentes : comparer chaque ligne à sa propre année.");
    ADD("boeing-defense","Boeing en 2025 : où se font les 89,5 Md$ de revenus",el=>DONUT(el,[["Avions commerciaux",41.5],["Défense, espace et sécurité",27.2],["Services mondiaux",20.9]],["89,5","Md$ de revenus 2025"]),"Source : Boeing, résultats 2025. Les trois activités totalisent un peu plus que 89,5 Md$ : la différence vient des éliminations internes.");
    ADD("boeing-defense","Livraisons annuelles d’avions commerciaux Boeing, 2005–2025",el=>LINE(el,XS,[{n:"Boeing",c:"#ffb347",v:BO}],{x:"année",y:"avions livrés par an",yu:"avions"}),"Sources : Boeing. Effondrement après les crises du 737 MAX (2019) puis de la pandémie, retour à 600 en 2025, le plus haut niveau depuis 2018.");
  }
});
