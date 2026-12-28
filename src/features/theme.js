/* ===== Calque papier : bascule entre le plan bleu (par défaut) et un plan clair, mémorisée dans le navigateur ===== */
(()=>{const K="aerotheque-calque";let on=false;try{on=localStorage.getItem(K)=="papier"}catch(_){}
 const b=document.createElement("button");b.id="paperbtn";b.type="button";b.title="Basculer entre le plan bleu et le calque papier";
 const apply=()=>{document.documentElement.classList.toggle("paper",on);b.setAttribute("aria-pressed",on);b.innerHTML=on?"☾<span> Plan bleu</span>":"☀<span> Papier</span>"};
 b.onclick=()=>{on=!on;try{localStorage.setItem(K,on?"papier":"bleu")}catch(_){}apply()};
 const nav=document.querySelector("nav"),o=document.getElementById("open"),nl=nav.querySelector(".nl");
 /* placé hors du flux, à mi-chemin entre les menus (qui restent centrés) et la recherche */
 const place=()=>{const ref=nl.offsetWidth?nl:nav.firstElementChild;b.classList.remove("mini");let gap=o.getBoundingClientRect().left-ref.getBoundingClientRect().right;if(gap<b.offsetWidth+16)b.classList.add("mini");
  b.style.left=Math.round((ref.getBoundingClientRect().right+o.getBoundingClientRect().left)/2-b.offsetWidth/2)+"px"};
 nav.append(b);apply();place();window.addEventListener("resize",place);window.addEventListener("load",place);
 const ap=b.onclick;b.onclick=()=>{ap();place()}})();
