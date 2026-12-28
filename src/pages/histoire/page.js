/* ===== Page Histoire de l'aviation : frise défilante filtrable, silhouettes à l'échelle (SILX) ===== */
(()=>{
 /* [année, titre, texte, thème (c civil, m militaire, r record), page liée, silhouette] */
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
 const TH={c:["Civil","civil"],m:["Militaire","militaire"],r:["Records","record"]},fr=n=>n.toLocaleString("fr-FR",{maximumFractionDigits:1});
 const SC=1.5,sil=id=>{const a=window.SILX&&SILX.AC.find(q=>q[0]==id);if(!a)return"";const sh=SILX.shape(a[2],a[3],a[4]),w=a[3]*SC,h=a[2]*SC;
  return '<svg class="hzs" viewBox="'+(-a[3]/2)+' 0 '+a[3]+' '+a[2]+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" role="img" aria-label="Silhouette du '+a[1]+', '+fr(a[3])+' m d’envergure"><path d="'+sh.d+'" fill="#0d1628" stroke="#ffb347" stroke-width="'+(1.5/SC).toFixed(2)+'" stroke-linejoin="round"/></svg><small>'+fr(a[3])+' m d’envergure</small>'};
 const r=$("hzr");
 r.innerHTML=EV.map((e,i)=>'<article class="hzc" role="listitem" data-t="'+e[3]+'" tabindex="-1"><i class="hzd"></i><time>'+e[0]+'</time><div class="hzv">'+(e[5]?sil(e[5]):"")+"</div><h3>"+e[1]+"</h3><p>"+e[2]+"</p>"+(e[4]&&document.getElementById(e[4])?'<a href="#'+e[4]+'">Voir la page →</a>':"")+"</article>").join("");
 let F=null;const cs=()=>[...r.children].filter(c=>!c.hidden);
 const info=()=>{const v=cs();$("hzs").textContent=v.length+" jalon"+(v.length>1?"s":"")+(v.length?", de "+v[0].querySelector("time").textContent+" à "+v[v.length-1].querySelector("time").textContent:"")+". Dates : chronologies usuelles de l’aviation, non recoupées une à une *."};
 const f=$("hzf");[["","Tout"]].concat(Object.keys(TH).map(k=>[k,TH[k][0]])).forEach(([k,t])=>{const n=k?EV.filter(e=>e[3]==k).length:EV.length,b=document.createElement("button");b.textContent=t+" ("+n+")";b.dataset.k=k;if(!k)b.className="on";b.onclick=()=>{F=k||null;f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));[...r.children].forEach(c=>c.hidden=!!F&&c.dataset.t!=F);r.scrollLeft=0;sync();info()};f.append(b)});
 const step=()=>(cs()[0]?cs()[0].offsetWidth+16:260)*2.2;
 $("hzl").onclick=()=>r.scrollBy({left:-step(),behavior:"smooth"});$("hzn").onclick=()=>r.scrollBy({left:step(),behavior:"smooth"});
 r.addEventListener("keydown",e=>{if(e.key=="ArrowRight"){e.preventDefault();r.scrollBy({left:step()/2,behavior:"smooth"})}else if(e.key=="ArrowLeft"){e.preventDefault();r.scrollBy({left:-step()/2,behavior:"smooth"})}else if(e.key=="Home")r.scrollLeft=0;else if(e.key=="End")r.scrollLeft=r.scrollWidth});
 const x=$("hzx");let lock=0;const sync=()=>{const m=r.scrollWidth-r.clientWidth;lock=1;x.value=m>0?Math.round(r.scrollLeft/m*1000):0;lock=0};
 r.addEventListener("scroll",sync);x.oninput=()=>{if(lock)return;const m=r.scrollWidth-r.clientWidth;r.scrollLeft=x.value/1000*m};
 info();
 SE("hzsee",["{records|Histoire et records}","{concorde|Concorde}","{catastrophes|Catastrophes aériennes}","{vol|Comment vole un avion}"]);
})();
