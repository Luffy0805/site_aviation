/* ===== Ordres de grandeur : silhouettes d'avions à l'échelle (vue de dessus, longueur et envergure réelles, formes simplifiées) =====
   Spec : fw largeur du fuselage · w:[y0,cr,ct,sw] aile (position du bord d'attaque, corde racine, corde bout, flèche°) · t:[envergure,y0,cr,ct,sw] empennage · c:[...] canards
   e:[fractions d'envergure] moteurs, ew/el taille, ey position imposée */
(()=>{
const AC=[
["an225","Antonov An-225",84,88.4,{fw:8.2,w:[27,17,4.2,27],t:[32.6,71,8,3.6,14],e:[.22,.41,.6],ew:2.9,el:5.4,fins:1}],
["a380","Airbus A380",72.72,79.75,{fw:7.1,w:[26,15.5,3.2,33.5],t:[30.4,61,7.5,2.6,38],e:[.31,.6],ew:3.1,el:5.2}],
["b747","Boeing 747-8",76.3,68.4,{fw:6.5,w:[27,14.5,3,37.5],t:[25,66,7,2.4,38],e:[.3,.58],ew:2.8,el:5}],
["b777","Boeing 777-300ER",73.9,64.8,{fw:6.2,w:[25,12.5,2.8,31.6],t:[21.8,66,6,2,35],e:[.34],ew:3.6,el:6}],
["a350","Airbus A350-900",66.8,64.75,{fw:6,w:[22,12.5,2.6,32],t:[21,59,6,2,34],e:[.33],ew:3.4,el:5.8}],
["a330","Airbus A330-200",58.8,60.3,{fw:5.6,w:[19.5,11,2.6,30],t:[19,52,5.5,1.8,34],e:[.33],ew:3,el:5.2}],
["a400m","Airbus A400M",45.1,42.4,{fw:4.6,w:[15,7,3.5,15],t:[17,40,5,3,25],e:[.22,.45],ew:1.6,el:5}],
["c17","Boeing C-17",53,51.8,{fw:5.4,w:[20,9,3,25],t:[19.8,48,5,2.5,30],e:[.28,.55],ew:2.5,el:5}],
["c5","Lockheed C-5M Super Galaxy",75.3,67.9,{fw:6.9,w:[28,13,4.4,25],t:[22.6,66,6.5,2.8,30],e:[.28,.56],ew:2.8,el:5.2}],
["b737","Boeing 737-800",39.5,35.8,{fw:3.8,w:[14.5,6.3,1.6,25],t:[14.3,34,3.6,1.2,32],e:[.34],ew:2.4,el:4}],
["a320","Airbus A320",37.57,35.8,{fw:4,w:[12.8,6.1,1.5,25],t:[12.45,32.5,3.4,1.2,29],e:[.34],ew:2.4,el:4.2}],
["q400","Dash 8 Q400",32.8,28.4,{fw:2.9,w:[12,3.3,1.6,3],t:[9,30,2.6,1.4,10],e:[.3],ew:1.2,el:4.4}],
["cl415","Canadair CL-415",19.82,28.6,{fw:2.6,w:[6.5,3.6,2.4,2],t:[9,17,2.2,1.5,15],e:[.3],ew:1.1,el:3.2}],
["concorde","Concorde",61.66,25.6,{fw:2.9,cust:[[17,0],[22,.6],[28,3.5],[36,7.8],[46,11.5],[56,12.8],[58.5,12.8],[59.5,1.45]],e:[.3,.5],ew:1.2,el:5,ey:44}],
["rafale","Dassault Rafale",15.27,10.9,{fw:2.0,w:[6.4,6.3,1.4,48],c:[4.7,3.6,1.9,.8,45],e:[],ew:0,el:0}],
["mirage","Mirage 2000",14.36,9.13,{fw:2.0,w:[5.2,7.6,1.2,52],e:[],ew:0,el:0,ww:0}],
["typhoon","Eurofighter Typhoon",15.96,10.95,{fw:2.1,w:[6.2,7.2,1.3,53],c:[4.2,2.8,1.9,.8,45],e:[],ew:0,el:0}],
["f35","Lockheed Martin F-35A",15.7,10.7,{fw:2.2,w:[6.5,5.6,1.8,34],t:[6.6,12.2,3,1.2,40],e:[],ew:0,el:0}],
["f22","Lockheed Martin F-22",18.9,13.56,{fw:2.6,w:[7.5,6.5,1.7,42],t:[8.8,15,3.5,1.2,42],e:[],ew:0,el:0}],
["gripen","Saab Gripen E",15.2,8.6,{fw:1.9,w:[6.5,5.8,1.2,50],c:[3.4,4,1.7,.8,45],e:[],ew:0,el:0}],
["reaper","General Atomics MQ-9",11,20,{fw:1.0,w:[4,1.2,.8,0],t:[4.2,9.6,1.1,.8,0],e:[],ew:0,el:0}],
["c172","Cessna 172",8.3,11,{fw:1.2,w:[2.3,1.6,1.4,0],t:[3.4,7.1,1.1,.9,0],e:[],ew:0,el:0}],
["sr71","Lockheed SR-71",32.74,16.94,{fw:2.4,w:[12,17.5,1.5,58],e:[.2],ew:2.2,el:9}],
["x15","North American X-15",15.45,6.8,{fw:1.4,w:[8.5,4.6,1.6,25],t:[4.2,12.2,2.6,1.5,30],e:[],ew:0,el:0}],
["flyer","Wright Flyer (1903)",6.4,12.3,{flyer:1}]];
AC.forEach(a=>{const k={a380:"a388",b747:"b748",b777:"b77w",a330:"a332",c5:"c5m",b737:"b738"}[a[0]]||a[0];if(AVI.L(k)){a[2]=AVI.L(k);a[3]=AVI.B(k)}});
const COL=["#4aa3ff","#ffb347","#5fd0a0","#ff7a7a","#c58bff","#ffd84d"],fr=(n,d=1)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const tn=a=>Math.tan(a*Math.PI/180);
const poly=pts=>pts.map(p=>p[0].toFixed(2)+" "+p[1].toFixed(2)).join("L");
const sym=r=>{const l=r.slice().reverse().map(p=>[-p[0],p[1]]);return "M"+poly(r.concat(l))+"Z"};
const surf=(fw,b,y0,cr,ct,sw)=>{const x0=fw/2,x1=b/2,yt=y0+(x1-x0)*tn(sw);return sym([[x0,y0],[x1,yt],[x1,yt+ct],[x0,y0+cr]])};
function shape(L,b,s){let d="";
 if(s.flyer){const c=1.9;return {d:"M"+(-b/2)+" 1.8H"+(b/2)+"V"+(1.8+c)+"H"+(-b/2)+"ZM-2.3 -.2H2.3V1H-2.3ZM-2.6 4.2l-.3 0h.6M"+(-2.5)+" 3.6V5.2M2.5 3.6V5.2",f:1}}
 const fw=s.fw,f=[[0,0],[fw*.3,fw*.14],[fw/2,fw*.7],[fw/2,L-fw*2.4],[fw*.14,L]];d+=sym(f);
 if(s.cust){const cp=s.cust.map(p=>[p[1]+fw/2>b/2?b/2:p[1]+ fw/2*(p[1]<1?0:0),p[0]]);d+=sym(s.cust.map(p=>[Math.max(fw/2,p[1]),p[0]]))}
 if(s.w)d+=surf(fw,b,...s.w);
 if(s.t)d+=surf(fw,s.t[0],s.t[1],s.t[2],s.t[3],s.t[4]);
 if(s.fins){const x=s.t[0]/2,y=s.t[1]+(x-fw/2)*tn(s.t[4])-2.2;[x,-x].forEach(xx=>d+="M"+(xx-.55)+" "+y+"H"+(xx+.55)+"V"+(y+s.t[3]+4)+"H"+(xx-.55)+"Z")}
 if(s.c)d+=surf(fw,s.c[0],s.c[1],s.c[2],s.c[3],s.c[4]);
 (s.e||[]).forEach(fr_=>{const x=fr_*b/2,wy=s.w?s.w[0]+(x-fw/2)*tn(s.w[3]):s.cust?30:20,y=s.ey||wy-s.el*.3;[x,-x].forEach(xx=>d+="M"+(xx-s.ew/2)+" "+y+"a"+s.ew/2+" "+s.el/2+" 0 1 0 "+s.ew+" 0a"+s.ew/2+" "+s.el/2+" 0 1 0 "+(-s.ew)+" 0Z")});
 return {d,f:0}}
window.SILX={AC,shape,COL,fr};
const box=$("oplan");
box.innerHTML='<div class="vz"><div class="chips" id="opch"></div><div class="chips" id="opmd"><button class="on" data-m="0">Côte à côte</button><button data-m="1">Superposés</button></div><div class="chips" id="opct"><button class="on" id="opcot" aria-pressed="true">Cotes</button></div><svg id="opsvg" viewBox="0 0 560 360" role="img" aria-label="Silhouettes d’avions à l’échelle"></svg><p class="vst" id="opst"></p></div>';
let sel=["an225","a380","a320"],mode=0,cot=1;
const chips=$("opch");AC.forEach(a=>{const b=document.createElement("button");b.textContent=a[1];b.dataset.id=a[0];b.onclick=()=>{const i=sel.indexOf(a[0]);if(i>=0){if(sel.length>1)sel.splice(i,1)}else{if(sel.length>=10)sel.shift();sel.push(a[0])}draw()};chips.append(b)});
$("opmd").querySelectorAll("button").forEach(b=>b.onclick=()=>{mode=+b.dataset.m;$("opmd").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));draw()});
$("opcot").onclick=()=>{cot=!cot;$("opcot").classList.toggle("on",!!cot);$("opcot").setAttribute("aria-pressed",!!cot);draw()};
/* cotes : envergure au-dessus, longueur à droite (tracé animé) */
const cotes=(a,cx,y,s)=>{const b=a[3]*s,L=a[2]*s,x0=cx-b/2,x1=cx+b/2,yy=y-10,xl=x1+9;
 return `<g><path class="cote draw" pathLength="1" d="M${x0.toFixed(1)} ${yy}H${x1.toFixed(1)}"/><path class="cote" d="M${x0.toFixed(1)} ${yy-3}V${yy+3}M${x1.toFixed(1)} ${yy-3}V${yy+3}"/><text class="cotet" x="${cx.toFixed(1)}" y="${yy-4}" text-anchor="middle">${fr(a[3])} m</text>`+
 `<path class="cote draw" pathLength="1" d="M${xl.toFixed(1)} ${y}V${(y+L).toFixed(1)}"/><path class="cote" d="M${(xl-3).toFixed(1)} ${y}H${(xl+3).toFixed(1)}M${(xl-3).toFixed(1)} ${(y+L).toFixed(1)}H${(xl+3).toFixed(1)}"/><text class="cotet" transform="translate(${(xl+12).toFixed(1)} ${(y+L/2).toFixed(1)}) rotate(90)" text-anchor="middle">${fr(a[2])} m</text></g>`};
