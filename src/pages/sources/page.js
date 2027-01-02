/* ===== Page Sources et fiabilité : valeurs recoupées, non recoupées et dates de mise à jour (données : data/maj.js, data/rubriques.js) ===== */
(()=>{
 const OK=[["Rafale","4,7 t de carburant interne, jusqu’à 6,7 t en externe ; 9,5 t d’emport externe ; 14 points d’emport","Ministère des Armées"],
 ["Ravitaillement : perche et panier","Perche ≈ 3 500 à 4 500 L/min ; panier ≈ 900 à 1 500 L/min (converti depuis 1 500 à 2 000 livres/min ; 400 gallons/min sur KC-46)","Congressional Research Service RL32910, Boeing"], ["Finesse du Concorde au décollage et à l’atterrissage","4","Wikipedia, Lift-to-drag ratio"], ["MQ-9 Reaper","2 223 kg à vide ; 4 760 kg au décollage ; 1 852 km","Fiche USAF"],
 ["Typhoon : masses","11 t à vide ; plus de 23,5 t au décollage","Eurofighter, Technical Guide"],
 ["SR-71 et U-2 : plafonds","plus de 85 000 ft (≈ 26 km) ; plus de 70 000 ft (≈ 21 km)","National Museum of the USAF, Smithsonian, Flight Test Museum"],
 ["Canadair CL-415 et Dash 8 (France)","12 CL-415 de 6 137 L écopés en 12 s ; 8 Dash 8 de 10 000 L","Sénat (rapport r22-838), feuxdeforet.fr"],
 ["An-225 : dimensions et masses","84 m de long, 88,4 m d’envergure ; 640 t au décollage ; 250 t de charge ; croisière ≈ 800 km/h","Antonov (cité par la presse), Skybrary, AeroCorner"],
 ["Gripen E : masses","8 t à vide ; 16,5 t au décollage","Saab (masse maximale), brochure Saab (masse à vide)"],
 ["Record de Stapp","632 mph (1 017 km/h) ; 46,2 g ; arrêt en 1,4 s, le 10 décembre 1954","US Air Force, Smithsonian"],
 ["Frise : réacteur et mur du son","He 178 le 27 août 1939 ; Yeager le 14 octobre 1947, Mach 1,06 à 13 km","aerospaceweb.org, US Air Force"],
 ["Frise : débuts des avions de ligne à réaction","Comet en service le 2 mai 1952 ; Boeing 707 en octobre 1958","Centennial of Flight Commission, IEEE Spectrum"],
 ["Boeing 777X","Première livraison visée en 2027 ; 75 % des essais de certification au 21 décembre 2026","Boeing, cité par The Seattle Times"],
 ["Accidents les plus meurtriers","Tenerife 583 ; JAL 123 520 ; Charkhi Dadri 349 ; Turkish 981 346 ; MH17 298 ; Concorde 113","Presse et encyclopédies (Al Jazeera, AeroCorner, Wikipedia)"],
 ["Patrouilles","Patrouille de France : 8 Alphajet, nom de 1953 ; Blue Angels 1946 ; Thunderbirds 1953 ; Red Arrows 1965","Assemblée nationale, Armée de l’air (dossier AEC)"],
 ["Frise : traversées et records","Blériot 25 juillet 1909 ; Lindbergh 20-21 mai 1927 (33 h 30) ; Voyager 14-23 décembre 1986 ; Solar Impulse 2, tour du monde achevé en juillet 2016","Universalis, FAI, Air & Space Magazine"],
 ["Mirage 2000 : convoyage","3 335 km avec trois réservoirs externes","Federation of American Scientists"],
 ["Carte : dix bilans d’accidents","AI 182 329 ; Iran Air 655 290 ; AA 191 273 ; KAL 007 269 ; AA 587 265 ; China Airlines 140 264 ; Lion Air 610 189 ; Ethiopian 302 157 ; Germanwings 150 ; MH17 298","Wikipedia (liste des accidents les plus meurtriers), CBS News, presse"],
 ["Temps de rotation","25 min chez les compagnies à bas coût ; moyenne prévue en Europe de 50 min pour un A320 ou un 737, 119 min pour un gros-porteur (2022)","EUROCONTROL (cité par MiGFlug), presse"],
 ["Carte : 24 bilans de plus","Il-76 (Iran 2003) 275, Nigeria 2120 261, Il-76 (Algérie 2018) 257, Air New Zealand 901 257, Arrow Air 256, Air Africa 251, Garuda 152 234, TWA 800 230, Swissair 111 229, China Airlines 611 225, Metrojet 224, Lauda 223, EgyptAir 990 217, China Airlines 676 202, Aeroflot 5143 200, TAM 3054 199, Jeju Air 179, Ukraine 752 176, Pulkovo 612 170, Caspian 168, AirAsia 8501 162, West Caribbean 160, Spanair 154, Yemenia 152","Wikipedia (listes d’accidents), presse"],
 ["Korean Air 801 : bilan","228 ou 229 morts selon les sources ; le site retient 229","Presse, Wikipedia"],
 ["Mirage 2000D","6,2 t de carburant maximum, réservoirs de 2 000 L","Ministère des Armées, FAS"],
 ["A330 MRTT","111 t de carburant ; 1 300 kg/min par nacelle ; 64 t transférables à 500 NM (attente de 5 h)","Airbus"],
 ["A330 MRTT : masse à vide","environ 120 t (autres sources : environ 125 t)","Bundeswehr"],
 ["SCALP-EG","1 300 kg","MBDA"],
 ["C-5M","8 890 km avec 120 000 lb de fret ; environ 12 964 km sans fret","USAF"],
 ["F-22","19,7 t à vide ; 38 t au décollage ; convoyage de 2 963 km","USAF"],
 ["F-35A","13 290 kg à vide ; 31 800 kg ; 2 200 km sur carburant interne","Lockheed Martin"],
 ["Entretien du Rafale","14 596 €/h (entretien programmé 2009-2013) ; environ 20 000 €/h tout compris (2024)","Cour des comptes ; armée de l’Air"],
 ["Raid Serval, 13 janvier 2013","quatre Rafale de Saint-Dizier à N’Djamena, 9 h 35, 5 ravitaillements, deux C-135FR","Recoupé (source non précisée)"],
 ["Horizon radioélectrique","4,12 × (√ha + √h) km, antenne à 20 m (hypothèse marquée *)","Formule physique"],
 ["C-17","hauteur 16,79 m, 102 parachutistes, premier vol le 15 septembre 1991","USAF"],
 ["C-5M et F-22","hauteurs (19,84 m et 5,1 m), moteurs, premiers vols","USAF"],
 ["A320 et A380","hauteurs (11,76 m et 24,1 m), premiers vols","Airbus, Skybrary"],
 ["An-225","dimensions, moteurs, soute, masse maximale, dates","Sources publiées"],
 ["Liste des accidents (carte)","morts, dates, types d’avion et phases de vol des accidents de 50 morts ou plus","Wikipédia, liste des accidents d’aviation les plus meurtriers (3 septembre 2026)"]];
 const NO=[["Décollage","A330 MRTT : 2 800 m ; aucune distance à masse maximale au niveau de la mer n’a été retrouvée pour le Gripen E, le F-22, le C-5M, le MQ-9, le Typhoon, le F-35 et le Mirage."],
 ["Typhoon, Gripen E, Mirage 2000-5 (masses)","portées et masses : Typhoon 3 790 km ; Gripen E 4 000 km ; Mirage 2000-5 7,5 / 17 t, 3 335 km."],
 ["Simulateur de mission","consommations (1,95 kg/km pour le Rafale, 1,75 pour le Mirage), vitesses, masses d’armement, réserves, positions arrondies des bases et des objectifs."],
 ["Coûts du simulateur","prix du carburant, entretien du Mirage 2000D et du MRTT, prix des munitions : ordres de grandeur, aucun prix unitaire publié."],
 ["Carte des accidents","positions arrondies (ville ou région), emplacements en mer ou de disparition, résumés de cause écrits sans recoupement."],
 ["Autres pages","aéroports de France (10 sans chiffre), Blue Angels, incendie (cycles au sol), effectifs des bases, livraisons des constructeurs."],
 ["Comparateur","dimensions, places, vitesses, moteurs, hauteurs et premiers vols."],["An-225","masse à vide (175 à 350 t selon les publications), portées."],
 ["Aérodynamique","modèle de traînée et de consommation, finesses : ordres de grandeur."],
 ["Frise de l’histoire","seules quelques dates sont recoupées (voir plus haut) ; les autres viennent des chronologies usuelles."]];
 $("srt1").innerHTML="<thead><tr><th>Sujet</th><th>Valeur</th><th>Source</th></tr></thead><tbody>"+OK.map(r=>"<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>").join("")+"</tbody>";
 $("srg").innerHTML=NO.map(r=>'<div class="card st"><h3>'+r[0]+"</h3><p>"+r[1]+"</p></div>").join("");
 const T={d:"Valeurs arrêtées au",h:"Valeurs historiques",c:"Valeurs physiques (sans date)",t:"Date à renseigner"};
 const rows=Object.keys(MAJ).map(id=>{const r=RUBRIQUES.find(x=>x.id==id),m=MAJ[id];return[r?r.t:id,id,T[m[0]]+(m[0]=="d"?" "+m[1]:""),m[2]||""]}).sort((a,b)=>a[0].localeCompare(b[0],"fr"));
 $("srt2").innerHTML="<thead><tr><th>Page</th><th>État</th><th>Détail</th></tr></thead><tbody>"+rows.map(r=>'<tr><td><a href="#'+r[1]+'">'+r[0]+"</a></td><td>"+r[2]+"</td><td>"+r[3]+"</td></tr>").join("")+"</tbody>";
 SE("srsee",["{catastrophes|Catastrophes aériennes}","{mission|Simulateur de mission}","{ordres|Ordres de grandeur}"]);
})();
