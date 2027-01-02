/* ===== Menus : catégories (Militaire / Civil / Concept) et cartes d'accès direct =====
   Chaque catégorie = des sous-parties [titre, [ids]]. Un id connu = carte vers la page ; sinon [titre, description] = case « en préparation ». */
const CAT={
  militaire:[["Avions de combat",["rafale","mirage","typhoon","gripen","f35","f22","chasseurs"]],["Armement, opérations et patrouilles",["missiles","mission","patrouilles"]],["Transport, ravitaillement et drones",["transport","a400m","a330mrtt","drones"]],["Bases et porte-avions",["bases","porte-avions"]],["Constructeurs",["dassault","lockheed","northrop","boeing-defense"]]],
  civil:[["Constructeurs, compagnies et aéroports",["constructeurs","airbus","liners","compagnies","aeroports"]],["Avions",["a320","b737","b747","b777","a380","a350","concorde"]],["Avions spécialisés",["canadair","dash8","an225","incendie"]]],
  concept:[["Comprendre le vol",["vol","aero","atmosphere","g","pfd","decollage","savoirs","radio","piste","ils","jet","etsi","meteo"]],["Les chiffres",["ordres","compar","rayon","rotation","conso","convertisseur"]],["Histoire et sécurité",["records","catastrophes"]],["Quiz et sources",["quiz","sources"]]]};
const CARD=x=>{const r=RUBRIQUES.find(y=>y.id==x[0]);return r?`<a class="card" href="#${r.id}"><h3>${r.t}</h3><p>${r.d}</p></a>`:`<div class="card soon"><h3>${x[0]}</h3><p>${x[1]}</p><i>en préparation</i></div>`};
Object.keys(CAT).forEach(k=>{$("g-"+k).innerHTML=CAT[k].map(g=>`<h3 class="gt">${g[0]}</h3>`+g[1].map(id=>CARD([id])).join("")).join("")});
$("cats").innerHTML=[["militaire","Militaire","Chasseurs, armement, bases, porte-avions, patrouilles."],["civil","Civil","Constructeurs, avions de ligne, compagnies, aéroports."],["concept","Comprendre","Le vol, les chiffres, l’histoire, le quiz."]].map(c=>`<a class="card big" href="#${c[0]}"><h3>${c[1]}</h3><p>${c[2]}</p></a>`).join("");
$("cards").innerHTML=RUBRIQUES.filter(r=>!r.nh).map(r=>`<a class="card${r.big?" big":""}" href="#${r.id}">${r.img?'<div class="bg"></div>':""}<h3>${r.t}</h3><p>${r.d}</p></a>`).join("");
RUBRIQUES.filter(r=>r.img&&!r.nh).forEach(r=>{const a=document.querySelector('#cards a[href="#'+r.id+'"]'),i=new Image();i.onload=()=>{a.querySelector(".bg").style.backgroundImage='url("'+r.img+'")'};i.src=r.img});
route();