function draw(){chips.querySelectorAll("button").forEach(b=>{const i=sel.indexOf(b.dataset.id);b.classList.toggle("on",i>=0);b.style.borderColor=i>=0?COL[i%6]:"";b.style.background=i>=0?COL[i%6]:"";b.style.color=i>=0?"#10141f":""});
 const L=sel.map(id=>AC.find(a=>a[0]==id)),maxL=Math.max(...L.map(a=>a[2])),maxB=Math.max(...L.map(a=>a[3])),svg=$("opsvg");let g="",H=360;
 const draw1=(a,gi,cx,top,s)=>{const sh=shape(a[2],a[3],a[4]),c=COL[gi%6];return `<g transform="translate(${cx.toFixed(1)} ${top}) scale(${s.toFixed(3)})"><path d="${sh.d}" fill="${mode?c:"#0d1628"}" fill-opacity="${mode?.16:.9}" stroke="${c}" stroke-width="${(1.6/s).toFixed(3)}" stroke-linejoin="round"/></g>`};
 let s;
 if(mode){s=Math.min(520/maxB,260/maxL);L.forEach((a,gi)=>g+=draw1(a,gi,280,44,s));g+=L.map((a,i)=>`<text x="540" y="${22+i*15}" text-anchor="end" font-size="11" font-weight="600" fill="${COL[i%6]}">${a[1]} · ${fr(a[3])} × ${fr(a[2])} m</text>`).join("")}
 else{const rows=[];for(let i=0;i<L.length;i+=5)rows.push(L.slice(i,i+5));
  s=Math.min(...rows.map(r=>Math.min(520/(r.reduce((q,a)=>q+a[3],0)+4*(r.length-1)),230/maxL)));const cw=a=>Math.max(a[3]*s+22,98)+(cot?38:0);
  while(rows.some(r=>r.reduce((q,a)=>q+cw(a),0)>540)&&s>.4)s*=.96;
  let y=34;rows.forEach((r,ri)=>{const tw=r.reduce((q,a)=>q+cw(a),0),rm=Math.max(...r.map(a=>a[2]));let x=(560-tw)/2;
   r.forEach((a,k)=>{const gi=ri*5+k,cx=x+cw(a)/2;g+=draw1(a,gi,cx,y,s)+(cot?cotes(a,cx,y,s):"")+`<text x="${cx.toFixed(1)}" y="${(y+a[2]*s+16).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${COL[gi%6]}">${a[1]}</text><text x="${cx.toFixed(1)}" y="${(y+a[2]*s+30).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#8fa1c0">${fr(a[3])} m × ${fr(a[2])} m</text>`;x+=cw(a)});
   y+=rm*s+54});H=y+34}
 const bar=[10,20,50].find(v=>v*s>40&&v*s<200)||10;g+=`<path d="M24 ${H-20}h${bar*s}M24 ${H-26}v12M${24+bar*s} ${H-26}v12" stroke="#cfe0f5" stroke-width="1.5"/><text x="24" y="${H-32}" font-size="11" fill="#cfe0f5">${bar} m</text>`;
 svg.setAttribute("viewBox","0 0 560 "+H);svg.innerHTML=g;
 const a0=L[0],st=$("opst");st.className="vst";
 st.textContent=L.length==1?a0[1]+" : "+fr(a0[3])+" m d’envergure, "+fr(a0[2])+" m de longueur.":L.slice(1,6).map(a=>a[1]+" : "+fr(a[3]/a0[3],2)+" fois l’envergure et "+fr(a[2]/a0[2],2)+" fois la longueur de l’"+a0[1]+".").join(" ")}
