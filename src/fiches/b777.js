/* ===== Fiche : Boeing 777 ===== */
FI.push({
  id:"b777",
  c:"civil",
  hide:1,
  kw:"boeing 777 triple seven 777-300er 777x 777f ge90 etops",
  t:"Boeing 777",
  d:"Le « Triple Seven » : le long-courrier biréacteur de référence.",
  sub:"Le biréacteur qui a remplacé les quadriréacteurs sur les océans.",
  pres:["Le Boeing 777, ou « Triple Seven », est un gros-porteur long-courrier biréacteur. Lancé en octobre 1990 par une commande de United Airlines, il a volé pour la première fois le 12 juin 1994 (pilote d’essai en chef John Cashman). La première livraison a lieu le 15 mai 1995, l’entrée en service le 7 juin 1995 sur Londres–Washington.","C’est le premier avion de ligne Boeing à commandes de vol électriques et le premier à avoir reçu la certification ETOPS-180 dès son entrée en service : un biréacteur autorisé à voler jusqu’à trois heures d’un aéroport de déroutement. Il a ouvert l’ère où deux gros moteurs suffisent sur les océans, ce qui a signé la fin des quadriréacteurs comme le {b747|747} sur les lignes passagers.","La version 777-300ER (premier vol le 24 février 2003, service en 2004) est son plus grand succès, avec des moteurs GE90 parmi les plus puissants jamais montés sur un avion de ligne (jusqu’à 115 300 lbf). Le 777F cargo vole depuis 2009. En fin 2025, Boeing avait produit 1 776 exemplaires. La génération suivante, le 777X (ailes en composites aux bouts repliables, moteurs GE9X), annoncée en novembre 2013, a vu sa première livraison repoussée plusieurs fois : octobre 2025, Boeing a annoncé 2027. Au 21 décembre 2026, l’objectif reste 2027, avec 75 % des essais en vol de certification réalisés ; le moteur GE9X a encore un joint à revoir."],
  spec:[
    ["Premier vol","12 juin 1994"],
    ["Première livraison","15 mai 1995 (United)"],
    ["Entrée en service","7 juin 1995"],
    ["Exemplaires construits","1 776 (décembre 2025)"],
    ["Longueur (777-300ER)","73,9 m"],
    ["Envergure (777-300ER)","64,8 m"],
    ["Moteurs","2 turboréacteurs (GE90, PW4000 ou Trent 800)"],
    ["Poussée maximale","jusqu’à 115 300 lbf (GE90-115B)"],
    ["Masse maximale (777-300ER)","347 à 352 t"],
    ["Part de composites (777 d’origine)","environ 12 % de la structure"],
    ["Versions","-200, -200ER, -200LR, -300, -300ER, 777F, 777X"]
  ],
  tabT:"Les livraisons par version (à mai 2015)",
  tab:[
    ["Version","Commandes","Livrés"],
    [
      ["777-200","88","88"],
      ["777-200ER","422","422"],
      ["777-300","60","60"],
      ["777-300ER","786","570"],
      ["777-200LR","59","59"],
      ["777F","151","105"]
    ]
  ],
  tl:[
    ["Octobre 1990","Lancement du programme par une commande de United Airlines"],
    ["9 avril 1994","Sortie d’usine du premier 777"],
    ["12 juin 1994","Premier vol"],
    ["15 mai 1995","Première livraison, à United"],
    ["7 juin 1995","Premier vol commercial, Londres–Washington"],
    ["24 février 2003","Premier vol du 777-300ER"],
    ["Juillet 2008","Premier vol du 777F cargo"],
    ["Novembre 2013","Annonce du 777X"],
    ["Décembre 2025","1 776 exemplaires construits"]
  ],
  see:["{b747|Boeing 747}","{a330mrtt|Airbus A330}","{a380|Airbus A380}","{constructeurs|Constructeurs civils}","{compagnies|Compagnies}","{ordres|Ordres de grandeur}"],
  charts(){
    ADDTOP("b777","Chiffres clés",el=>el.innerHTML=NUMS([["1 776","exemplaires construits fin 2025"],["180 min","d’ETOPS dès l’entrée en service, une première"],["115 300 lbf","de poussée pour les plus gros GE90"],["65 m","d’envergure pour le 777-300ER"]]));
    ADD("b777","Livraisons par version, mai 2015",el=>BARS(el,[["777-300ER",570,"570",1],["777-200ER",422,"422"],["777F",105,"105"],["777-200",88,"88"],["777-300",60,"60"],["777-200LR",59,"59"]]),"Source : Boeing, via The Daily Herald (juin 2015). Cet état date de 2015 : les 777-300ER ont depuis dépassé 800 livraisons. Sert à comparer le poids des versions.");
    ACTION("b777",{sil:"b777",ray:"b77w",dec:"b77w"});
  }
});
