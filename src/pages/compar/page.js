/* ===== Page Comparateur d'avions (SILX : dimensions et formes ; AVI : masses, portées, décollage ; CPX : compléments) ===== */
(()=>{
 const AC=SILX.AC,fr=(n,d=1)=>n.toLocaleString("fr-FR",{maximumFractionDigits:d}),K={a350:"a359",a380:"a388",b747:"b748",b777:"b77w",a330:"a332",b737:"b738",c5:"c5m"},C=["#4aa3ff","#ffb347"];
 const A=$("cxa"),B=$("cxb");AC.forEach(a=>{A.add(new Option(a[1],a[0]));B.add(new Option(a[1],a[0]))});A.value="a320";B.value="b737";
 const data=a=>{const id=a[0],v=AVI.get(K[id]||id)||{},x=CPX[id]||[],p=v.portee!=null?v.portee:x[5];
  return{a,n:a[1],len:a[2],env:a[3],vide:v.vide,mtow:v.mtow,s0:v.s0,po:p,poS:v.portee==null||v.rt==0,pax:x[0],vit:x[1],mot:x[2],h:x[3],y:x[4],ok:CPXOK[id]||""}};
 const st=(q,c)=>c&&q.ok.includes(c)?"":" *";
 /* silhouettes sur quadrillage métrique avec barre d'échelle graduée */
 function sil(P){const mL=Math.max(P[0].len,P[1].len),mB=Math.max(P[0].env,P[1].env),s=Math.min(440/mB,270/mL),H=Math.round(mL*s+90),cx=280,top=24;
  const step=mB>40?10:mB>18?5:2,u=step*s;let g="";for(let x=cx%u;x<560;x+=u)g+='<path d="M'+x.toFixed(1)+" 0V"+H+'"/>';for(let y=top;y<H;y+=u)g+='<path d="M0 '+y.toFixed(1)+'H560"/>';
  g='<g class="cxg">'+g+"</g>";
  P.forEach((q,i)=>{const sh=SILX.shape(q.len,q.env,q.a[4]);g+='<g transform="translate('+cx+" "+top+") scale("+s.toFixed(3)+')"><path d="'+sh.d+'" fill="'+C[i]+'" fill-opacity=".14" stroke="'+C[i]+'" stroke-width="'+(1.6/s).toFixed(3)+'" stroke-linejoin="round"/></g>'});
  const by=H-24;for(let i=0;i<4;i++)g+='<rect x="'+(18+i*u).toFixed(1)+'" y="'+by+'" width="'+u.toFixed(1)+'" height="7" class="'+(i%2?"sc0":"sc1")+'"/>';
  for(let i=0;i<=4;i+=2)g+='<text class="sct" x="'+(18+i*u).toFixed(1)+'" y="'+(by+20)+'" text-anchor="middle">'+i*step+(i==4?" m":"")+"</text>";
  g+='<text class="sct" x="542" y="'+(by+8)+'" text-anchor="end">quadrillage : '+step+" m</text>";
  $("cxsvg").setAttribute("viewBox","0 0 560 "+H);$("cxsvg").innerHTML=g}
 function table(P){const bar=[["Longueur","m",q=>q.len,"d"],["Envergure","m",q=>q.env,"d"],["Hauteur","m",q=>q.h,"h"],["Masse à vide","t",q=>q.vide,0],["Masse maximale au décollage","t",q=>q.mtow,0],["Charge au-delà de la masse à vide","t",q=>q.mtow&&q.vide?q.mtow-q.vide:null,0],["Vitesse","km/h",q=>q.vit,"v"],["Portée","km",q=>q.po,0],["Distance de décollage","m",q=>q.s0,0]];
  const txt=[["Places",q=>q.pax,"p"],["Moteurs",q=>q.mot,"m"],["Premier vol",q=>q.y,"y"]];
  let h='<div class="cxh"><span></span>'+P.map((q,i)=>'<b style="color:'+C[i]+'">'+q.n+"</b>").join("")+"</div>";
  txt.forEach(r=>h+='<div class="cxr"><span>'+r[0]+"</span>"+P.map(q=>'<span class="cxv"><em>'+(r[1](q)!=null?r[1](q)+st(q,r[2]):"—")+"</em></span>").join("")+"</div>");
  bar.forEach(r=>{const v=P.map(r[2]);if(v[0]==null&&v[1]==null)return;const m=Math.max(v[0]||0,v[1]||0)||1;
   h+='<div class="cxr"><span>'+r[0]+"</span>"+P.map((q,i)=>v[i]==null?'<span class="cxv">—</span>':'<span class="cxv"><i style="width:'+(v[i]/m*100).toFixed(1)+"%;background:"+C[i]+'"></i><em>'+fr(v[i],v[i]<100?1:0)+" "+r[1]+(r[3]?st(q,r[3]):r[0]=="Portée"&&q.poS?" *":"")+"</em></span>").join("")+"</div>"});
  $("cxt").innerHTML=h}
 /* portée : cercle géodésique autour de Paris, sur la carte du monde */
 const WP=(lo,la)=>{const p=la*Math.PI/180;return[500+lo*(2.71381873-.413749749*p*p-.0372533282*p**4),260.02432747-179.73260463*p-4.37599424*p**3+5.51023973*p**5]};
 const PAR=[2.55,49.01];
 function circle(km){const d=km/6371,la1=PAR[1]*Math.PI/180,lo1=PAR[0]*Math.PI/180;let path="",prev=null;
  for(let i=0;i<=180;i++){const t=i/180*2*Math.PI,la=Math.asin(Math.sin(la1)*Math.cos(d)+Math.cos(la1)*Math.sin(d)*Math.cos(t));
   let lo=(lo1+Math.atan2(Math.sin(t)*Math.sin(d)*Math.cos(la1),Math.cos(d)-Math.sin(la1)*Math.sin(la)))*180/Math.PI;lo=((lo+540)%360)-180;
   const[x,y]=WP(lo,la*180/Math.PI);path+=(prev==null||Math.abs(x-prev)>300?"M":"L")+x.toFixed(1)+" "+y.toFixed(1);prev=x}return path}
 function map(P){const[px,py]=WP(PAR[0],PAR[1]);
  $("cxmap").innerHTML='<path class="sph" d="'+MAPD.sphere+'"/><path class="grt" d="'+MAPD.grat+'"/><path class="lnd" d="'+MAPD.land+'"/>'+
   P.map((q,i)=>q.po&&q.po<19000?'<path d="'+circle(q.po)+'" fill="none" stroke="'+C[i]+'" stroke-width="'+(i?2:3.4)+'"'+(i?' stroke-dasharray="7 4"':"")+"/>":"").join("")+'<circle cx="'+px+'" cy="'+py+'" r="4.5" fill="#fff" stroke="#070c18"/><text x="'+(px-8)+'" y="'+(py-8)+'" text-anchor="end" class="cxp">Paris</text>';
  $("cxms").innerHTML=P.map((q,i)=>'<b style="color:'+C[i]+'">'+q.n+"</b> : "+(q.po?fr(q.po,q.po<10?2:0)+" km"+(q.poS?" *":""):"portée non renseignée")).join(" · ")+". Trait plein : avion A ; tirets : avion B."}
 function runway(P){const mx=Math.max(4200,...P.map(q=>q.s0||0)),x0=40,W=820,X=m=>x0+m/mx*W;
  let g="";P.forEach((q,i)=>{const y=14+i*84;
   g+='<rect x="'+x0+'" y="'+y+'" width="'+W+'" height="52" rx="4" class="rw"/><path d="M'+(x0+8)+" "+(y+26)+"H"+(x0+W-8)+'" class="rwc"/>';
   for(let k=0;k<5;k++)g+='<rect x="'+(x0+10)+'" y="'+(y+6+k*9)+'" width="22" height="4" class="rwm"/>';
   if(q.s0){const sh=SILX.shape(q.len,q.env,q.a[4]),sc=Math.min(46/q.env,54/q.len);
    g+='<rect x="'+x0+'" y="'+y+'" width="'+(X(q.s0)-x0).toFixed(1)+'" height="52" fill="'+C[i]+'" fill-opacity=".22" class="rwf"/><g transform="translate('+X(q.s0).toFixed(1)+" "+(y+26)+") rotate(90) scale("+sc.toFixed(3)+") translate(0 "+(-q.len/2)+')"><path d="'+sh.d+'" fill="'+C[i]+'" stroke="'+C[i]+'" stroke-width="'+(1/sc).toFixed(2)+'"/></g>';
    g+='<text x="'+x0+'" y="'+(y+68)+'" class="rwt" fill="'+C[i]+'">'+q.n+" : "+fr(q.s0,0)+" m</text>"}
   else g+='<text x="'+x0+'" y="'+(y+68)+'" class="rwt" fill="'+C[i]+'">'+q.n+" : distance non renseignée</text>"});
  for(let m=0;m<=mx;m+=500)g+='<path d="M'+X(m)+' 184V190" class="rwk"/><text x="'+X(m)+'" y="204" class="sct" text-anchor="middle">'+(m%1000?"":fr(m,0)+" m")+"</text>";
  $("cxrw").innerHTML=g+'<path d="M'+x0+" 184H"+X(mx)+'" class="rwk"/>'}
 function draw(){const P=[A,B].map(s=>data(AC.find(q=>q[0]==s.value)));sil(P);table(P);map(P);runway(P)}
 A.onchange=B.onchange=draw;$("cxw").onclick=()=>{const t=A.value;A.value=B.value;B.value=t;draw()};draw();
 SE("cxsee",["{ordres|Ordres de grandeur}","{rayon|Rayon d’action}","{decollage|Décollage}","{conso|Consommation}"]);
})();

addEventListener("load",()=>{["cxa","cxb"].forEach((id,k)=>{const s=document.getElementById(id),box=document.createElement("div");box.className="cx-list";
 [...s.options].forEach(o=>{const b=document.createElement("button");b.type="button";b.textContent=o.text;b.dataset.v=o.value;b.onclick=()=>{s.value=o.value;["input","change"].forEach(t=>s.dispatchEvent(new Event(t,{bubbles:true})))};box.append(b)});
 const maj=()=>box.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v==s.value));s.addEventListener("change",maj);document.getElementById("compar").addEventListener("click",()=>setTimeout(maj));
 GRP(box);maj();s.style.display="none";s.after(box)})});