draw();
/* ---------- La course : même trajet, vitesses réelles ---------- */
const RACE=[["Usain Bolt (pointe)",44.7,"h"],["TGV (record sur rail)",574.8,"t"],["Airbus A320",830,"a320"],["Concorde",2179,"concorde"],["SR-71 (record)",3530,"sr71"],["X-15 (record)",7274,"x15"]],DIST=[["Paris–Lille (≈ 200 km)",200],["Paris–New York (≈ 5 840 km)",5840],["Tour de la Terre (40 075 km)",40075]];
let dist=1,raf=0;const rc=$("ovr");
rc.innerHTML='<div class="vz"><div class="chips" id="ovrc"></div><svg id="ovrs" viewBox="0 0 560 300" role="img" aria-label="Course entre un coureur, un train et des avions"></svg><p class="vst" id="ovrt"></p></div>';
const fmt=h=>{if(h<1/60)return fr(h*3600,0)+" s";if(h<1)return fr(h*60,0)+" min";if(h<48){const H=Math.floor(h),m=Math.round((h-H)*60);return H+" h "+(m<10?"0":"")+m}return fr(h/24,1)+" jours"};
const icon=(k,x,y)=>{if(k=="h")return `<g transform="translate(${x} ${y})" stroke="#e8eef8" stroke-width="2" fill="none" stroke-linecap="round"><circle cy="-9" r="3.5" fill="#e8eef8"/><path d="M0-4V6M0-1L-6 4M0-1L6 3M0 6L-5 14M0 6L5 14"/></g>`;
 if(k=="t")return `<g transform="translate(${x} ${y})"><path d="M-22-6H14C22-6 26 0 26 6H-22Z" fill="#0d1628" stroke="#cfe0f5" stroke-width="1.5"/><path d="M-16-3h6M-6-3h6M4-3h6" stroke="#cfe0f5"/></g>`;
 const a=AC.find(q=>q[0]==k),sh=shape(a[2],a[3],a[4]),sc=44/a[2];return `<g transform="translate(${x} ${y}) rotate(90) scale(${sc.toFixed(3)}) translate(0 ${-a[2]/2})"><path d="${sh.d}" fill="#0d1628" stroke="#ffb347" stroke-width="${(1.6/sc).toFixed(2)}" stroke-linejoin="round"/></g>`};
