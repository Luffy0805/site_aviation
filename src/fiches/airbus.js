/* ===== Fiche : Airbus ===== */
FI.push({
  id:"airbus",
  c:"civil",
  hide:1,
  kw:"airbus constructeur toulouse a220 a320 a330 a350 hélicoptères défense espace eurofighter",
  t:"Airbus",
  d:"Le constructeur européen : avions de ligne, défense, hélicoptères.",
  sub:"Avions de ligne, avions militaires, hélicoptères et espace sous un même nom.",
  pres:["Airbus est un groupe européen dont le siège opérationnel est à Toulouse. Il réunit trois activités : les avions commerciaux, la défense et l’espace, et les hélicoptères. Les avions commerciaux pèsent l’essentiel du chiffre d’affaires.","Les {a320|A320}, A220, {a330mrtt|A330} et A350 forment la gamme civile ; l’{a380|A380}, arrêté en 2021, en fut le géant. Côté défense, Airbus est l’un des partenaires de l’{typhoon|Eurofighter Typhoon} et construit l’{a400m|A400M} et l’{a330mrtt|A330 MRTT}.","En 2025, Airbus a livré 793 avions commerciaux à 91 clients : 607 de la famille A320, 93 A220, 57 A350 et 36 A330. Le carnet de commandes atteint un record de 8 754 avions. Pour 2026, l’objectif est d’environ 870 livraisons, freiné par les moteurs Pratt & Whitney. Voir aussi {constructeurs|Les constructeurs civils}."],
  spec:[
    ["Fondation","Airbus Industrie en 1970, groupe Airbus SE aujourd’hui"],
    ["Activités","Avions commerciaux, Defence and Space, Hélicoptères"],
    ["Chiffre d’affaires 2025","73,4 Md€"],
    ["Résultat opérationnel ajusté 2025","7,1 Md€"],
    ["Livraisons d’avions commerciaux 2025","793"],
    ["Carnet de commandes","8 754 avions (fin 2025)"],
    ["Commandes nettes 2025","889 (1 000 brutes)"],
    ["Hélicoptères livrés 2025","392"],
    ["Objectif 2026","environ 870 livraisons"]
  ],
  tab:[
    ["Programme","Premier vol","Livrés en 2025"],
    [
      ["A220","16 septembre 2013 (CSeries)","93"],
      ["Famille A320","22 février 1987","607"],
      ["A330","2 novembre 1992","36"],
      ["A350","14 juin 2013","57"],
      ["A380","27 avril 2005","0 (production terminée en 2021)"]
    ]
  ],
  tl:[
    ["1970","Création d’Airbus Industrie"],
    ["1972","Premier vol de l’A300"],
    ["1987","Premier vol de l’A320, premier avion de ligne à commandes de vol électriques"],
    ["1992","Premier vol de l’A330"],
    ["2005","Premier vol de l’A380"],
    ["2013","Premier vol de l’A350"],
    ["2021","Dernier A380 livré (16 décembre)"],
    ["2025","793 avions livrés, 8 754 en commande"]
  ],
  see:["{constructeurs|Constructeurs civils}","{a320|Airbus A320}","{a380|Airbus A380}","{a400m|Airbus A400M}","{a330mrtt|Airbus A330 MRTT}","{typhoon|Eurofighter Typhoon}"],
  charts(){
    ADDTOP("airbus","Chiffres clés",el=>el.innerHTML=NUMS([["793","avions commerciaux livrés en 2025"],["8 754","avions en commande, un record"],["73,4 Md€","de chiffre d’affaires en 2025"],["392","hélicoptères livrés en 2025"]]));
    ADD("airbus","Livraisons annuelles d’avions commerciaux Airbus, 2005–2025",el=>LINE(el,XS,[{n:"Airbus",c:"#4aa3ff",v:AB}],{x:"année",y:"avions livrés par an",yu:"avions"}),"Sources : Airbus (résultats annuels). Pic de 863 en 2019, creux de 566 en 2020 (crise sanitaire), 793 en 2025. Objectif 2026 : environ 870.");
    ADD("airbus","Chiffre d’affaires 2025 par activité (Md€)",el=>BARS(el,[["Avions commerciaux",52.6,"52,6",1],["Defence and Space",13.4,"13,4"],["Hélicoptères",9,"9,0"]]),"Source : Airbus, résultats 2025 (19 février 2026). Le total consolidé est de 73,4 Md€ : la différence vient des éliminations entre activités.");
    ADD("airbus","Livraisons 2025 par programme",el=>DONUT(el,[["A320",607],["A220",93],["A350",57],["A330",36]],["793","avions livrés en 2025"]),"Source : Airbus. Voir aussi {a320|le duel A320 contre 737}.");
  }
});
