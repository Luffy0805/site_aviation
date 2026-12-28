/* ===== Fiche : Northrop Grumman ===== */
FI.push({
  id:"northrop",
  c:"militaire",
  hide:1,
  kw:"northrop grumman b-21 b-2 raider spirit e-2 hawkeye global hawk triton f-5 f-14 constructeur",
  t:"Northrop Grumman",
  d:"Le constructeur des bombardiers furtifs B-2 et B-21.",
  sub:"Bombardiers furtifs, drones, radars, missiles et satellites.",
  pres:["Northrop Grumman est né en 1994 du rapprochement de Northrop (1939) et de Grumman (1929). Il est célèbre pour les bombardiers furtifs : le B-2 Spirit, et le B-21 Raider qui le remplace.","Il construit aussi le fuselage central du {f35|F-35}, l’E-2D Advanced Hawkeye (voir {porte-avions|le porte-avions}) et des drones comme le Global Hawk. Hérité de ses deux ancêtres : le F-5 de Northrop, que vole la {patrouilles|Patrouille Suisse}, et le F-14 de Grumman.","En 2025, ses ventes atteignent 42,0 Md$ et son carnet de commandes un record de 95,7 Md$. Le B-21 a coûté une provision de 477 M$ en 2025 : c’est un contrat à prix fixe, donc les dépassements sont pour le constructeur."],
  spec:[
    ["Siège","Falls Church, Virginie (États-Unis)"],
    ["Création","1994 (Northrop + Grumman)"],
    ["Ventes 2025","42,0 Md$ (+3 %)"],
    ["Carnet de commandes","95,7 Md$ (fin 2025, record)"],
    ["Ventes internationales 2025","+20 %"],
    ["Quatre activités","Aeronautics, Defense, Mission, Space Systems"],
    ["Provision B-21 en 2025","477 M$"],
    ["Prévision 2026","43,5 à 44 Md$ de ventes"]
  ],
  tabT:"Les avions les plus connus de Northrop Grumman",
  tab:[["Avion", "Rôle", "Premier vol", "Statut"], [["B-2 Spirit", "Bombardier furtif", "1989", "En service (21 construits)"], ["B-21 Raider", "Bombardier furtif de nouvelle génération", "2023", "En production initiale"], ["F-14 Tomcat (Grumman)", "Chasseur embarqué à géométrie variable", "1970", "Retiré en 2006"], ["F-5 Freedom Fighter et Tiger II", "Chasseur léger supersonique", "1959", "Encore en service, par exemple à la {patrouilles|Patrouille Suisse}"], ["T-38 Talon", "Avion-école supersonique", "1959", "En service, en cours de remplacement par le T-7A"], ["{porte-avions|E-2 Hawkeye (Grumman)}", "Guet aérien embarqué", "1960", "L’E-2D est en service"], ["A-6 Intruder (Grumman)", "Avion d’attaque embarqué", "1960", "Retiré en 1997"], ["RQ-4 Global Hawk", "Drone de reconnaissance à haute altitude", "1998", "En service"], ["MQ-4C Triton", "Drone de patrouille maritime", "2013", "En service"], ["P-61 Black Widow", "Chasseur de nuit", "1942", "Historique"]]],
  tl:[
    ["1929","Fondation de Grumman"],
    ["1939","Fondation de Northrop"],
    ["1970","Premier vol du F-14 Tomcat (Grumman)"],
    ["1989","Premier vol du B-2 Spirit"],
    ["1994","Fusion Northrop et Grumman"],
    ["2022","Présentation du B-21 Raider"],
    ["2023","Premier vol du B-21"],
    ["2025","42,0 Md$ de ventes, 95,7 Md$ de commandes"]
  ],
  see:["{lockheed|Lockheed Martin}","{boeing-defense|Boeing défense}","{f35|F-35}","{porte-avions|Porte-avions}","{patrouilles|Patrouilles}"],
  charts(){
    ADDTOP("northrop","Chiffres clés",el=>el.innerHTML=NUMS([["42 Md$","de ventes en 2025"],["95,7 Md$","de carnet de commandes, un record"],["+20 %","de ventes internationales en 2025"],["477 M$","de provision sur le B-21 en 2025"]]));
    ADD("northrop","Ventes par activité, 2024 contre 2025 (Md$)",el=>GBARS(el,[["Aeronautics",12.4,13],["Mission Systems",11.4,12.5],["Space Systems",11.7,10.8],["Defense Systems",7.4,8]],["2024","2025"],"Md$ (milliards de dollars)"),"Source : communiqué de résultats de Northrop Grumman du 27 janvier 2026. Aeronautics : 12 396 puis 12 992 M$ ; Mission : 11 399 puis 12 506 ; Space : 11 731 puis 10 771 (en baisse de 8 %) ; Defense : 7 399 puis 8 002.");
    ADD("northrop","Répartition des 42 Md$ de ventes 2025",el=>DONUT(el,[["Aeronautics Systems",13],["Mission Systems",12.5],["Space Systems",10.8],["Defense Systems",8]],["42","Md$ de ventes 2025"]),"Source : Northrop Grumman, ventes 2025 par activité.");
  }
});
