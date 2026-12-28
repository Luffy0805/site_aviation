/* ===== Source de données unique : avions (masses, portées, distances, consommation) =====
   Une fiche par avion ; les pages Décollage, Rayon d’action et Consommation la lisent via AVI.
   n/nr/nc = nom affiché sur chaque page ; vide, mtow = masses (t) ; s0 = distance de décollage à masse max, ISA niveau mer (m) ;
   portee = km ; pn = condition de la portée ; rt = fiabilité de la portée (1 = valeur publiée et recoupée, 0 = astérisque) ; sieges, ca (L), cb (L/100 km) = modèle de consommation ; col = couleur. */
const AVIONS=[
 {"id":"c172","n":"Cessna 172S","vide":0.78,"mtow":1.157,"s0":515,"nr":"Cessna 172","portee":1185,"pn":"à 75 % de puissance","rt":0},
 {"id":"q400","n":"Dash 8 Q400","vide":17.8,"mtow":29.26,"s0":1425,"nr":"Dash 8 Q400","portee":2040,"rt":1,"nc":"Dash 8 Q400 (turbopropulseur)","sieges":78,"ca":300,"cb":2,"col":"#ff9ad5"},
 {"id":"cl415","n":"Canadair CL-415","vide":12.9,"mtow":19.86,"s0":850,"nr":"Canadair CL-415","portee":2400,"rt":0},
 {"id":"rafale","n":"Rafale C","vide":9.85,"mtow":24.5,"s0":1000,"nr":"Rafale (convoyage)","portee":3700,"pn":"avec réservoirs externes","rt":1},
 {"id":"a320","n":"Airbus A320","vide":42.6,"mtow":78,"s0":2090},
 {"id":"b738","n":"Boeing 737-800","vide":41.4,"mtow":79,"s0":2300,"nr":"Boeing 737-800","portee":5436,"rt":1},
 {"id":"a321","n":"Airbus A321neo","vide":50.1,"mtow":97,"s0":2300},
 {"id":"a332","n":"Airbus A330-200","vide":119.5,"mtow":242,"s0":2800},
 {"id":"a359","n":"Airbus A350-900","vide":142.4,"mtow":283,"s0":2600,"nr":"Airbus A350-900","portee":15000,"rt":1,"nc":"Airbus A350-900","sieges":325,"ca":2300,"cb":5.3,"col":"#5fd0a0"},
 {"id":"b77w","n":"Boeing 777-300ER","vide":167.8,"mtow":351.5,"s0":3050,"nr":"Boeing 777-300ER","portee":13649,"rt":1,"nc":"Boeing 777-300ER","sieges":365,"ca":3000,"cb":7.4,"col":"#ffb347"},
 {"id":"b748","n":"Boeing 747-8","vide":220.1,"mtow":447.7,"s0":3100,"nr":"Boeing 747-8","portee":14815,"rt":1},
 {"id":"a388","n":"Airbus A380","vide":277,"mtow":575,"s0":2950,"nr":"Airbus A380","portee":15200,"rt":1,"nc":"Airbus A380","sieges":525,"ca":4500,"cb":9.6,"col":"#c58bff"},
 {"id":"a400m","n":"Airbus A400M","vide":76.5,"mtow":141,"s0":1000,"nr":"A400M (sans charge)","portee":8900,"pn":"convoyage","rt":0},
 {"id":"concorde","n":"Concorde","vide":78.7,"mtow":185.1,"s0":3400,"nr":"Concorde","portee":7250,"rt":1},
 {"id":"c5m","nr":"Lockheed C-5M (54 t de fret)","portee":8890,"pn":"avec 54 t de fret","rt":1},
 {"id":"a320n","nr":"Airbus A320neo","portee":6300,"rt":1,"nc":"Airbus A320neo","sieges":180,"ca":900,"cb":2.5,"col":"#4aa3ff"},
 {"id":"b789","nr":"Boeing 787-9","portee":14140,"rt":1},
 {"id":"mrtt","nr":"A330 MRTT (convoyage)","portee":14800,"rt":0,"n":"Airbus A330 MRTT","vide":120,"mtow":233,"s0":2800},
 {"id":"a35u","nr":"Airbus A350-1000 ULR","portee":17960,"pn":"vol sans escale Sydney–Londres (Qantas)","rt":1},
 {"id":"gripen","nr":"Saab Gripen E (convoyage)","portee":4000,"pn":"convoyage","rt":0},
 {"id":"f22","nr":"Lockheed Martin F-22 (convoyage)","portee":2963,"pn":"avec 2 réservoirs externes, valeur minimale","rt":1},
 {"id":"reaper","nr":"General Atomics MQ-9 (standard)","portee":1852,"pn":"version standard","rt":0},
 {"id":"typhoon","n":"Eurofighter Typhoon","vide":11,"mtow":23.5,"nr":"Eurofighter Typhoon (convoyage)","portee":3790,"pn":"3 réservoirs externes","rt":0},
 {"id":"f35","n":"Lockheed Martin F-35A","vide":13.29,"mtow":31.8,"nr":"Lockheed Martin F-35A (carburant interne)","portee":2200,"pn":"carburant interne, plus de","rt":1},
 {"id":"mirage","n":"Dassault Mirage 2000-5","vide":7.5,"mtow":17,"nr":"Dassault Mirage 2000-5 (convoyage)","portee":3335,"pn":"carburant auxiliaire","rt":0},
 {"id":"an225","n":"Antonov An-225","vide":285,"mtow":640,"s0":3500,"nr":"Antonov An-225","portee":15400,"pn":"convoyage, sans chargement","rt":0}
];
/* longueur (m) et envergure (m) : lues par les silhouettes à l’échelle et les comparatifs d’Ordres de grandeur */
const DIMS={"an225":[84,88.4],"a388":[72.72,79.75],"b748":[76.3,68.4],"b77w":[73.9,64.8],"a332":[58.8,60.3],"a400m":[45.1,42.4],"c17":[53.0,51.8],"c5m":[75.3,67.9],"b738":[39.5,35.8],"a320":[37.57,35.8],"q400":[32.8,28.4],"cl415":[19.82,28.6],"concorde":[61.66,25.6],"rafale":[15.27,10.9],"mirage":[14.36,9.13],"typhoon":[15.96,10.95],"f35":[15.7,10.7],"f22":[18.9,13.56],"gripen":[15.2,8.6],"reaper":[11.0,20.0],"c172":[8.3,11.0],"sr71":[32.74,16.94],"x15":[15.45,6.8],"flyer":[6.4,12.3]};
/* avions qui n’ont pas d’autre fiche : nom, masse max (t), envergure (m), masse à vide (t) */
const AVEXTRA={"h4":{"n":"Hughes H-4 Hercules (Spruce Goose)","env":97.5},"roc":{"n":"Stratolaunch Roc","env":117},"flyer":{"n":"Wright Flyer (1903)","vide":0.274}};
const AVI={
 get:id=>AVIONS.find(a=>a.id==id)||AVEXTRA[id],
 L:id=>(DIMS[id]||[])[0],B:id=>(DIMS[id]||[])[1]||(AVEXTRA[id]||{}).env,

 /* mêmes tableaux qu’avant, pour ne pas toucher au code des pages */
 dec:()=>["c172", "q400", "cl415", "rafale", "a320", "b738", "a321", "a332", "mrtt", "a359", "b77w", "b748", "a388", "a400m", "concorde", "an225"].map(i=>AVI.get(i)).map(a=>[a.id,a.n,a.vide,a.mtow,a.s0]),
 ray:()=>["c172", "q400", "cl415", "rafale", "c5m", "b738", "a320n", "a400m", "concorde", "b77w", "b789", "b748", "mrtt", "a359", "a388", "a35u", "gripen", "f22", "reaper", "typhoon", "f35", "mirage", "an225"].map(i=>AVI.get(i)).map(a=>[a.id,a.nr,a.portee,a.pn||"",a.rt]),
 conso:()=>["a320n", "a359", "b77w", "a388", "q400"].map(i=>AVI.get(i)).map(a=>[a.id,a.nc,a.sieges,a.ca,a.cb,a.portee,a.col])
};
