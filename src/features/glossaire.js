/* ===== Glossaire en infobulle : souligne le premier emploi de chaque terme dans la page affichée (données : data/glossaire.js) ===== */
(()=>{
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),map={},alts=[];
 GLOSS.forEach(g=>g[0].split("|").forEach(a=>{map[a]=g;alts.push(a)}));
 alts.sort((a,b)=>b.length-a.length);
 const re=new RegExp("(?<![\\p{L}\\p{N}_-])("+alts.map(esc).join("|")+")(?![\\p{L}\\p{N}_-])","gu");
 const SKIP="a,button,input,select,textarea,script,style,svg,code,kbd,h1,h2,h3,h4,label,option,.gl,.back,#msapp,.tip,.chips,.hb,nav,footer,.maj,.src,[contenteditable],#gtip,.pop,#ov";
 function mark(sec){if(!sec)return;const seen=new Set();sec.querySelectorAll(".gl").forEach(e=>seen.add(e.dataset.g));
  const w=document.createTreeWalker(sec,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.length>1&&n.parentElement&&!n.parentElement.closest(SKIP)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{const t=n.nodeValue;re.lastIndex=0;let m,last=0,out=null;
   while((m=re.exec(t))){const g=map[m[1]];if(seen.has(g[0]))continue;seen.add(g[0]);out=out||document.createDocumentFragment();
    out.append(t.slice(last,m.index));const s=document.createElement("span");s.className="gl";s.tabIndex=0;s.dataset.g=g[0];s.textContent=m[1];out.append(s);last=m.index+m[1].length}
   if(out){out.append(t.slice(last));n.replaceWith(out)}})}
 const cur=()=>PG.find(e=>!e.hidden),run=()=>{try{mark(cur())}catch(e){}};
 let tm=0;const later=ms=>{clearTimeout(tm);tm=setTimeout(run,ms)};
 window.addEventListener("hashchange",()=>{later(500);setTimeout(run,1800)});document.addEventListener("click",()=>later(450));later(800);
 /* infobulle */
 const tip=document.createElement("div");tip.id="gtip";tip.className="gtip";tip.hidden=true;tip.setAttribute("role","tooltip");document.body.append(tip);
 let hide=0,el=null;
 const show=e=>{clearTimeout(hide);el=e;const g=map[e.dataset.g]||GLOSS.find(x=>x[0]==e.dataset.g);
  tip.innerHTML="<b>"+e.textContent+"</b><span>"+g[1]+"</span>"+(g[2]&&g[2]!=(cur()||{}).id&&document.getElementById(g[2])?'<a href="#'+g[2]+'">Voir la page →</a>':"");tip.hidden=false;
  const r=e.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;let x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+4;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-8);tip.style.left=x+"px";tip.style.top=y+"px"};
 const off=()=>{clearTimeout(hide);hide=setTimeout(()=>{tip.hidden=true;el=null},400)};
 document.addEventListener("mouseover",e=>{const g=e.target.closest&&e.target.closest(".gl");if(g)show(g)});
 document.addEventListener("mouseout",e=>{if(e.target.closest&&e.target.closest(".gl"))off()});
 document.addEventListener("focusin",e=>{if(e.target.classList&&e.target.classList.contains("gl"))show(e.target)});
 document.addEventListener("focusout",e=>{if(e.target.classList&&e.target.classList.contains("gl"))off()});
 tip.addEventListener("mouseenter",()=>clearTimeout(hide));tip.addEventListener("mouseleave",off);
 document.addEventListener("click",e=>{const g=e.target.closest&&e.target.closest(".gl");if(g){if(el==g&&!tip.hidden)off();else show(g)}else if(!e.target.closest("#gtip"))tip.hidden=true});
 document.addEventListener("keydown",e=>{if(e.key=="Escape")tip.hidden=true});
})();
