/* ===== Page Comment vole un avion : quatre blocs interactifs (SVG + curseurs) ===== */
SE("vsee",["{atmosphere|Atmosphère et Mach}","{g|Les G et l’éjection}","{savoirs|Savoirs}","{ordres|Ordres de grandeur}","{quiz|Quiz}"]);
document.querySelectorAll("#vol .src").forEach(p=>p.innerHTML=lk(p.innerHTML));
(()=>{
const X="http://www.w3.org/2000/svg",G0=9.81,fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const rho=h=>h<=11000?1.225*Math.pow(1-2.25577e-5*h,4.2559):.3639*Math.exp(-(h-11000)/6341.6);
const sound=h=>Math.sqrt(1.4*287.05*(h<=11000?288.15-.0065*h:216.65));
const E=(t,a,p)=>{const e=document.createElementNS(X,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};

/* ---------- 1 · Les quatre forces ---------- */
const PRE=[["A320",70000,122.4,11000,830],["A380",450000,845,11000,900],["Cessna 172",1100,16.2,1500,230],["Rafale (lisse)",12000,45.7,9000,950]];
let cur=PRE[0];const sv=$("vsvg");
sv.innerHTML=`<defs>${[["L","#5fd0a0"],["W","#ff7a7a"],["T","#ffb347"],["D","#4aa3ff"]].map(m=>`<marker id="ah${m[0]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" fill="${m[1]}"/></marker>`).join("")}</defs>
<path d="M0 205H520" stroke="#22314f"/><g id="vac"><path class="o" d="M150 120Q150 106 176 104L330 104Q372 106 384 120Q372 134 330 136L176 136Q150 136 150 120Z"/><path class="o" d="M176 106 156 66 176 66 214 106Z"/><path class="o" d="M292 124 220 168 206 168 250 122Z"/><path class="o" d="M300 112 232 98 224 98 262 114Z" opacity=".6"/><path class="o" d="M214 121 172 142 160 142 182 122Z"/></g>
${[["L","#5fd0a0"],["W","#ff7a7a"],["T","#ffb347"],["D","#4aa3ff"]].map(m=>`<line id="f${m[0]}" stroke="${m[1]}" stroke-width="3" marker-end="url(#ah${m[0]})"/><text id="t${m[0]}" fill="${m[1]}" font-size="13" font-weight="600" text-anchor="middle"></text>`).join("")}`;
const PRB=$("vpre");PRE.forEach((p,i)=>{const b=document.createElement("button");b.textContent=p[0];b.onclick=()=>{cur=p;$("vh").value=p[3];$("vv").value=p[4];[...PRB.children].forEach((c,j)=>c.classList.toggle("on",i==j));upd()};PRB.append(b)});PRB.children[0].classList.add("on");
function upd(){const h=+$("vh").value,V=+$("vv").value,v=V/3.6,fl=$("vfl").checked,m=cur[1],S=cur[2],r=rho(h),W=m*G0,q=.5*r*v*v,
 CL=W/(q*S),CLm=fl?2.4:1.5,vs=Math.sqrt(2*W/(r*S*CLm))*3.6,stall=CL>CLm,CD=(fl?.045:.025)+.04*CL*CL,D=q*S*CD,Ma=v/sound(h),Lk=stall?q*S*CLm:W;
 $("vsvg").classList.toggle("dec",stall);$("vhv").textContent=fr(h/1000,1)+" km";$("vvv").textContent=fr(V)+" km/h";
 const len=f=>Math.max(14,Math.min(110,f)),cx=267,cy=120,lw=len(80),ll=len(80*Lk/W),lt=len(16+420*D/W),ld=lt;
 const A=(id,x1,y1,x2,y2,tx,ty,txt)=>{const f=$("f"+id);f.setAttribute("x1",x1);f.setAttribute("y1",y1);f.setAttribute("x2",x2);f.setAttribute("y2",y2);const t=$("t"+id);t.setAttribute("x",tx);t.setAttribute("y",ty);t.textContent=txt};
 A("L",cx,104,cx,104-ll,cx,104-ll-8,"Portance "+fr(Lk/1000)+" kN");A("W",cx,136,cx,136+lw,cx,136+lw+16,"Poids "+fr(W/1000)+" kN");
 A("T",388,120,388+lt,120,388+lt/2,150,"Poussée "+fr(D/1000,1)+" kN");A("D",146,120,146-ld,120,146-ld/2,150,"Traînée "+fr(D/1000,1)+" kN");
 $("vac").setAttribute("transform",stall?"rotate(9 267 120)":"");
 const T=[[fr(CL,2),"Cz nécessaire"],[fr(CLm,1),"Cz max (typique)"],[fr(vs),"km/h : décrochage ici"],["M "+fr(Ma,2),"nombre de Mach"],[fr(W/D,1),"finesse (portance ÷ traînée)"],[fr(q,0),"Pa : pression dynamique"]];
 $("vout").innerHTML=T.map(x=>"<div><b>"+x[0]+"</b><span>"+x[1]+"</span></div>").join("");
 const st=$("vst");st.className="vst"+(stall?" bad":Ma>1?" warn":"");
 st.textContent=stall?"Décrochage : à "+fr(V)+" km/h l’aile ne peut plus porter l’avion (il faudrait Cz "+fr(CL,2)+"). Il faut aller plus vite, ou sortir les volets.":Ma>1?"Vitesse supersonique : cet avion n’est pas fait pour ça (il ne s’agit que d’un calcul).":V<vs*1.3?"Marge faible : seulement "+fr((V/vs-1)*100)+" % au-dessus de la vitesse de décrochage.":"Vol stable : la portance égale le poids, la poussée égale la traînée. L’avion pourrait descendre jusqu’à "+fr(vs)+" km/h avant de décrocher."}
["vh","vv","vfl"].forEach(i=>$(i).addEventListener("input",upd));upd();

/* ---------- 2 · Profil d’aile, incidence et volets ---------- */
const FO=(()=>{const m=.02,p=.4,t=.12,N=44,up=[],lo=[];for(let i=0;i<=N;i++){const x=(1-Math.cos(Math.PI*i/N))/2,yt=5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1015*x**4),yc=x<p?m/(p*p)*(2*p*x-x*x):m/((1-p)*(1-p))*((1-2*p)+2*p*x-x*x),dy=x<p?2*m/(p*p)*(p-x):2*m/((1-p)*(1-p))*(p-x),th=Math.atan(dy);up.push([x-yt*Math.sin(th),yc+yt*Math.cos(th)]);lo.push([x+yt*Math.sin(th),yc-yt*Math.cos(th)])}return{up,lo}})();
/* Configurations : [nom, braquage (°), décalage de portance nulle, Cz max, incidence de décrochage] */
const FLP=[["Volets rentrés",0,0,1.65,16],["Décollage (15°)",15,-4,2.05,15],["Atterrissage (30°)",30,-7.5,2.4,13]];let ff=0;
const CZ=(a,f)=>{const c=FLP[f],al=c[4]-3,lin=.105*(a+2-c[2]);if(a<=al)return lin;const cl=.105*(al+2-c[2]);return a<=c[4]?cl+(c[3]-cl)*(1-Math.pow((c[4]-a)/3,2)):c[3]-.09*(a-c[4])};
const af=$("vaf"),C=300,OX=170,OY=125,XH=.72,FB=$("vflp");
FLP.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c[0];b.onclick=()=>{ff=i;[...FB.children].forEach((k,j)=>k.classList.toggle("on",i==j));upaf()};FB.append(b)});FB.children[0].classList.add("on");
function upaf(){const a=+$("va").value,A=a*Math.PI/180,ca=Math.cos(A),sa=Math.sin(A),d=FLP[ff][1]*Math.PI/180,cd=Math.cos(d),sd=Math.sin(d),ext=1+.05*ff;
 const FX=([xn,yn])=>{if(xn<=XH||!d)return[xn,yn];const dx=(xn-XH)*ext,dy=yn-.012;return[XH+dx*cd+dy*sd,.012-dx*sd+dy*cd]};
 const Wd=p=>{const q=FX(p),lx=(q[0]-.25)*C,ly=-q[1]*C;return[OX+lx*ca-ly*sa,OY+lx*sa+ly*ca]};
 const U=FO.up.map(Wd),L=FO.lo.map(Wd),all=U.concat(L),bin=3,top={},bot={},xTE=Math.max(...all.map(p=>p[0]));
 all.forEach(([x,y])=>{const b=Math.round(x/bin);top[b]=top[b]===undefined?y:Math.min(top[b],y);bot[b]=bot[b]===undefined?y:Math.max(bot[b],y)});
 const ynose=Wd([0,0])[1],stalled=a>FLP[ff][4],sl=[],amp=1+.45*ff;
 for(let y0=20;y0<=235;y0+=11){const over=y0<ynose+4,pts=[],dec=Math.exp(-Math.abs(y0-ynose)/75);
  for(let x=-10;x<=540;x+=5){const b=Math.round(x/bin),bump=Math.exp(-Math.pow((x-OX-25)/120,2))*dec;let y=y0+(over?-(14+1.1*Math.max(a,-3))*amp*bump:7*bump*amp);if(top[b]!==undefined){y=over?Math.min(y,top[b]-9):Math.max(y,bot[b]+9)}
   if(ff&&x>xTE)y+=Math.min(1,(x-xTE)/150)*(9+9*ff)*Math.exp(-Math.abs(y0-ynose)/120);
   if(stalled&&over&&x>OX+30){y-=Math.sin(x*.08+y0)*Math.min(14,(a-FLP[ff][4])*3)*Math.min(1,(x-OX-30)/120)}pts.push(y)}
  const sm=pts.map((_,i)=>{let s=0,n=0;for(let k=-6;k<=6;k++){const j=i+k;if(j>=0&&j<pts.length){s+=pts[j];n++}}return s/n});
  sl.push("M"+sm.map((y,i)=>(-10+i*5)+" "+y.toFixed(1)).join("L"))}
 const cz=CZ(a,ff),lift=Math.max(0,Math.min(105,cz*40)),qc=Wd([.25,0]),P=q=>q.map(v=>v.toFixed(1)).join(" ");
 const fU=U.filter((_,i)=>FO.up[i][0]>XH),fL=L.filter((_,i)=>FO.lo[i][0]>XH).reverse();
 af.innerHTML=`<defs><marker id="ahA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#5fd0a0"/></marker></defs>
 ${sl.map(s=>`<path class="sl${stalled?" st":""}" d="${s}"/>`).join("")}
 <path d="M${U.map(P).join("L")}L${L.slice().reverse().map(P).join("L")}Z" fill="#0d1628" stroke="#cfe0f5" stroke-width="1.6"/>
 ${ff?`<path d="M${fU.map(P).join("L")}L${fL.map(P).join("L")}Z" fill="#3a2a10" stroke="#ffb347" stroke-width="1.8"/>`:""}
 <line x1="${qc[0]}" y1="${qc[1]-8}" x2="${qc[0]}" y2="${qc[1]-8-lift}" stroke="#5fd0a0" stroke-width="3" marker-end="url(#ahA)"/><text x="${qc[0]+8}" y="${qc[1]-12-lift}" fill="#5fd0a0" font-size="13" font-weight="600">portance</text>
 <text x="12" y="24" fill="#8fa1c0" font-size="12">écoulement →</text>${ff?`<text x="12" y="42" fill="#ffb347" font-size="12">volets : ${FLP[ff][1]}°</text>`:""}${stalled?'<text x="12" y="242" fill="#ff7a7a" font-size="13" font-weight="700">décrochage : l’écoulement se détache</text>':""}`;
 $("vav").textContent=fr(a,1)+"°";
 const cl=$("vcl"),X0=34,Y0=170,sx=v=>X0+(v+6)*7.5,sy=v=>Y0-(v+.5)*52,curve=f=>{let s="";for(let v=-6;v<=22;v+=.5)s+=(v==-6?"M":"L")+sx(v).toFixed(1)+" "+sy(CZ(v,f)).toFixed(1);return s};
 cl.innerHTML=`<rect x="${sx(FLP[ff][4])}" y="14" width="${sx(22)-sx(FLP[ff][4])}" height="${Y0-14}" fill="#ff7a7a" opacity=".12"/><path d="M${X0} 14V${Y0}H250M${X0} ${sy(0)}H250" stroke="#22314f" fill="none"/>${[0,1,2].map(f=>f==ff?"":`<path d="${curve(f)}" fill="none" stroke="#5d7192" stroke-width="1.2" stroke-dasharray="3 3"/>`).join("")}<path d="${curve(ff)}" fill="none" stroke="#ffb347" stroke-width="2.4"/><circle cx="${sx(a)}" cy="${sy(cz)}" r="5.5" fill="#fff"/><text x="38" y="26" fill="#8fa1c0" font-size="11">Cz</text><text x="196" y="${Y0+16}" fill="#8fa1c0" font-size="11">incidence</text><text x="${X0-4}" y="${sy(0)-4}" fill="#8fa1c0" font-size="10" text-anchor="end">0</text>`;
 const c=FLP[ff];$("vas").textContent=c[0]+" : Cz ≈ "+fr(cz,2)+(a>c[4]?" (aile décrochée)":a>c[4]-3?" (proche du maximum)":"")+(ff?". Cz max "+fr(c[3],2)+" contre 1,65 volets rentrés, mais plus de traînée et un décrochage à "+c[4]+"° au lieu de 16°.":". Cz max "+fr(c[3],2)+" vers "+c[4]+"°.")}
