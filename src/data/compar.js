/* ===== Comparateur : informations complémentaires (non recoupées, affichées avec *) =====
   [places, vitesse km/h (croisière pour les avions de transport, maximale pour les chasseurs et avions d'essai), moteurs, hauteur m, premier vol, portée km (si absente de avions.js)] */
/* champs recoupés avec une source publiée (pas d’astérisque) : p places, v vitesse, m moteurs, h hauteur, y premier vol, d longueur et envergure.
   Sources : fiches officielles USAF (C-17, C-5M, F-22), Airbus « Facts and Figures » (A380), Airbus et Skybrary (A320). */
const CPXOK={an225:"mhyd",a320:"mhyd",a380:"hyd",c17:"pvmhyd",c5:"mhyd",f22:"pmhyd"};
const CPX={
an225:["6 membres d’équipage",800,"6 × Progress D-18T",18.1,1988],
a350:["300 à 350 passagers (3 classes)",903,"2 × Trent XWB-84",17.05,2013],
a380:["525 passagers (3 classes)",900,"4 × Trent 900 ou GP7200",24.1,2005],
b747:["410 passagers (3 classes)",910,"4 × GEnx-2B",19.4,2010],
b777:["365 passagers",900,"2 × GE90-115B",18.5,2003],
a330:["247 passagers",870,"2 × CF6, Trent 700 ou PW4000",17.4,1997,13450],
a400m:["116 parachutistes",780,"4 × TP400-D6",14.7,2009,8700],
c17:["102 parachutistes",830,"4 × F117-PW-100",16.8,1991,4480],
c5:["environ 70 passagers en pont supérieur",830,"4 × F138 (CF6)",19.8,1968],
b737:["162 à 189 passagers",840,"2 × CFM56-7B",12.5,1997],
a320:["150 à 180 passagers",840,"2 × CFM56 ou V2500",11.8,1987,6150],
q400:["78 passagers",660,"2 × PW150A",8.3,1998],
cl415:["2 pilotes, 6 t d’eau",330,"2 × PW123AF",8.9,1993],
concorde:["100 passagers",2150,"4 × Olympus 593",12.2,1969,7200],
rafale:["1 ou 2 pilotes",1910,"2 × Safran M88",5.3,1986],
mirage:["1 ou 2 pilotes",2340,"1 × Snecma M53",5.2,1978,3335],
typhoon:["1 ou 2 pilotes",2125,"2 × EJ200",5.3,1994,3790],
f35:["1 pilote",1960,"1 × F135",4.4,2006,2200],
f22:["1 pilote",2400,"2 × F119",5.1,1997,2963],
gripen:["1 ou 2 pilotes",2100,"1 × F414",4.5,2017,4000],
reaper:["aucun (drone)",480,"1 × TPE331",3.8,2001,1852],
c172:["1 pilote et 3 passagers",230,"1 × Lycoming IO-360",2.7,1955],
sr71:["2 membres d’équipage",3530,"2 × J58",5.6,1964,5400],
x15:["1 pilote",7270,"1 × XLR99 (fusée)",4.1,1959],
flyer:["1 pilote",48,"1 moteur de 12 ch",2.8,1903,0.26]
};
