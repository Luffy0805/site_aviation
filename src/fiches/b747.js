/* ===== Fiche : Boeing 747 ===== */
FI.push({
  id:"b747",
  c:"civil",
  hide:1,
  kw:"boeing 747 jumbo jet reine des cieux pan am 747-8 747-400 air force one",
  t:"Boeing 747",
  d:"Le Jumbo Jet : le premier gros-porteur, 1 574 exemplaires.",
  sub:"La « reine des cieux » : 54 ans de production, de Pan Am à la dernière livraison de 2023.",
  pres:["Le Boeing 747 est le premier avion de ligne gros-porteur, surnommé « Jumbo Jet ». Sa bosse caractéristique abrite un pont supérieur. Il a volé pour la première fois le 9 février 1969 et est entré en service chez Pan Am le 22 janvier 1970, entre New York et Londres.","Boeing en a construit 1 574 entre 1968 et 2023, pour plus de cent clients. Le dernier, un 747-8 cargo, a été livré à Atlas Air le 31 janvier 2023. Le 747-8, lancé en 2005, est la version la plus longue : 76,3 m, pour environ 467 passagers.","Au-delà des compagnies, le 747 a été l’Air Force One américain (VC-25A, remplacés par des VC-25B dérivés du 747-8) et le porteur des navettes spatiales de la NASA. Les compagnies américaines ne l’exploitent plus en passagers depuis 2017 ; il reste en service cargo (Atlas Air, UPS, Cargolux) et chez Lufthansa, Korean Air ou Air China. Voir aussi {a380|l’A380}, son successeur à quatre moteurs, et {b777|le Boeing 777}."],
  spec:[
    ["Premier vol","9 février 1969"],
    ["Entrée en service","22 janvier 1970 (Pan Am)"],
    ["Production","1968–2023"],
    ["Exemplaires construits","1 574"],
    ["Longueur","76,3 m (747-8) · 70,7 m (747-400)"],
    ["Envergure","68,4 m (747-8) · 64,4 m (747-400)"],
    ["Moteurs","4 turboréacteurs"],
    ["Passagers","467 (747-8, trois classes) · 416 à 524 (747-400)"],
    ["Autonomie du 747-8","7 790 NM (environ 14 400 km)"],
    ["Masse maximale (747-400)","412 775 kg"],
    ["Carburant (747-400)","216 840 L"],
    ["Vitesse de croisière (747-400)","environ 920 km/h"]
  ],
  tabT:"Les grandes versions",
  tab:[
    ["Version","Premier vol","À retenir"],
    [
      ["747-100","1969","Version d’origine, lancée par Pan Am"],
      ["747-400","1988","Cockpit à deux pilotes (sans mécanicien navigant) et ailettes de bout d’aile"],
      ["747-8","2010","La plus longue et la dernière version, avec une nouvelle aile"]
    ]
  ],
  tl:[
    ["30 septembre 1968","Sortie d’usine du premier 747 à Everett"],
    ["9 février 1969","Premier vol"],
    ["Décembre 1969","Certification par la FAA"],
    ["22 janvier 1970","Premier vol commercial de Pan Am, New York–Londres"],
    ["2005","Lancement du 747-8"],
    ["2017","Les compagnies américaines cessent de l’exploiter en passagers"],
    ["31 janvier 2023","Livraison du dernier 747, un 747-8F pour Atlas Air"]
  ],
  see:["{b777|Boeing 777}","{a380|Airbus A380}","{constructeurs|Constructeurs civils}","{compagnies|Compagnies}","{ordres|Ordres de grandeur}"],
  charts(){
    ADDTOP("b747","Chiffres clés",el=>el.innerHTML=NUMS([["1 574","exemplaires construits entre 1968 et 2023"],["54 ans","de production continue"],["467","passagers dans un 747-8 trois classes"],["14 400 km","d’autonomie pour le 747-8"]]));
    ADD("b747","Un géant parmi les géants : l’envergure comparée (m)",el=>BARS(el,[["Airbus A380",79.75],["Boeing 747-8",68.4,"68,4",1],["Boeing 777-300ER",64.8],["Boeing 747-400",64.4],["Airbus A330-200",60.3]]),"Sources : fiches constructeurs ; 747-8 et 747-400 : Boeing. Les silhouettes à l’échelle sont dans {ordres|Ordres de grandeur}.");
    ACTION("b747",{sil:"b747",ray:"b748",dec:"b748"});
  }
});
