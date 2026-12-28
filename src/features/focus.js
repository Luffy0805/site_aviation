/* ===== Lien vers un point précis d'une page : {savoirs#spectra|texte} =====
   Le clic mémorise la cible ; après le changement de page, la fiche <details id="sv-spectra"> s'ouvre et se centre. */
let FOCUS=null;
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-f]");FOCUS=a?a.dataset.f:null});
function focusDetail(){if(!FOCUS)return;const d=document.getElementById("sv-"+FOCUS);FOCUS=null;if(d){d.open=true;requestAnimationFrame(()=>d.scrollIntoView({block:"center"}))}}
