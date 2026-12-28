/* ===== Page Quiz : banque de questions (c = catégorie, l = page à relire) =====
   Format : [catégorie, question, [réponses], index de la bonne réponse, explication, page liée] */
const QB=[
["Militaire","Quel est le facteur de charge maximal officiel du Rafale ?",["−3,2 g / +9 g","−2 g / +6 g","−5 g / +12 g","0 g / +7,5 g"],0,"Dassault Aviation et le ministère des Armées donnent −3,2 g / +9 g.","g"],
["Militaire","Que désigne SPECTRA ?",["La suite de guerre électronique du Rafale","Un missile air-air français","Le radar du Rafale","Un système de ravitaillement en vol"],0,"Développée par Thales avec MBDA, elle est intégrée à l’avion : elle détecte radar, laser et infrarouge, puis brouille et leurre.","savoirs#spectra"],
["Militaire","Combien d’avions la Patrouille de France présente-t-elle en démonstration ?",["8 Alpha Jet","4 Mirage 2000","6 Rafale","12 Fouga Magister"],0,"Huit Alpha Jet en démonstration, sur 10 au total.","patrouilles"],
["Militaire","Quelle est la course de chaque catapulte du Charles de Gaulle ?",["75 m","150 m","30 m","260 m"],0,"75 m pour passer de 0 à environ 250 km/h en 2 secondes (catapulte C13-3).","porte-avions"],
["Militaire","Que veut dire « supercroisière » ?",["Voler plus vite que le son sans postcombustion","Voler au-dessus de 20 000 m","Ravitailler en vol à Mach 1","Décoller sans piste"],0,"Le F-22 le fait en permanence, vers Mach 1,8.","savoirs"],
["Militaire","Lequel de ces chasseurs n’a qu’un seul moteur ?",["Gripen","Rafale","Typhoon","F-22"],0,"Le Gripen est un monomoteur à aile delta et canards.","gripen"],
["Militaire","Le ravitaillement par perche rigide (boom) est…",["Plus rapide que le tuyau et panier","Plus lent que le tuyau et panier","Aussi rapide","Réservé aux hélicoptères"],0,"Environ 3 500 à 4 500 L/min contre 1 500 à 2 000 L/min pour le panier.","savoirs"],
["Militaire","Qui construit l’Eurofighter Typhoon ?",["Un consortium : Airbus, BAE Systems, Leonardo","Dassault seul","Lockheed Martin et Boeing","Saab et Dassault"],0,"Le Typhoon est construit par un consortium européen.","typhoon"],
["Militaire","Quelle est la particularité du F-35B ?",["Décollage court et atterrissage vertical","Version embarquée sur catapulte","Version biplace d’entraînement","Version sans radar"],0,"Le F-35B est la version à décollage court et atterrissage vertical. Le F-35C est la version à catapulte.","f35"],
["Militaire","Que signifie « siège éjectable 0/0 » ?",["Éjection possible à vitesse et altitude nulles","Éjection uniquement à Mach 1","Éjection au-dessus de 10 000 m","Éjection en vol inversé seulement"],0,"Le siège du Rafale permet l’éjection avion à l’arrêt.","g"],
["Militaire","Quand la Patrouille de France a-t-elle reçu son nom ?",["En 1953","En 1931","En 1964","En 1981"],0,"Nom donné le 17 mai 1953, officialisé le 14 septembre. L’unité actuelle date de 1964, l’Alpha Jet de 1981.","patrouilles"],
["Militaire","Quelle est la longueur du Charles de Gaulle ?",["261,5 m","180 m","330 m","400 m"],0,"Environ 261,5 m pour 42 000 t.","porte-avions"],
["Militaire","Sur quel avion volent les Blue Angels aujourd’hui ?",["F/A-18 Super Hornet","F-16","F-35C","Alpha Jet"],0,"Les Blue Angels volent sur Hornet depuis 1987, aujourd’hui Super Hornet.","patrouilles"],
["Civil","Quel avion de ligne a environ 80 m d’envergure ?",["A380","A320","Boeing 737","Concorde"],0,"L’A380 mesure 79,8 m d’envergure.","a380"],
["Civil","Quand le dernier A380 a-t-il été livré ?",["Le 16 décembre 2021","Le 1er janvier 2019","Le 3 mars 2025","Le 12 octobre 2016"],0,"Le 251e et dernier A380 est livré à Emirates.","a380"],
["Civil","Quelle vitesse maximale atteignait le Concorde ?",["Mach 2,04","Mach 1,2","Mach 3,3","Mach 0,9"],0,"Mach 2,04, soit 2 179 km/h, en croisière.","concorde"],
["Civil","Entre l’A320 et le Boeing 737, quelles sont les ventes totales les plus élevées ?",["L’A320","Le 737","Elles sont égales","Aucun des deux ne se vend"],0,"Les ventes totales (livrés + commandes) sont nettement plus élevées pour l’A320.","a320"],
["Civil","Combien de moteurs a l’A400M et de quel type ?",["4 turbopropulseurs TP400","2 turboréacteurs","6 hélices","4 turbosoufflantes"],0,"Quatre turbopropulseurs TP400.","a400m"],
["Civil","Quelle limite de facteur de charge certifie-t-on pour un avion de ligne ?",["+2,5 g / −1 g","+9 g / −3 g","+5 g / −2 g","+1,5 g / 0 g"],0,"La norme de certification demande +2,5 g / −1 g en configuration lisse.","g"],
["Physique","À 11 km d’altitude, en atmosphère standard, quelle est la température ?",["−56,5 °C","−20 °C","−90 °C","0 °C"],0,"C’est la tropopause moyenne : −56,5 °C.","atmosphere"],
["Physique","Pourquoi la vitesse du son baisse-t-elle avec l’altitude ?",["Parce que l’air est plus froid","Parce que l’air est moins dense","Parce que la gravité baisse","Parce que le vent augmente"],0,"Elle ne dépend que de la température : environ 340 m/s au sol, 295 m/s à 11 km.","atmosphere"],
["Physique","Vers quelle incidence un profil d’aile classique décroche-t-il ?",["Vers 15 à 16°","Vers 5°","Vers 30°","Vers 45°"],0,"Le décrochage dépend de l’incidence, pas de la vitesse en elle-même.","vol"],
["Physique","À Mach 2, quel est le demi-angle du cône de Mach ?",["30°","45°","60°","15°"],0,"sin μ = 1 ÷ Mach = 0,5, donc μ = 30°.","vol"],
["Physique","Qu’est-ce que le « coffin corner » ?",["Une zone de haute altitude où la marge de vitesse est très étroite","Un défaut de pressurisation","Un virage serré","Une panne moteur"],0,"Trop lent l’avion décroche, trop vite il approche des effets du Mach.","savoirs"],
["Physique","Que représente la vitesse sol (GS) ?",["La TAS plus ou moins le vent","La lecture de l’anémomètre","Mach × 340","La vitesse du son"],0,"Un vent de face réduit la GS, un vent arrière l’augmente.","savoirs"],
["Physique","En croisière stabilisée, quelle force équilibre la poussée ?",["La traînée","La portance","Le poids","La pression"],0,"Poussée = traînée, portance = poids.","vol"],
["Physique","Pourquoi voit-on des traînées de condensation ?",["La vapeur d’eau des gaz se condense dans l’air très froid","Le kérosène brûle en blanc","L’aile fabrique de la neige","Les freins chauffent"],0,"La vapeur d’eau des moteurs se condense puis gèle.","savoirs"],
["Histoire","Quel record de g un humain a-t-il subi volontairement (Stapp, 1954) ?",["46,2 g","18 g","9 g","120 g"],0,"Sur un traîneau-fusée, arrêt de 632 mph en 1,4 s.","g"],
["Histoire","Combien de temps a duré le premier vol des frères Wright (17 décembre 1903) ?",["12 secondes","59 secondes","3 minutes","1 heure"],0,"12 secondes, sur environ 37 m. Le quatrième vol de la journée a duré 59 secondes.","records"],
["Histoire","Quelle patrouille a été créée en 1946 ?",["Les Blue Angels","Les Thunderbirds","Les Red Arrows","La Patrouille Suisse"],0,"Les Thunderbirds : 1953. Red Arrows : 1965. Patrouille Suisse : 1964.","patrouilles"]];
(()=>{const C=["Toutes","Militaire","Civil","Physique","Histoire"],N=10,box=$("qz"),fr=n=>n.toLocaleString("fr-FR");
 const best=()=>{try{return JSON.parse(localStorage.getItem("quizBest")||"{}")}catch(e){return{}}},save=(k,v)=>{try{const b=best();if(!(b[k]>=v)){b[k]=v;localStorage.setItem("quizBest",JSON.stringify(b))}}catch(e){}};
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const RANK=["Passager","Élève pilote","Élève pilote","Pilote de ligne","Pilote de ligne","Pilote d’essai","Pilote d’essai","Chef de patrouille","Chef de patrouille","Chef de patrouille","As du ciel"];
 let Q,i,sc,streak,by,wrong,cat;
 function home(){const b=best();box.innerHTML=`<div class="qh"><p class="vt">Choisis un thème. ${QB.length} questions dans la banque, ${N} par partie, tirées au hasard.</p><div class="chips">${C.map(c=>`<button data-c="${c}">${c}${b[c]!=null?` <i>· record ${b[c]}/${N}</i>`:""}</button>`).join("")}</div></div>`;box.querySelectorAll("button").forEach(x=>x.onclick=()=>start(x.dataset.c))}
 function start(c){cat=c;Q=sh(QB.filter(q=>c=="Toutes"||q[0]==c)).slice(0,N);i=0;sc=0;streak=0;by={};wrong=[];ask()}
 function ask(){const q=Q[i],o=sh(q[2].map((t,k)=>[t,k]));
  box.innerHTML=`<div class="qp"><i style="width:${i/Q.length*100}%"></i></div><div class="qm"><span>Question ${i+1} / ${Q.length}</span><span>${q[0]}</span><span>Score ${sc}${streak>1?` · série de ${streak}`:""}</span></div><h3 class="qq">${q[1]}</h3><div class="qa">${o.map(x=>`<button data-k="${x[1]}">${x[0]}</button>`).join("")}</div><div class="qe" id="qe"></div>`;
  box.querySelectorAll(".qa button").forEach(b=>b.onclick=()=>pick(b,q))}
 function pick(b,q){const ok=+b.dataset.k==q[3];box.querySelectorAll(".qa button").forEach(x=>{x.disabled=true;if(+x.dataset.k==q[3])x.classList.add("ok")});if(!ok)b.classList.add("ko");
  by[q[0]]=by[q[0]]||[0,0];by[q[0]][1]++;if(ok){sc++;streak++;by[q[0]][0]++}else{streak=0;wrong.push(q)}
  const l=q[5].split("#");$("qe").innerHTML=`<p><b>${ok?"Bonne réponse.":"Raté."}</b> ${q[4]} <a class="xl" href="#${l[0]}"${l[1]?` data-f="${l[1]}"`:""}>Voir la page</a></p><button class="qn" id="qn">${i+1<Q.length?"Question suivante":"Voir mon résultat"}</button>`;
  $("qn").onclick=()=>{i++;i<Q.length?ask():end()};$("qn").focus()}
 function end(){save(cat,sc);const r=RANK[Math.round(sc/Q.length*10)];
  box.innerHTML=`<div class="qr"><div class="qs"><b id="qsc">0</b><span>/ ${Q.length}</span></div><h3>${r}</h3><div class="ch" id="qby"></div>${wrong.length?`<h4>À relire</h4><ul class="qw">${wrong.map(q=>{const l=q[5].split("#");return `<li>${q[1]} <a class="xl" href="#${l[0]}"${l[1]?` data-f="${l[1]}"`:""}>→ page</a></li>`}).join("")}</ul>`:`<p class="vt">Sans faute !</p>`}<div class="chips"><button id="qre">Rejouer ce thème</button><button id="qho">Changer de thème</button></div></div>`;
  BARS($("qby"),Object.keys(by).map(k=>[k,by[k][0]/by[k][1]*100,by[k][0]+" / "+by[k][1],by[k][0]==by[k][1]]));
  let n=0;const el=$("qsc"),t=setInterval(()=>{n++;el.textContent=n;if(n>=sc)clearInterval(t)},sc?900/sc:0);if(!sc)el.textContent=0;
  $("qre").onclick=()=>start(cat);$("qho").onclick=home}
 home()})();
