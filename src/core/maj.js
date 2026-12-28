/* ===== Ligne discrète « Valeurs arrêtées au… » en bas de chaque page (données : data/maj.js) =====
   Les pages de type « t » (date à renseigner) n'affichent rien. */
(function(){const L={d:"Valeurs arrêtées au",h:"Valeurs historiques",c:"Valeurs physiques"};
 Object.keys(MAJ).forEach(id=>{const s=document.getElementById(id),m=MAJ[id];if(!s||m[0]=="t")return;
  s.insertAdjacentHTML("beforeend",'<p class="maj '+m[0]+'">'+L[m[0]]+(m[0]=="d"?" <time>"+m[1]+"</time>":"")+(m[2]?" · "+m[2]:"")+"</p>")})})();