const frame=(vt)=>{const D=DIST[dist][1];let s='<path d="M150 8V292M470 8V292" stroke="#22314f" stroke-dasharray="3 5"/><text x="150" y="298" text-anchor="middle" font-size="10.5" fill="#8fa1c0">départ</text><text x="470" y="298" text-anchor="middle" font-size="10.5" fill="#8fa1c0">arrivée</text>';
 RACE.forEach((r,i)=>{const y=34+i*42,T=D/r[1],p=Math.min(1,vt/T);s+=`<path d="M150 ${y}H470" stroke="#22314f" stroke-width="2"/><text x="8" y="${y+4}" font-size="11.5" font-weight="600" fill="#e8eef8">${r[0]}</text>`+icon(r[2],150+p*320,y)+`<text x="552" y="${y+4}" text-anchor="end" font-size="11.5" font-weight="600" fill="#ffb347">${fmt(T)}</text>`});
 $("ovrs").innerHTML=s};
const run=()=>{cancelAnimationFrame(raf);const D=DIST[dist][1],Tmin=D/RACE[RACE.length-1][1],t0=performance.now();
 if(RM){frame(Tmin);return}
 const st=n=>{const vt=Math.min(1,(n-t0)/4500)*Tmin;frame(vt);if(n-t0<4500)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)};
DIST.forEach((d,i)=>{const b=document.createElement("button");b.textContent=d[0];b.onclick=()=>{dist=i;$("ovrc").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b||x.id=="ovrr"?x==b:false));run();note()};$("ovrc").append(b)});
const rb=document.createElement("button");rb.id="ovrr";rb.textContent="↻ Relancer";rb.onclick=run;$("ovrc").append(rb);$("ovrc").children[1].classList.add("on");
const note=()=>{const D=DIST[dist][1];$("ovrt").textContent="Les six partent ensemble sur "+fr(D,0)+" km. L’animation est accélérée : le plus rapide (le X-15) arrive en "+fmt(D/7274)+", alors qu’à pied (record de pointe de Usain Bolt) il faudrait "+fmt(D/44.7)+". Les heures d’arrivée sont à droite de chaque couloir. Vitesses : valeurs de pointe ou de records, supposées tenues sur tout le trajet."};
note();frame(0);
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)run();else{cancelAnimationFrame(raf);frame(0)}}),{threshold:.45}).observe(rc);
})();
