/* ===== Page Histoire et records : frise classique (détails au survol) + records ===== */
(()=>{
 const EV=[
 [1903,"Wright Flyer","17 décembre, Kitty Hawk : premier vol motorisé, 12 secondes et environ 37 m.","r",0,"flyer"],
 [1909,"Blériot XI","25 juillet : la traversée de la Manche en environ 37 minutes.","r"],
 [1914,"Première ligne régulière","1er janvier : un hydravion relie Saint-Pétersbourg à Tampa, en Floride, avec des passagers payants.","c"],
 [1915,"Fokker E.I","Un dispositif de synchronisation permet de tirer à travers l’hélice : l’un des premiers avions de chasse.","m"],
 [1919,"Alcock et Brown","14 et 15 juin : première traversée de l’Atlantique Nord sans escale, de Terre-Neuve à l’Irlande.","r"],
 [1927,"Lindbergh","20 et 21 mai : New York–Paris en solitaire, environ 33 h 30 sur 5 800 km.","r"],
 [1935,"Douglas DC-3","17 décembre : premier vol de l’avion qui rend le transport aérien rentable.","c"],
 [1939,"Heinkel He 178","27 août : premier vol d’un avion à turboréacteur.","m"],
 [1944,"Messerschmitt Me 262","Premier chasseur à réaction utilisé au combat.","m"],
 [1947,"Bell X-1","14 octobre : Chuck Yeager franchit le mur du son, environ Mach 1,06 à 13 km d’altitude.","r","records"],
 [1952,"de Havilland Comet","2 mai : première ligne commerciale à réaction, Londres–Johannesburg.","c"],
 [1958,"Boeing 707","Octobre : le jet de masse ouvre la traversée de l’Atlantique Nord à Pan Am.","c"],
 [1964,"Lockheed SR-71","22 décembre : premier vol. Record de vitesse d’un avion à réaction à air : environ 3 530 km/h (1976).","m","records","sr71"],
 [1967,"North American X-15","Record de vitesse d’un avion piloté : environ 7 270 km/h, Mach 6,7.","r","records","x15"],
 [1969,"Boeing 747","9 février : premier vol du premier gros porteur.","c","b747","b747"],
 [1969,"Concorde","2 mars : premier vol du prototype 001, à Toulouse.","c","concorde","concorde"],
 [1976,"Concorde en service","21 janvier : Londres et Paris vers Bahreïn et Rio de Janeiro.","c","concorde","concorde"],
 [1978,"Mirage 2000","10 mars : premier vol de l’avion de combat à aile delta.","m","mirage","mirage"],
 [1986,"Rafale A","4 juillet : premier vol du démonstrateur.","m","rafale","rafale"],
 [1986,"Voyager","Premier tour du monde sans escale ni ravitaillement : environ 9 jours.","r","records"],
 [1987,"Airbus A320","22 février : premier vol de l’avion de ligne aux commandes de vol électriques.","c","a320","a320"],
 [1994,"Eurofighter Typhoon","27 mars : premier vol du prototype DA1.","m","typhoon","typhoon"],
 [1994,"Boeing 777","12 juin : premier vol du premier avion de ligne conçu entièrement par ordinateur.","c","b777","b777"],
 [1997,"F-22 Raptor","7 septembre : premier vol de l’avion de combat furtif.","m","f22","f22"],
 [2000,"Accident du Concorde","25 juillet, Gonesse : 113 morts. Le Concorde est retiré du service en 2003.","c","catastrophes"],
 [2005,"Airbus A380","27 avril : premier vol du plus gros avion de ligne.","c","a380","a380"],
 [2006,"Lockheed Martin F-35","15 décembre : premier vol du F-35A.","m","f35","f35"],
 [2009,"Amerrissage sur l’Hudson","15 janvier : l’Airbus A320 de l’US Airways 1549 amerrit, les 155 personnes à bord sont sauvées.","c","catastrophes"],
 [2009,"Airbus A400M","11 décembre : premier vol du transport tactique européen.","m","a400m","a400m"],
 [2009,"Boeing 787","15 décembre : premier vol du Dreamliner.","c"],
 [2013,"Airbus A350","14 juin : premier vol de l’A350-900.","c"],
 [2016,"Solar Impulse 2","Tour du monde à l’énergie solaire, en plusieurs étapes.","r"],
 [2022,"Antonov An-225","Le plus gros avion jamais construit est détruit à Hostomel, en Ukraine.","r"]];
 const MORE={"Wright Flyer": "Aux commandes : Orville Wright. Envergure : 12,3 m.", "Blériot XI": "Louis Blériot part des environs de Calais et se pose à Douvres.", "Alcock et Brown": "Ils volent sur un bombardier Vickers Vimy modifié.", "Lindbergh": "Son avion, le Spirit of St. Louis, est un monoplan monomoteur.", "Heinkel He 178": "Pilote d’essai : Erich Warsitz.", "Bell X-1": "L’avion est largué depuis un bombardier B-29.", "Boeing 747": "Il reste en production plus de cinquante ans, jusqu’en 2022-2023.", "Concorde": "Il vole à environ Mach 2, soit plus de 2 000 km/h.", "Voyager": "Équipage : Dick Rutan et Jeana Yeager.", "Airbus A320": "Le mini-manche remplace le volant de pilotage.", "Airbus A380": "Entrée en service en 2007 avec Singapore Airlines.", "Antonov An-225": "Construit à un seul exemplaire, 640 t au décollage.", "Amerrissage sur l’Hudson": "Commandant : Chesley Sullenberger.", "Concorde en service": "Exploité par British Airways et Air France."};
 EV.push([2003,"Retrait du Concorde","24 octobre : derniers vols commerciaux.","c","concorde","concorde"]);EV.sort((a,b)=>a[0]-b[0]);
 const TH={c:["Civil","#4aa3ff"],m:["Militaire","#ffb347"],r:["Records","#5fe0b0"]},fr=n=>n.toLocaleString("fr-FR",{maximumFractionDigits:1});
 const box=$("htl"),W=1100,AY=190,LH=31;
 /* échelle en deux parties : les années après 1945, plus chargées, ont plus de place */
 const X=y=>30+(y<1945?(y-1900)/45*.34:.34+(y-1945)/80*.66)*(W-60);
 /* chaque étiquette prend la première ligne libre, alternativement au-dessus et au-dessous de l'axe */
 const lanes=[],pos=EV.map(e=>{const name=e[1].replace("Amerrissage sur l’Hudson","Hudson").replace("Première ligne régulière","1re ligne régulière").replace("North American ","").replace("Lockheed Martin ","").replace("de Havilland ","").replace("Messerschmitt ","").replace("Eurofighter ",""),w=Math.max(46,name.length*6.3+14),x=X(e[0]),l=Math.min(Math.max(x-w/2,2),W-w-2);let k=0;while((lanes[k]||[]).some(s=>l<s[1]+4&&l+w+4>s[0]))k++;(lanes[k]=lanes[k]||[]).push([l,l+w]);return{x,l,w,k,name}});
 const up=k=>k%2==0,row=k=>Math.floor(k/2),nu=Math.ceil(lanes.length/2),top=Math.max(AY,nu*LH+24),H=top+Math.floor(lanes.length/2)*LH+36;
 let g='<line x1="20" y1="'+top+'" x2="'+(W-20)+'" y2="'+top+'" class="fax"/>';
 for(const d of [1900,1910,1920,1930,1940,1950,1960,1970,1980,1990,2000,2010,2020])g+='<line x1="'+X(d)+'" x2="'+X(d)+'" y1="'+(top-4)+'" y2="'+(top+4)+'" class="fax"/><text x="'+X(d)+'" y="'+(H-6)+'" class="fdec">'+d+"</text>";
 g+=EV.map((e,i)=>{const p=pos[i],u=up(p.k),ly=u?top-22-row(p.k)*LH:top+22+row(p.k)*LH,c=TH[e[3]][1];
  return'<g class="fev" tabindex="0" role="button" data-i="'+i+'" data-t="'+e[3]+'" style="--c:'+c+'" aria-label="'+e[0]+" : "+e[1]+'"><line x1="'+p.x+'" y1="'+top+'" x2="'+p.x+'" y2="'+(u?ly+9:ly-9)+'" class="fst"/><circle cx="'+p.x+'" cy="'+top+'" r="5.5"/><rect x="'+p.l+'" y="'+(ly-11)+'" width="'+p.w+'" height="22" rx="11"/><text x="'+(p.l+p.w/2)+'" y="'+(ly+4)+'">'+p.name+"</text></g>"}).join("");
 box.innerHTML='<div class="chips" id="hzf"></div><div class="fsc"><svg id="frsvg" viewBox="0 0 '+W+" "+H+'" style="min-width:'+W*.82+'px">'+g+'</svg></div><div class="fdt" id="frdt" aria-live="polite"></div><p class="src">Passe sur un jalon (ou touche-le) pour les détails ; les flèches du clavier passent d’un jalon à l’autre. Dates : chronologies usuelles de l’aviation, non recoupées une à une *.</p>';
 const sil=id=>{const a=SILX.AC.find(q=>q[0]==id);if(!a)return"";const sh=SILX.shape(a[2],a[3],a[4]),S=1.45;return'<figure><svg viewBox="'+(-a[3]/2)+" 0 "+a[3]+" "+a[2]+'" width="'+a[3]*S+'" height="'+a[2]*S+'"><path d="'+sh.d+'" fill="#0d1628" stroke="#ffb347" stroke-width="'+1.4/S+'" stroke-linejoin="round"/></svg><figcaption>'+fr(a[3])+" m d’envergure</figcaption></figure>"};
 const IMG={"Wright Flyer":0,"Blériot XI":1,"Lindbergh":2,"Douglas DC-3":3},photo=i=>{const x=PHOTOS.frise[i];return'<figure class=fph><img src="images/'+x[0]+'" alt="'+x[1]+'" decoding=async><figcaption>'+x[1]+"</figcaption></figure>"};
 const shot=e=>{const R=PHOTOS.records||[],x=e[1]=="Accident du Concorde"?PHOTOS.catastrophes[0]:e[1]=="Boeing 787"?["liners/b787-air-canada.jpg","Boeing 787 d’Air Canada"]:e[1]=="Airbus A350"?["liners/a350-1000-airbus.jpg","Airbus A350-1000"]:e[1]=="Antonov An-225"?["an225/an225-decollage.jpg","Antonov An-225"]:e[1]=="Lockheed SR-71"?R[0]:e[1]=="Bell X-1"?R[1]:(PHOTOS[e[4]]&&e[4]!="records"&&e[4]!="catastrophes"?PHOTOS[e[4]][0]:null);return x?'<figure class=fph><img src="images/'+x[0]+'" alt="'+x[1]+'" decoding=async><figcaption>'+x[1]+"</figcaption></figure>":""};
 const evs=[...box.querySelectorAll(".fev")];let cur=-1;
 const set=i=>{if(i==cur)return;cur=i;const e=EV[i];evs.forEach(v=>v.classList.toggle("on",+v.dataset.i==i));
  $("frdt").style.borderLeftColor=TH[e[3]][1];$("frdt").innerHTML='<div><time style="color:'+TH[e[3]][1]+'">'+e[0]+"</time><h3>"+e[1]+"</h3><p>"+e[2]+(MORE[e[1]]?" "+MORE[e[1]]:"")+"</p><span class=ftag>"+TH[e[3]][0]+"</span>"+(e[4]&&e[4]!="records"&&document.getElementById(e[4])?' <a href="#'+e[4]+'">Voir la page →</a>':"")+"</div>"+(IMG[e[1]]!=null?photo(IMG[e[1]]):shot(e)||(e[5]?sil(e[5]):""))};
 evs.forEach(v=>{const i=+v.dataset.i;v.onmouseenter=v.onfocus=v.onclick=()=>set(i);v.onkeydown=ev=>{const d=ev.key=="ArrowRight"?1:ev.key=="ArrowLeft"?-1:0;if(d){ev.preventDefault();const n=evs[(i+d+evs.length)%evs.length];n.focus()}}});
 let F="";const f=$("hzf");[["","Tout"]].concat(Object.keys(TH).map(k=>[k,TH[k][0]])).forEach(([k,t])=>{const b=document.createElement("button");b.textContent=t+" ("+(k?EV.filter(e=>e[3]==k).length:EV.length)+")";if(!k)b.className="on";b.onclick=()=>{F=k;f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));evs.forEach(v=>v.classList.toggle("dim",!!F&&v.dataset.t!=F))};f.append(b)});
 set(EV.findIndex(e=>e[1]=="Wright Flyer"));
})();
$("rec").innerHTML=[["Vitesse, avion piloté","X-15 : environ 7 270 km/h (Mach 6,7), 1967."],["Vitesse, avion à réaction à air","SR-71 : environ 3 530 km/h (Mach 3,3), 1976."],["Altitude, avion-fusée","X-15 : 107,8 km, 1963, au-delà de la ligne de Kármán."],["Saut depuis la stratosphère","Baumgartner : 39 km, 2012, avec une vitesse supérieure à Mach 1."],["Tour du monde sans escale","Voyager : environ 9 jours, 1986."],["Traversée de l’Atlantique Nord","Concorde : record New York–Londres en 2 h 52, 1996."],["Plus gros avion","Antonov An-225 : environ 640 t au décollage, détruit en 2022."],["Plus grande envergure","Stratolaunch Roc : environ 117 m."]].map(r=>`<div class="card st"><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join("");
SE("hsee",["{atmosphere|Atmosphère et Mach}","{dassault|Dassault Aviation}","{savoirs|Savoirs}"]);