$("va").addEventListener("input",upaf);upaf();

/* ---------- 4 · Cône de Mach ---------- */
const ms=$("vms");
function upm(){const M=+$("vm").value,py=110,px=250,d=34;let s="";
 for(let i=1;i<=9;i++){const r=i*d,cx=px+M*i*d;s+=`<circle cx="${cx.toFixed(1)}" cy="${py}" r="${r}" fill="none" stroke="#4aa3ff" stroke-opacity="${(.7-i*.06).toFixed(2)}" stroke-width="1.2"/>`}
 let cone="";if(M>1){const mu=Math.asin(1/M),L=330;cone=`<path d="M${px} ${py}L${px+L*Math.cos(mu)} ${py-L*Math.sin(mu)}M${px} ${py}L${px+L*Math.cos(mu)} ${py+L*Math.sin(mu)}" stroke="#ffb347" stroke-width="2.2" fill="none"/>`}
 ms.innerHTML=`<clipPath id="mc"><rect width="520" height="220"/></clipPath><g clip-path="url(#mc)">${s}${cone}</g><g transform="translate(${px} ${py}) scale(1.5)"><path d="M-30 0-8-4 6-18 10-18 4-3 16 0 4 3 10 18 6 18-8 4Z" fill="#0d1628" stroke="#cfe0f5" stroke-width="1.5"/></g><text x="${px-150}" y="${py+60}" fill="#8fa1c0" font-size="12">← sens du vol</text>`;
 $("vmv").textContent="Mach "+fr(M,2)+" · "+fr(M*1225)+" km/h (niveau de la mer)";
 const t=M<.8?"Subsonique : les ondes précèdent l’avion, l’air « sait » qu’il arrive.":M<1?"Transsonique : sur l’aile, l’air atteint déjà Mach 1 par endroits. La traînée monte vite.":M<1.2?"Le mur du son : les ondes s’empilent devant l’avion, la traînée est maximale.":"Supersonique : le cône d’angle μ = "+fr(Math.asin(1/M)*180/Math.PI,1)+"° (sin μ = 1 ÷ "+fr(M,2)+"). Tout ce qui est dans le cône entend le bang.";
 $("vmt").textContent=t}
$("vm").addEventListener("input",upm);upm();
})();

addEventListener("load",()=>{$("vsvg").insertAdjacentHTML("afterbegin",[30,58,82,100,165,195,228].map((y,i)=>{const b=y<125?-(i*7+6):8;return'<path class="air" d="M0 '+y+"C150 "+y+" 180 "+(y+b)+" 270 "+(y+b)+"S420 "+y+' 520 '+y+'"/>'}).join(""))});
