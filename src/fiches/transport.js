/* ===== Fiche : Avions de transport et ravitailleurs ===== */
FI.push({
  id:"transport",
  c:"militaire",
  hide:1,
  kw:"transport ravitailleur tanker a400m mrtt c-130 hercules c-17 globemaster c-5 galaxy super galaxy kc-135 stratotanker kc-46 pegasus fret",
  t:"Avions de transport et ravitailleurs",
  d:"A400M, C-130J, C-17, C-5, A330 MRTT, KC-135, KC-46 : charges, carburant et comparatifs.",
  sub:"Ceux qui déplacent le fret, les troupes et le carburant des autres avions.",
  pres:["Un avion de transport militaire déplace des troupes, des véhicules et du fret. Un ravitailleur donne du carburant en vol aux chasseurs et aux gros avions, ce qui multiplie leur rayon d’action. Certains font les deux, comme l’{a330mrtt|A330 MRTT} ou l’{a400m|A400M}.","Le transport se mesure en charge utile et en taille de soute ; le ravitailleur se mesure en carburant livrable et en distance. Trois appareils américains s’ajoutent ici : le C-5 Galaxy (le plus grand transporteur de l’US Air Force), le KC-135 Stratotanker (le ravitailleur historique) et le KC-46A Pegasus (son successeur, dérivé du Boeing 767). Les charges utiles varient selon la source et la configuration. Les chiffres du tableau viennent de fiches de l’US Air Force (C-17), d’Airbus (A400M, MRTT) et de comparatifs publics (C-130J) : à lire comme des ordres de grandeur."],
  tab:[
    ["Appareil","Premier vol","Charge utile max","Masse max au décollage","Longueur","Envergure"],
    [
      ["{a400m|Airbus A400M Atlas}","2009","37 t","141 t","45,1 m","42,4 m"],
      ["Lockheed C-130J Super Hercules","1996 (version J)","environ 19 t","environ 74,5 t","29,8 m","40,4 m"],
      ["Boeing C-17 Globemaster III","1991","77,5 t","265 t","53 m","51,75 m"],
      ["Lockheed C-5M Super Galaxy","1968 (C-5A) ; 2006 (C-5M)","127,5 t","381 t","75,3 m","67,9 m"],
      ["{a330mrtt|Airbus A330 MRTT}","2007","jusqu’à 45 t, plus 111 t de carburant","233 t (242 t pour le MRTT+)","58,8 m","60,3 m"]
    ]
  ],
  tl:[
    ["1954","Premier vol du C-130 Hercules d’origine (le C-130J, version modernisée, vole en 1996)."],
    ["1956","Premier vol du KC-135 Stratotanker (date non recoupée)."],
    ["30 juin 1968","Premier vol du C-5 Galaxy (livraison du premier avion opérationnel en juin 1970)."],
    ["1991","Premier vol du C-17 Globemaster III."],
    ["2007","Premier vol de l’A330 MRTT."],
    ["11 décembre 2009","Premier vol de l’A400M."],
    ["1er août 2013","Première livraison d’un A400M, à la France."],
    ["Décembre 2014","Premier vol du KC-46A Pegasus."],
    ["25 janvier 2019","Première livraison d’un KC-46A, à la base de McConnell (Kansas)."]
  ],
  see:["{a400m|Airbus A400M}","{a330mrtt|Airbus A330 MRTT}","{boeing-defense|Boeing défense}","{lockheed|Lockheed Martin}","{bases|Bases aériennes}","{rafale|Rafale}"],
  charts(){
    ADD("transport","Charge utile maximale (tonnes)",el=>BARS(el,[["C-130J",19.1,"environ 19 t"],["A400M",37,"37 t"],["A330 MRTT",45,"jusqu’à 45 t"],["C-17",77.5,"77,5 t"],["C-5M",127.5,"127,5 t",1]],"tonnes (t)"),"Sources : fiches de l’US Air Force (C-17, C-5M), Airbus (A400M, MRTT) et comparatifs publics (C-130J).");
    ADD("transport","Les ravitailleurs : A330 MRTT, KC-46A et KC-135",el=>{el.innerHTML='<div class="tw wide"><table id="trtk"></table></div><div class="figs" id="trph" style="margin-top:14px"></div>';
      TB("trtk",["Appareil","Premier vol","Carburant","Fret ou passagers","Masse max au décollage","À retenir"],[
       ["{a330mrtt|Airbus A330 MRTT}","2007","111 t (capacité)","jusqu’à 45 t","233 t (242 t pour le MRTT+)","Perche et nacelles ; peut transporter des passagers"],
       ["Boeing KC-46A Pegasus","décembre 2014","96,3 t (capacité)","29,5 t de fret, 58 passagers","188,2 t","Dérivé du 767, perche à commandes électriques ; contrat de 179 appareils"],
       ["Boeing KC-135R/T Stratotanker","1956 *","150 000 lb (≈ 68 t) livrables à 1 500 miles (≈ 2 400 km)","—","—","Le premier ravitailleur à réaction de l’US Air Force : plus de 700 achetés, plus de 400 modernisés"]]);
      $("trph").innerHTML=[["transport/kc-135-stratotanker.jpg","KC-135 Stratotanker"],["transport/kc-46a-pegasus.jpg","KC-46A Pegasus"],["a330mrtt/a330-mrtt.jpg","Airbus A330 MRTT"]].map(x=>pfig(x[0],x[1],"3/2")).join("")},"Sources : fiches de l’US Air Force (KC-46A, C-5M), CSIS Aerospace 101 (KC-135), Airbus (MRTT). Capacité de carburant et carburant livrable sont deux grandeurs différentes : un ravitailleur ne peut pas tout donner, il garde de quoi rentrer. * Non recoupé.");
    ADD("transport","Transport ou ravitailleur : deux métiers",el=>{el.innerHTML='<div class="tw wide"><table id="trvs"></table></div>';
      TB("trvs",["","Avion de transport","Ravitailleur"],[
       ["Ce qu’on mesure","La charge utile (tonnes) et la taille de la soute","Le carburant livrable (tonnes) et la distance à laquelle on peut le livrer"],
       ["Ce qu’il emporte","Troupes, véhicules, hélicoptères, fret","Du carburant dans des réservoirs, plus de la place pour des passagers et du fret"],
       ["Comment il livre","Par rampe, par parachutage ou à l’atterrissage","En vol : par perche rigide ou par tuyau et panier"],
       ["Exemples dans cette page","C-130J, A400M, C-17, C-5M","A330 MRTT, KC-46A, KC-135"],
       ["Les deux à la fois","L’A400M peut ravitailler en vol en configuration spécifique","L’A330 MRTT et le KC-46A transportent aussi du fret et des passagers"]])},lk("L’A400M et l’A330 MRTT font les deux : c’est une tendance des avions modernes. Voir aussi {a400m|A400M} et {a330mrtt|A330 MRTT}."));
    ACTION("transport",{sil:"c5",ray:"c5m"});
  }
});
