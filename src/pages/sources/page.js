/* ===== Page Sources et fiabilité : valeurs recoupées, non recoupées et dates de mise à jour (données : data/maj.js, data/rubriques.js) ===== */
(()=>{
 const OK=[["Rafale","4,7 t de carburant interne, jusqu’à 6,7 t en externe ; 9,5 t d’emport externe ; 14 points d’emport","Ministère des Armées"],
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
 ["Typhoon, Gripen E, MQ-9, Mirage 2000-5","masses et portées : Typhoon 11 t, 23,5 t, 3 790 km ; Gripen E 8 t, 16,5 t, 4 000 km ; MQ-9 2 223 / 4 760 kg, 1 852 km ; Mirage 2000-5 7,5 / 17 t, 3 335 km."],
 ["Simulateur de mission","consommations (1,95 kg/km pour le Rafale, 1,75 pour le Mirage), vitesses, masses d’armement, réserves, positions arrondies des bases et des objectifs."],
 ["Coûts du simulateur","prix du carburant, entretien du Mirage 2000D et du MRTT, prix des munitions : ordres de grandeur, aucun prix unitaire publié."],
 ["Carte des accidents","positions arrondies (ville ou région), emplacements en mer ou de disparition, résumés de cause écrits sans recoupement."],
 ["Autres pages","aéroports de France (10 sans chiffre), Blue Angels, incendie (cycles au sol), patrouilles, plafonds du SR-71 et du U-2, 777X, effectifs des bases, livraisons des constructeurs."],
 ["Comparateur","dimensions, places, vitesses, moteurs, hauteurs et premiers vols."],["An-225","masse à vide (175 à 350 t selon les publications), vitesse de croisière, portées."],
 ["Aérodynamique","modèle de traînée et de consommation, finesses : ordres de grandeur."],
 ["Frise de l’histoire","dates issues des chronologies usuelles de l’aviation, non recoupées une à une."]];
 $("srt1").innerHTML="<thead><tr><th>Sujet</th><th>Valeur</th><th>Source</th></tr></thead><tbody>"+OK.map(r=>"<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>").join("")+"</tbody>";
 $("srg").innerHTML=NO.map(r=>'<div class="card st"><h3>'+r[0]+"</h3><p>"+r[1]+"</p></div>").join("");
 const T={d:"Valeurs arrêtées au",h:"Valeurs historiques",c:"Valeurs physiques (sans date)",t:"Date à renseigner"};
 const rows=Object.keys(MAJ).map(id=>{const r=RUBRIQUES.find(x=>x.id==id),m=MAJ[id];return[r?r.t:id,id,T[m[0]]+(m[0]=="d"?" "+m[1]:""),m[2]||""]}).sort((a,b)=>a[0].localeCompare(b[0],"fr"));
 $("srt2").innerHTML="<thead><tr><th>Page</th><th>État</th><th>Détail</th></tr></thead><tbody>"+rows.map(r=>'<tr><td><a href="#'+r[1]+'">'+r[0]+"</a></td><td>"+r[2]+"</td><td>"+r[3]+"</td></tr>").join("")+"</tbody>";
 SE("srsee",["{catastrophes|Catastrophes aériennes}","{mission|Simulateur de mission}","{ordres|Ordres de grandeur}"]);
})();
