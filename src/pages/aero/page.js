/* ===== Page Aérodynamique : traînée et consommation, vol plané, tourbillons marginaux ===== */
(()=>{
 const fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
 const rho=h=>h<=11000?1.225*Math.pow(1-2.25577e-5*h,4.2559):.3639*Math.exp(-(h-11000)/6341.6),son=h=>Math.sqrt(1.4*287.05*(h<=11000?288.15-.0065*h:216.65));
 const S=122.6,CD0=.022,K=.042,TSFC=1.7e-5;
 /* traînée (N) : parasite, induite, compressibilité (au-delà de Mach 0,76) */
 function drag(M,h,m){const V=M*son(h),q=.5*rho(h)*V*V,W=m*1000*9.81,CL=W/(q*S),p=q*S*CD0,i=q*S*K*CL*CL,w=M>.76?q*S*.0022*Math.pow((M-.76)/.04,3):0;return{V,CL,p,i,w,d:p+i+w,ok:CL<1.2}}
 const perKm=(M,h,m)=>{const a=drag(M,h,m);return TSFC*a.d/a.V*1000};
 function best(h,m,fn){let b=null;for(let M=.45;M<=.86;M+=.002){if(!drag(M,h,m).ok)continue;const v=fn(M);if(!b||v<b.v)b={M,v}}return b}
 function cons(){const M=+$("aev").value,h=+$("aeh").value,m=+$("aem").value,D=+$("aed").value,a=drag(M,h,m),econ=best(h,m,x=>perKm(x,h,m)),endu=best(h,m,x=>drag(x,h,m).d);
  $("aevo").textContent="Mach "+fr(M,3).replace(/0$/,"")+" · "+fr(a.V*3.6)+" km/h";$("aeho").textContent=fr(h/1000,2)+" km";$("aemo").textContent=m+" t";$("aedo").textContent=fr(D)+" km";
  const X=x=>50+(x-.45)/.41*640,mx=Math.max(drag(.86,h,m).d,endu?drag(endu.M,h,m).d*2.4:1,a.d)/1000*1.05,Y=v=>290-Math.min(v,mx)/mx*260;
  const curve=(k,c,w,dash)=>{let d="",on=false;for(let x=.45;x<=.8601;x+=.005){const q=drag(x,h,m);if(!q.ok){on=false;continue}d+=(on?"L":"M")+X(x).toFixed(1)+" "+Y((k=="d"?q.d:q[k])/1000).toFixed(1);on=true}return'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="6 5"':"")+"/>"};
  let g='<path d="M50 20V290H690" fill="none" stroke="#3b5784"/>';
  for(const x of[.5,.6,.7,.8])g+='<text x="'+X(x)+'" y="308" class="aet" text-anchor="middle">Mach '+fr(x,1)+"</text>";
  for(let v=20;v<mx;v+=20)g+='<path d="M50 '+Y(v)+'H690" stroke="#8fb4e81f"/><text x="44" y="'+(Y(v)+4)+'" class="aet" text-anchor="end">'+v+"</text>";
  g+='<text x="54" y="16" class="aet">traînée (kN) = poussée nécessaire</text>';
  g+=curve("p","#4aa3ff",2,1)+curve("i","#5fd0a0",2,1)+curve("d","#ffb347",3.5);
  if(econ)g+='<path d="M'+X(econ.M)+' 40V290" stroke="#5fd0a0" stroke-dasharray="3 4"/><text x="'+X(econ.M)+'" y="36" class="aet" text-anchor="middle" style="fill:#5fd0a0">plus économe au km</text>';
  if(a.ok)g+='<circle cx="'+X(M)+'" cy="'+Y(a.d/1000)+'" r="7" fill="#ffb347" stroke="#fff" stroke-width="2"/>';
  [["#ffb347","Traînée totale (les deux ajoutées)",50,-36,""],["#4aa3ff","Frottement de l’air : augmente avec la vitesse",50,-14,"6 5"],["#5fd0a0","Effort pour se porter : diminue avec la vitesse",390,-14,"6 5"]].forEach(([c,t,x,y,d])=>g+='<path d="M'+x+' '+(y-4)+'h26" stroke="'+c+'" stroke-width="3" stroke-dasharray="'+d+'"/><text x="'+(x+34)+'" y="'+y+'" class="aet" style="fill:'+c+'">'+t+'</text>');
  $("aesvg").setAttribute("viewBox","0 -54 720 384");
  $("aesvg").innerHTML=g;
  const k=perKm(M,h,m),fuel=k*D,t=D/(a.V*3.6),ref=econ?econ.v*D:fuel,tref=econ?D/(econ.M*son(h)*3.6):t;
  const tm=x=>Math.floor(x)+" h "+String(Math.round((x%1)*60)).padStart(2,"0");
  $("aek").innerHTML=a.ok?[[fr(k*1000*t*0+TSFC*a.d*3600),"kg de kérosène par heure"],[fr(k*100),"kg aux 100 km"],[fr(fuel/1000,1)+" t","pour ce vol"],[tm(t),"de vol"],[(fuel>=ref?"+":"")+fr((fuel/ref-1)*100,1)+" %","de carburant par rapport à la vitesse la plus économe"]].map(x=>'<div class="kg"><b>'+x[0]+"</b><span>"+x[1]+"</span></div>").join(""):"";
  $("aest").className="vst"+(a.ok?M>.81?" warn":"":" bad");
  $("aest").textContent=!a.ok?"Trop lent à cette altitude et à cette masse : l’avion ne peut pas tenir en l’air.":!econ?"":M>.81?"Près du mur du son, des ondes de choc apparaissent sur les ailes : la traînée s’envole.":t<tref-.005?"Tu gagnes "+Math.round((tref-t)*60)+" min sur la vitesse la plus économe, pour "+fr(Math.max(0,fuel-ref))+" kg de carburant en plus.":"Proche de la vitesse la plus économe, ou en dessous : voler plus lentement ne fait plus gagner de carburant."}
 ["aev","aeh","aem","aed"].forEach(i=>$(i).addEventListener("input",cons));cons();
 /* vol plané et tourbillons : une seule boucle, qui ne dessine que si la page est affichée */
 const PL=[["Planeur de compétition",50,"#5fd0a0",'<path d="M-26 1Q-4-3 14-3Q24-2 24 1Q22 4 12 4Q-6 3-26 1ZM-26 1-29-12-23-12-19 0ZM-33-13H-19V-11H-33ZM-6 0 4-2 8 0-4 2Z"/>'],
  ["Airbus A320",17,"#ffb347",'<path d="M-26-3H16Q27-2 27 2Q25 5 17 5H-16L-26-1ZM-25-3-28-17-21-17-12-3ZM-27-1-33-4-22-1ZM-5 2-17 11-12 11 8 3Z"/><rect x="-3" y="5" width="12" height="5" rx="2.5"/>'],
  ["Cessna 172",9,"#4aa3ff",'<path d="M-22-1-4-4 0-8H10L15-3 22-2V4L12 6H-4L-22 1ZM-22-1-25-13-19-13-13-2Z"/><path d="M-8-10H13V-8H-8ZM24-9V11" stroke-width="1.6"/><path d="M4 5 2 11M16 5 18 11" stroke-width="1.4"/><circle cx="2" cy="12" r="2.4"/><circle cx="18" cy="12" r="2.4"/>'],
  ["Concorde (basse vitesse)",4.5,"#ff7a7a",'<path d="M-28-2H16L34 3 16 3-24 4ZM-24-2-27-16-21-16-6-2ZM-22 3-10 7H8L18 3Z"/>']];
 const G=x=>270+(x-360)*(x-360)/5200,alt=u=>u<.8?1-u/.9:.111*Math.pow((1-u)/.2,2);
 let T0=null;const STARS=Array.from({length:50},(_,i)=>'<circle cx="'+(i*137%720)+'" cy="'+(i*61%210)+'" r="'+(i%3?.7:1.2)+'" fill="#cfe0f5" opacity=".5"/>').join("");
 function glide(t){const h=+$("aef").value;$("aefo").textContent=fr(h/1000,1)+" km";if(T0==null)T0=t;
  const H=h/12000*225,tt=(t-T0)%11;
  let s='<defs><linearGradient id="aesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1c"/><stop offset="1" stop-color="#1c4a80"/></linearGradient></defs><rect width="720" height="370" rx="10" fill="url(#aesk)"/>'+STARS;
  let e="M0 "+G(0);for(let x=20;x<=720;x+=20)e+="L"+x+" "+G(x).toFixed(1);
  s+='<path d="'+e+'" fill="none" stroke="#7cc0ff" stroke-width="9" opacity=".25"/><path d="'+e+'V370H0Z" fill="#0c2236" stroke="#8fd0ff" stroke-width="1.5"/>';
  PL.forEach((p,i)=>{const d=h*p[1]/1000,len=d/600*620,at=u=>{const x=60+len*u;return[x,G(x)-10-H*alt(u)]};
   let path="";for(let n=0;n<=50;n++){const q=at(n/50);path+=(n?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)}
   const u=Math.min(1,tt/(2+6*Math.sqrt(d/600))),q=at(u),a=at(Math.max(0,u-.02)),b=at(Math.min(1,u+.02)),ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI*(u<1?1:0),end=at(1);
   s+='<path d="'+path+'" fill="none" stroke="'+p[2]+'" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/><path d="M'+end[0]+" "+G(end[0])+"v"+(12+(3-i)*15)+'" stroke="'+p[2]+'" opacity=".6"/><text x="'+(end[0]+4)+'" y="'+(G(end[0])+17+(3-i)*15)+'" font-size="12" font-weight="700" fill="'+p[2]+'">'+fr(d)+' km</text>';
   s+='<g transform="translate('+q[0].toFixed(1)+" "+q[1].toFixed(1)+") rotate("+ang.toFixed(1)+')" fill="'+p[2]+'" stroke="'+p[2]+'" stroke-width=".5">'+p[3]+"</g>";
   s+='<text x="700" y="'+(24+i*18)+'" text-anchor="end" font-size="13" fill="'+p[2]+'">'+p[0]+" · finesse "+fr(p[1],p[1]%1?1:0)+" *</text>"});
  $("aegl").innerHTML=s}
 function wing(ox,on,t){const tip=on?[322,72]:[270,152],R=on?22:50;
  let s='<g transform="translate('+ox+' 0)">';
  for(let k=0;k<5;k++){const pts=[];for(let n=0;n<=48;n++){const v=n/48,r=R*Math.min(1,v*2.5)*(.55+.45*v),th=k*1.2566+t*4-v*9;pts.push((tip[0]+v*14+r*Math.cos(th)).toFixed(1)+" "+(tip[1]+v*66-r*.75*Math.sin(th)).toFixed(1))}
   for(let j=0;j<4;j++)s+='<path d="M'+pts.slice(j*12,j*12+13).join("L")+'" fill="none" stroke="'+(k%2?"#7cc0ff":"#d6ecff")+'" stroke-width="'+(1.4+j*.9)+'" stroke-linecap="round" opacity="'+((on?.55:.85)*(1-j*.23)).toFixed(2)+'"/>'}
  s+='<path d="M0 172C90 165 190 150 270 140V166C190 184 90 215 0 240Z" fill="url(#aewg)" stroke="#cfe0f5" stroke-width="1.8"/><path d="M0 222C90 200 190 176 268 161M60 168 62 214M130 160 133 193M200 150 202 179" fill="none" stroke="#8fb4e8" stroke-width=".8" opacity=".6"/>';
  if(on)s+='<path d="M258 142C284 138 292 124 302 100L318 70Q326 66 330 73C322 112 308 158 270 166Z" fill="url(#aewo)" stroke="#ffd59a" stroke-width="1.6"/>';
  return s+'<text x="16" y="32" font-size="15" font-weight="700" fill="'+(on?"#ffb347":"#cfe0f5")+'">'+(on?"Avec ailette : tourbillon resserré":"Sans ailette : grand tourbillon")+"</text></g>"}
 function frame(n){const t=n/1000;if(!$("aew").closest("section").hidden){glide(t);
   $("aew").innerHTML='<defs><linearGradient id="aewg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c6aa8"/><stop offset="1" stop-color="#10203f"/></linearGradient><linearGradient id="aewo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#b86a1c"/></linearGradient></defs><rect width="720" height="270" rx="10" fill="#0b1830"/><path d="M360 14V256" stroke="#3b5784" stroke-dasharray="4 6"/>'+wing(0,0,t)+wing(360,1,t)}
  else T0=null;requestAnimationFrame(frame)}
 $("aef").addEventListener("input",()=>T0=null);requestAnimationFrame(frame);
 $("aews").textContent="L’ailette gêne le contournement de l’air : le tourbillon est plus faible, la traînée induite baisse et l’avion brûle quelques pour cent de carburant en moins sur long trajet *. Les gros tourbillons imposent aussi un espacement entre deux avions.";
 SE("aesee",["{vol|Comment vole un avion}","{conso|Consommation}","{savoirs|Savoirs}","{atmosphere|Atmosphère et Mach}"]);
})();
