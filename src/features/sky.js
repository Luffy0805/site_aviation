/* ===== Ciel : couleurs interpolées en continu selon l'horloge de l'ordinateur ===== */
(()=>{
 /* heure, haut, milieu, horizon (accueil), étoiles ; le jour reprend le bleu d'origine */
 const N=["#01030a","#040918","#0b1636",1],J=["#050914","#0e1d3a","#2c4a7c",0],A=["#17205a","#55305f","#d9775c",.25],C=["#1c1148","#62254f","#d65a3c",.3];
 const T=[[0,...N],[5,...N],[7,...A],[8,...A],[10,...J],[17,...J],[19,...C],[20,...C],[22,...N],[24,...N]];
 const mix=(a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,"0")).join("");
 const ciel=document.createElement("div");ciel.id="ciel";ciel.setAttribute("aria-hidden","true");
 const et=document.createElement("i");ciel.append(et);
 for(let n=0,s=7;n<220;n++){const r=()=>(s=s*16807%2147483647)/2147483647,p=document.createElement("b");
  p.style.cssText=`left:${r()*100}%;top:${r()*75}%;opacity:${.4+r()*.6}`;if(n%11==0)p.className="gr";if(n%4==0)p.className+=" sc";et.append(p)}
 document.body.prepend(ciel);
 const peindre=h=>{const i=T.findIndex(x=>x[0]>h),a=T[i-1],b=T[i],k=(h-a[0])/(b[0]-a[0]),st=document.documentElement.style;
  st.setProperty("--c-haut",mix(a[1],b[1],k));st.setProperty("--c-bas",mix(a[2],b[2],k));st.setProperty("--c-hor",mix(a[3],b[3],k));st.setProperty("--c-etoiles",a[4]+(b[4]-a[4])*k)};
 const tic=()=>{const d=new Date();peindre(d.getHours()+d.getMinutes()/60)};
 tic();setInterval(tic,60000);window.CIEL=peindre})();
