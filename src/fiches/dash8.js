/* ===== Fiche : Dash 8 Q400 MR ===== */
FI.push({
  id:"dash8",
  c:"civil",
  hide:1,
  kw:"dash 8 q400 mr q400mr milan bombardier d’eau conair pélicandrome sécurité civile retardant tracker multirôle",
  t:"Dash 8 Q400 MR",
  d:"Le bombardier d’eau terrestre de la Sécurité civile : 10 000 litres.",
  sub:"Un avion de ligne régional reconverti : 10 000 litres d’eau ou de retardant, ou 64 passagers.",
  pres:["Le Dash 8 Q400 MR (MR pour « multirôle ») est un turbopropulseur régional de Bombardier, converti par la société canadienne Conair en bombardier d’eau. Son réservoir de 10 000 litres est plaqué sous le fuselage ; un calculateur commande deux portes pour un largage à débit constant, qui arrose le sol de façon régulière. En France, il porte l’indicatif « Milan ».","La Sécurité civile reçoit son premier Q400 MR en 2005. Un marché notifié à Conair le 10 janvier 2018 porte sur six appareils de plus, livrés entre juillet 2019 et juin 2023, pour remplacer les Tracker (3 tonnes d’eau contre 10). La flotte compte aujourd’hui 8 appareils, basés à Nîmes-Garons.","Contrairement au {canadair|Canadair}, le Dash ne peut pas écoper : il se recharge au sol, sur des « pélicandromes » (stations équipées de cuves et de pompes à fort débit). Mais il vole presque deux fois plus vite et couvre tout le territoire. Hors saison, il est aussi avion de transport (64 passagers ou environ 9 t de fret), d’évacuation sanitaire et de missions logistiques. Les Canadair et les Dash forment, avec l’{a400m|A400M} en renfort, les moyens aériens de lutte contre les feux."],
  spec:[
    ["Constructeur de l’avion","Bombardier, aujourd’hui De Havilland Canada"],
    ["Conversion bombardier d’eau","Conair (Canada)"],
    ["Premier vol du Q400","1998"],
    ["Premier Q400 MR en France","2005"],
    ["Moteurs","2 turbopropulseurs Pratt & Whitney Canada PW150A à six pales"],
    ["Longueur","32,8 m"],
    ["Envergure","28,4 m"],
    ["Équipage","2 pilotes"],
    ["Réservoir","10 000 L d’eau ou de retardant"],
    ["Vitesse de pointe","environ 667 km/h (600 km/h en croisière)"],
    ["Vitesse de largage","environ 230 km/h"],
    ["Hauteur de largage","environ 40 m"],
    ["Transport hors saison","64 passagers ou environ 9 t de fret"],
    ["Flotte française","8 (indicatif Milan)"],
    ["Rôle opérationnel","Guet aérien armé (GAAr) et barrières de retardant devant le front du feu"]
  ],
  tabT:"Dash 8 contre Canadair CL-415",
  tab:[
    ["","Canadair CL-415","Dash 8 Q400 MR"],
    [
      ["Capacité","6 137 L","10 000 L"],
      ["Vitesse de pointe","environ 360 km/h","environ 667 km/h"],
      ["Recharge","en écopant, 12 secondes","au sol, sur pélicandrome (environ 10 minutes)"],
      ["Rotation","environ 8 minutes sur un feu côtier","25 minutes au minimum"],
      ["Flotte française","12","8"],
      ["Hors saison","—","transport de 64 passagers ou 9 t de fret"],
      ["Idéal pour","feux côtiers et naissants","feux loin de l’eau, couverture de tout le territoire"]
    ]
  ],
  tl:[
    ["1998","Premier vol du Dash 8 Q400"],
    ["2005","Premier Q400 MR de la Sécurité civile (conversion Conair)"],
    ["10 janvier 2018","Marché de six Q400 MR notifié à Conair"],
    ["Juillet 2019","Première livraison de ce marché"],
    ["Juin 2023","Dernière livraison : la flotte atteint 8 appareils"]
  ],
  see:["{canadair|Canadair CL-415}","{a400m|Airbus A400M}","{transport|Transport et ravitailleurs}","{bases|Bases aériennes}"],
  charts(){
    ADDTOP("dash8","Chiffres clés",el=>el.innerHTML=NUMS([["10 000 L","d’eau ou de retardant par largage"],["667 km/h","vitesse de pointe (environ)"],["8","appareils dans la flotte française"],["64","passagers, hors saison des feux"]]));
    ADD("dash8","L’emport des bombardiers d’eau, en litres",el=>BARS(el,[["Tracker (retiré)",3000,"≈ 3 000 L"],["Canadair CL-415",6137,"6 137 L"],["Dash 8 Q400 MR",10000,"10 000 L",1],["A400M (renfort)",20000,"≈ 20 000 L"]]),"Sources : Sénat (Tracker 3 t, Dash 10 t), feuxdeforet.fr (CL-415, Dash 8, A400M). L’A400M n’est pas un bombardier d’eau permanent : c’est un renfort de crise avec un module amovible.");
    ADD("dash8","Vitesse de pointe des bombardiers d’eau",el=>BARS(el,[["Canadair CL-415",359,"environ 360 km/h"],["Dash 8 Q400 MR",667,"environ 667 km/h",1]]),"Sources : feuxdeforet.fr. Le Dash se recharge au sol : cette vitesse compense la distance jusqu’au feu.");
    ACTION("dash8",{sil:"q400",ray:"q400",dec:"q400"});
  }
});
