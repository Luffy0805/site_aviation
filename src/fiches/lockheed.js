/* ===== Fiche : Lockheed Martin ===== */
FI.push({
  id:"lockheed",
  c:"militaire",
  hide:1,
  kw:"lockheed martin f-35 f-22 f-16 c-130 skunk works sikorsky constructeur",
  t:"Lockheed Martin",
  d:"Le constructeur du F-35 et du F-22.",
  sub:"Du Skunk Works au F-35 : le premier industriel de défense occidental.",
  pres:["Lockheed Martin, basé à Bethesda (Maryland), est né en 1995 de la fusion de Lockheed et de Martin Marietta. Il est surtout connu pour le {f35|F-35} et le {f22|F-22}, mais aussi pour le F-16, le C-130J Super Hercules et les hélicoptères Sikorsky (Black Hawk).","Son bureau d’études secret, le Skunk Works, fondé en 1943, a signé le U-2 et le SR-71 (voir {records|Histoire et records}).","En 2025, le groupe a réalisé 75,0 milliards de dollars de ventes (+6 %), avec un carnet de commandes record de 194 Md$. Il a livré 191 F-35 dans l’année, un record, ainsi que 90 hélicoptères pour des programmes gouvernementaux."],
  spec:[
    ["Siège","Bethesda, Maryland (États-Unis)"],
    ["Création","1995 (Lockheed + Martin Marietta)"],
    ["Ventes 2025","75,0 Md$ (+6 %)"],
    ["Bénéfice net 2025","5,0 Md$"],
    ["Carnet de commandes","193,6 Md$ (fin 2025)"],
    ["F-35 livrés en 2025","191 (48 au dernier trimestre)"],
    ["Quatre activités","Aeronautics, Missiles and Fire Control, Rotary and Mission Systems, Space"],
    ["Prévision 2026","77,5 à 80 Md$ de ventes"]
  ],
  tabT:"Les avions les plus connus de Lockheed Martin",
  tab:[["Avion", "Rôle", "Premier vol", "Statut"], [["{f35|F-35 Lightning II}", "Chasseur furtif multirôle", "2006", "En production (191 livrés en 2025)"], ["{f22|F-22 Raptor}", "Chasseur de supériorité aérienne furtif", "1997", "Production terminée en 2011"], ["F-16 Fighting Falcon", "Chasseur léger multirôle (conçu par General Dynamics)", "1974", "En service dans de nombreux pays, encore produit"], ["C-130 Hercules et C-130J", "Transport tactique", "1954", "Le C-130J est toujours produit"], ["{records|SR-71 Blackbird}", "Reconnaissance à Mach 3", "1964", "Retiré"], ["U-2 Dragon Lady", "Reconnaissance à très haute altitude", "1955", "Toujours en service"], ["F-117 Nighthawk", "Avion d’attaque furtif", "1981", "Retiré en 2008"], ["C-5 Galaxy", "Transport stratégique", "1968", "En service dans l’US Air Force"], ["F-104 Starfighter", "Intercepteur supersonique", "1954", "Retiré"], ["P-38 Lightning", "Chasseur bimoteur de la Seconde Guerre mondiale", "1939", "Historique"], ["UH-60 Black Hawk (Sikorsky)", "Hélicoptère de transport", "1974", "Toujours produit"]]],
  tl:[
    ["1943","Naissance du Skunk Works"],
    ["1955","Premier vol du U-2"],
    ["1976","Record de vitesse du SR-71 : 3 530 km/h"],
    ["1995","Fusion Lockheed et Martin Marietta"],
    ["1997","Premier vol du F-22"],
    ["2006","Premier vol du F-35"],
    ["2025","191 F-35 livrés, 194 Md$ de commandes"]
  ],
  see:["{f35|Lockheed Martin F-35}","{f22|Lockheed Martin F-22}","{records|Histoire et records}","{chasseurs|Chasseurs}","{northrop|Northrop Grumman}","{boeing-defense|Boeing défense}"],
  charts(){
    ADDTOP("lockheed","Chiffres clés",el=>el.innerHTML=NUMS([["75 Md$","de ventes en 2025"],["194 Md$","de carnet de commandes, un record"],["191","F-35 livrés en 2025"],["4","activités : Aeronautics, Missiles, Rotary, Space"]]));
    ADD("lockheed","Ventes et commandes, 2024 contre 2025 (Md$)",el=>GBARS(el,[["Ventes",71,75],["Carnet de commandes",176,193.6]],["2024","2025"],"Md$ (milliards de dollars)"),"Source : communiqué de résultats de Lockheed Martin du 29 janvier 2026. 2024 : 71,0 et 176,0 Md$ ; 2025 : 75,0 et 193,6 Md$.");
    ADD("lockheed","Ventes du 4e trimestre 2025 par activité (Md$)",el=>DONUT(el,[["Aeronautics",8.5],["Rotary and Mission Systems",4.6],["Missiles and Fire Control",4],["Space",3.2]],["20,3","Md$ au 4e trimestre"]),"Source : Lockheed Martin. Aeronautics (qui contient le F-35) pèse environ 42 % du trimestre. Sur l’année, Aeronautics représente 30,3 Md$ et Missiles and Fire Control 14,5 Md$.");
  }
});
