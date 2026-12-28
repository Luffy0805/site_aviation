/* ===== Projecteur : la lumière qui suit la souris (cartes, plans, héros, bento) =====
   Un seul écouteur, une seule écriture par image (requestAnimationFrame), au lieu d'une par événement souris. */
{let ev=null,busy=0;const SEL=".card,.plan,.bento>*,#hero";
 const frame=()=>{busy=0;const e=ev;if(!e)return;const t=e.target.closest&&e.target.closest(SEL);
  if(t){const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;t.style.setProperty("--mx",x+"px");t.style.setProperty("--my",y+"px");
   if(t.classList.contains("card")&&!t.classList.contains("soon"))t.style.transform=`perspective(700px) rotateX(${(.5-y/r.height)*7}deg) rotateY(${(x/r.width-.5)*9}deg) translateY(-3px)`;
   if(t.classList.contains("bp"))hud(t,e)}
  const pl=$("plane");if(pl)pl.style.translate=((e.clientX/innerWidth-.5)*-26)+"px "+((e.clientY/innerHeight-.5)*-18)+"px"};
 document.addEventListener("pointermove",e=>{ev=e;if(!busy){busy=1;requestAnimationFrame(frame)}},{passive:true})}
