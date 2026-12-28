/* ===== Savoirs : schémas interactifs, un par fiche (même famille que « Comment vole un avion ») ===== */
(()=>{
const fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const rho=h=>h<=11000?1.225*Math.pow(1-2.25577e-5*h,4.2559):.3639*Math.exp(-(h-11000)/6341.6);
const Tk=h=>h<=11000?288.15-.0065*h:216.65,snd=h=>Math.sqrt(1.4*287.05*Tk(h));
const PLN="M30 0 14-4-2-22-10-22-4-3-24-1-28-8-33-8-28 0-33 8-28 8-24 1-4 3-10 22-2 22 14 4Z";
const plane=(x,y,s,r,c)=>{const a=SILX.AC.find(q=>q[0]=="rafale"),z=26*s/a[2];return`<g transform="translate(${x} ${y}) rotate(${(r||0)+90}) scale(${z}) translate(0 ${-a[2]/2})"><path d="${SILX.shape(a[2],a[3],a[4]).d}" fill="#13264d" stroke="#cfe0f5" stroke-width="${1.3/z}" class="${c||""}"/></g>`};
const mk=(box,ctl,body,h)=>{box.innerHTML=`<div class="vz">${ctl||""}<svg viewBox="0 0 520 ${h||230}">${body}</svg><p class="vst"></p></div>`;return{svg:box.querySelector("svg"),msg:box.querySelector(".vst"),q:s=>box.querySelector(s),qa:s=>[...box.querySelectorAll(s)]}};
const sl=(id,t,mn,mx,st,v)=>`<label>${t} <b data-o="${id}"></b><input type="range" data-i="${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"></label>`;
const chips=a=>`<div class="chips">${a.map((x,i)=>`<button data-c="${i}"${i?"":' class="on"'}>${x}</button>`).join("")}</div>`;
const val=(m,id)=>+m.q(`[data-i="${id}"]`).value, out=(m,id,t)=>m.q(`[data-o="${id}"]`).textContent=t;
const bind=(m,f)=>{m.qa("input").forEach(i=>i.addEventListener("input",f));return f};
const pick=(m,f)=>{let s=0;m.qa("[data-c]").forEach(b=>b.onclick=()=>{s=+b.dataset.c;m.qa("[data-c]").forEach(x=>x.classList.toggle("on",x==b));f(s)});return()=>s};
const SVD=[];

/* 0 · Supercroisière : deux avions, deux courbes de consommation (schéma) */
SVD[0]=box=>{const m=mk(box,`<div class="vctl">${sl("m","Vitesse",.8,1.8,.05,1.4)}</div>`,"",250);
 let F=[1,1];
 run(box,(dt,t)=>{const M=val(m,"m"),base=1+3.2*Math.pow(Math.max(0,M-.8)/1.2,1.5);out(m,"m","Mach "+fr(M,2));
  let s="";[["Avion classique","f35",M>1],["Avion à supercroisière","f22",false]].forEach(([nom,id,pc],i)=>{
   const y=62+i*125,c=base*(pc?2.7:i?1.15:1),col=i?"#5fd0a0":"#ff7a7a",a=SILX.AC.find(q=>q[0]==id)||SILX.AC.find(q=>q[0]=="rafale"),sh=SILX.shape(a[2],a[3],a[4]),z=95/a[2];
   F[i]-=dt*c/45;if(F[i]<0)F=[1,1];
   for(let n=0;n<7;n++){const x=360-((t*M*260+n*83+i*40)%360);s+=`<path d="M${x} ${y-40+n*13}h22" stroke="#7cc0ff" opacity=".25"/>`}
   if(pc){const l=55+Math.sin(t*31)*8;s+=`<path d="M128 ${y-8}Q${128-l*.6} ${y-10} ${128-l} ${y}Q${128-l*.6} ${y+10} 128 ${y+8}Z" fill="#ff7a3a"/><path d="M128 ${y-4}L${128-l*.55} ${y}L128 ${y+4}Z" fill="#fff0b0"/>`}
   else s+=`<path d="M128 ${y}h-24" stroke="#7cc0ff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`;
   s+=`<g transform="translate(175 ${y}) rotate(90) scale(${z}) translate(0 ${-a[2]/2})"><path d="${sh.d}" fill="#13264d" stroke="${col}" stroke-width="${1.8/z}"/></g>`;
   s+=`<text x="14" y="${y-46}" class="twh">${nom}</text><text x="250" y="${y+40}" class="tbl" fill="${col}">${pc?"postcombustion allumée":"postcombustion éteinte"}</text>`;
   s+=`<text x="385" y="${y-28}" class="tbl">réservoir</text><rect x="385" y="${y-18}" width="120" height="24" rx="5" fill="none" stroke="#8fa1c0"/><rect x="388" y="${y-15}" width="${(114*F[i]).toFixed(1)}" height="18" rx="3" fill="${col}"/><text x="385" y="${y+26}" class="twh">conso × ${fr(c,1)}</text>`});
  m.svg.innerHTML=s+'<path d="M10 125H510" stroke="#22314f"/>';
  const tt=M<=1?"Sous la vitesse du son, les deux avions consomment à peu près pareil. Dépasse Mach 1.":"La postcombustion injecte du carburant dans les gaz à la sortie du moteur : beaucoup de poussée, mais le réservoir se vide vite. L’avion à supercroisière dépasse Mach 1 sans elle. Valeurs schématiques *.";
  if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"})};

/* 1 · Poussée vectorielle */
SVD[1]=box=>{const m=mk(box,`<div class="vctl">${sl("a","Braquage de la tuyère",-20,20,1,0)}</div>`,"");
 const f=()=>{const a=val(m,"a");out(m,"a",(a>0?"vers le bas ":a<0?"vers le haut ":"axial ")+Math.abs(a)+"°");const pitch=-a*.9,r=a*Math.PI/180;
  let s=`<g transform="translate(140 115)"><path class="o" d="M-110-34H20L50-24V24L20 34H-110Z"/><path class="o" d="M-90-34V34M-50-34V34M-10-34V34" opacity=".5"/><g transform="translate(50 0) rotate(${a} 0 0)"><path class="o" d="M0-24L60-14V14L0 24" fill="#ffb34722" stroke="#ffb347"/></g></g>`;
  const ox=250,oy=115,L=70;s+=`<g transform="translate(${ox} ${oy}) rotate(${a})">`+[-8,0,8].map(y=>`<path class="sk" d="M0 ${y}H${L}" style="--d:.5s"/>`).join("")+`</g>`;
  s+=`<text x="40" y="38" class="twh">Tuyère orientable</text><text x="40" y="200" class="tbl">le jet change de direction</text>`;
  s+=`<g transform="translate(400 120) rotate(${pitch})"><path class="o" d="M-70 0Q-70-9-50-10L50-10Q90-6 100 0Q90 6 50 10L-50 10Q-70 9-70 0Z"/><path class="o" d="M-60-10-70-34-56-34-36-10Z"/><path class="o" d="M-10 8 40 30 52 30 20 8Z"/><path d="M-70 0L-96 ${a*.55}" stroke="#ffb347" stroke-width="3"/></g><path d="M330 120H470" stroke="#22314f" stroke-dasharray="3 5"/><text x="470" y="150" class="tbl" text-anchor="end">assiette ${fr(-pitch,0)}°</text>`;
  m.svg.innerHTML=s;m.msg.className="vst";
  m.msg.textContent=a==0?"Jet dans l’axe : poussée droite devant. Déplace le curseur.":a>0?"Jet dirigé vers le bas : la queue est poussée vers le bas, le nez monte. Cela marche même à très faible vitesse, là où les gouvernes ne répondent plus.":"Jet dirigé vers le haut : le nez descend."};
 bind(m,f);f()};

/* 2 · Ravitaillement : boom ou panier */
SVD[2]=box=>{const m=mk(box,chips(["Perche rigide (boom)","Tuyau et panier (drogue)"]),"");
 const f=k=>{const boom=!k,T=plane(110,60,2.2,0),R=plane(boom?330:360,160,1.5,0);
  let s=T+R;
  if(boom){s+=`<path d="M60 60L240 140" class="o" stroke="#ffb347" stroke-width="5" fill="none" opacity="0"/><path d="M95 66L292 150" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/><path d="M262 138L296 152" stroke="#fff" stroke-width="3"/><path class="sk" d="M95 66L292 150" style="--d:.45s;stroke:#ffb347;stroke-width:2"/>`}
  else{s+=`<path d="M60 60Q200 60 300 140" stroke="#ffb347" stroke-width="3" fill="none"/><path d="M300 140l-14-18 28 8Z" fill="#ffb347" opacity=".9"/><path d="M300 140L335 156" stroke="#fff" stroke-width="3"/><path class="sk" d="M60 60Q200 60 300 140" style="--d:.7s;stroke:#ffb347;stroke-width:2"/>`}
  const v=boom?4000:1750,lab=boom?"≈ 3 500 à 4 500 L/min":"≈ 1 500 à 2 000 L/min";
  s+=`<text x="24" y="24" class="twh">Ravitailleur</text><text x="${boom?"390":"420"}" y="${boom?"210":"210"}" class="twh">Receveur</text><rect x="24" y="196" width="${v/4500*200}" height="10" rx="5" fill="#ffb347"/><text x="24" y="222" class="ta">${lab}</text>`;
  m.svg.innerHTML=s;m.msg.className="vst";m.msg.textContent=boom?"La perche rigide, pilotée par un opérateur à bord du ravitailleur, est la plus rapide. Elle sert aux bombardiers et gros porteurs de l’USAF.":"Le tuyau flexible se termine par un panier : c’est le receveur qui vient y planter sa perche. Plus lent, mais utilisé par la Navy, la France et la plupart des chasseurs."};
 pick(m,f);f(0)};

/* 3 · IAS, TAS, GS */
SVD[3]=box=>{const m=mk(box,`<div class="vctl">${sl("i","Vitesse lue (IAS)",150,500,5,300)}${sl("h","Altitude",0,12000,250,10000)}${sl("w","Vent de face (négatif : arrière)",-150,150,5,50)}</div>`,"");
 const f=()=>{const I=val(m,"i"),h=val(m,"h"),w=val(m,"w"),T=I/Math.sqrt(rho(h)/1.225),G=T-w;out(m,"i",fr(I)+" km/h");out(m,"h",fr(h/1000,1)+" km");out(m,"w",fr(w)+" km/h");
  const W=380,bar=(y,v,c,t)=>`<rect x="110" y="${y}" width="${Math.max(2,v/900*W)}" height="22" rx="4" fill="${c}"/><text x="100" y="${y+16}" text-anchor="end" class="twh">${t}</text><text x="${116+Math.max(2,v/900*W)}" y="${y+16}" class="ta">${fr(v)} km/h</text>`;
  m.svg.innerHTML=bar(40,I,"#4aa3ff","IAS")+bar(86,T,"#ffb347","TAS")+bar(132,G,"#5fd0a0","GS")+`<text x="110" y="190" class="tbl">IAS : lue sur l’anémomètre · TAS : vitesse réelle dans l’air · GS : vitesse au sol</text>`+plane(460,60,.9,0)+`<path d="M500 160H470" stroke="#ff7a7a" stroke-width="3"/><path d="M470 160l8-5v10Z" fill="#ff7a7a"/><text x="490" y="182" class="tre" text-anchor="middle">vent ${w>=0?"de face":"arrière"}</text>`;
  m.msg.className="vst";m.msg.textContent="À "+fr(h/1000,1)+" km, une IAS de "+fr(I)+" km/h correspond à une TAS de "+fr(T)+" km/h : l’air est moins dense, l’avion va plus vite pour la même pression sur l’anémomètre. Avec "+fr(Math.abs(w))+" km/h de vent "+(w>=0?"de face":"arrière")+", la vitesse sol est de "+fr(G)+" km/h. Calcul simplifié, sans compressibilité."};
 bind(m,f);f()};

/* 4 · Coffin corner */
SVD[4]=box=>{const m=mk(box,`<div class="vctl">${sl("h","Altitude",6000,16000,100,12000)}</div>`,"",250);
 const X0=50,X1=490,Y0=225,Y1=15,sx=v=>X0+(v-300)/(1100-300)*(X1-X0),sy=h=>Y0-(h/16000)*(Y0-Y1),st=h=>401*Math.sqrt(1.225/rho(h)),mc=h=>.86*snd(h)*3.6;
 const f=()=>{const h=val(m,"h");out(m,"h",fr(h/1000,1)+" km");let a="",b="";for(let z=0;z<=16000;z+=250){const p=sx(Math.min(1100,st(z))).toFixed(1)+" "+sy(z).toFixed(1),q=sx(Math.min(1100,mc(z))).toFixed(1)+" "+sy(z).toFixed(1);a+=(z?"L":"M")+p;b+=(z?"L":"M")+q}
  const lo=st(h),hi=mc(h),ok=hi>lo;
  let s=`<path d="${a}" fill="none" stroke="#4aa3ff" stroke-width="2.2"/><path d="${b}" fill="none" stroke="#ff7a7a" stroke-width="2.2"/><path d="M${sx(Math.min(1100,lo))} ${sy(h)}H${sx(Math.min(1100,hi))}" stroke="${ok?"#5fd0a0":"#ff3b3b"}" stroke-width="6" stroke-linecap="round"/><path d="M${X0} ${Y1}V${Y0}H${X1}" fill="none" stroke="#22314f"/><text x="${X0+6}" y="${Y1+8}" class="tbl">altitude</text><text x="${X1}" y="${Y0+16}" class="tbl" text-anchor="end">vitesse vraie (km/h)</text><text x="${sx(470)}" y="${sy(3000)}" class="tbl">vitesse de décrochage</text><text x="${sx(960)}" y="${sy(4200)}" class="tre" text-anchor="end">vitesse critique en Mach</text>`;
  [8,12,16].forEach(k=>s+=`<text x="${X0-6}" y="${sy(k*1000)+4}" class="tbl" text-anchor="end">${k}</text>`);
  m.svg.innerHTML=s;m.msg.className="vst"+(ok?(hi-lo<150?" warn":""):" bad");
  m.msg.textContent=ok?"À "+fr(h/1000,1)+" km, la marge de vitesse est de "+fr(hi-lo)+" km/h : sous "+fr(lo)+" l’avion décroche, au-dessus de "+fr(hi)+" il s’approche des effets du Mach.":"Coffin corner : les deux limites se croisent, il n’y a plus de marge de vitesse. Exemple d’avion de ligne à 1,3 g (virage modéré), valeurs illustratives."};
 bind(m,f);f()};

/* 5 · Traînées de condensation : l'air froid fait apparaître la traîne blanche */
SVD[5]=box=>{const m=mk(box,`<div class="vctl">${sl("h","Altitude",4000,13000,250,10500)}</div>${chips(["Air sec","Air humide"])}`,"",210);
 let hum=0;const f=()=>{const h=val(m,"h"),T=Tk(h)-273.15,forms=T<-40;out(m,"h",fr(h/1000,1)+" km · "+fr(T,0)+" °C");
  const N=forms?(hum?78:30):0,px=420,py=95;let s=`<defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2447"/><stop offset="1" stop-color="#10305c"/></linearGradient></defs><rect width="520" height="210" fill="url(#skg)" rx="8"/>`;
  s+=`<text x="14" y="22" class="tbl">${fr(T,0)} °C</text><path d="M14 190H506" stroke="#1f3a63"/>`;
  for(let i=N;i>=0;i--){const x=px-14-i*4.6,r=3+i*(hum?.3:.12),op=Math.max(0,.9*Math.pow(1-i/N,hum?.9:1.4));s+=`<circle cx="${x.toFixed(1)}" cy="${(py+4+(hum?i*.15:0)).toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${op.toFixed(2)}"/>`}
  s+=plane(px,py,1.5,0)+`<text x="14" y="200" class="tbl">${forms?"La vapeur d’eau des moteurs gèle : le trait blanc apparaît.":"Trop chaud : la vapeur reste invisible, pas de trait blanc."}</text>`;
  m.svg.innerHTML=s;m.msg.className="vst";m.msg.textContent=(forms?"À "+fr(T,0)+" °C, la vapeur d’eau des moteurs se condense puis gèle. ":"À "+fr(T,0)+" °C, l’air n’est pas assez froid : pas de traînée visible. Monte l’altitude. ")+(forms?(hum?"Dans l’air humide, la traînée persiste, s’élargit et peut devenir un cirrus.":"Dans l’air sec, elle se dissipe vite."):"")+" Seuil indicatif : environ −40 °C, selon l’humidité et la pression."};
 bind(m,f);pick(m,k=>{hum=k;f()});f()};

/* 6 · La tropopause */
SVD[6]=box=>{const m=mk(box,`<div class="vctl">${sl("h","Altitude",0,20000,250,11000)}</div>`,"",250);
 const X0=70,X1=480,Y0=225,Y1=15,sx=t=>X0+(t+75)/(25+75)*(X1-X0),sy=h=>Y0-(h/20000)*(Y0-Y1);
 const f=()=>{const h=val(m,"h");out(m,"h",fr(h/1000,1)+" km");const T=Tk(h)-273.15,p=h<=11000?101325*Math.pow(1-2.25577e-5*h,5.25588):22632*Math.exp(-(h-11000)/6341.6);
  let s=`<rect x="${X0}" y="${sy(11000)}" width="${X1-X0}" height="${Y0-sy(11000)}" fill="#4aa3ff" opacity=".08"/><rect x="${X0}" y="${Y1}" width="${X1-X0}" height="${sy(11000)-Y1}" fill="#ffb347" opacity=".07"/><path d="M${sx(15)} ${sy(0)}L${sx(-56.5)} ${sy(11000)}L${sx(-56.5)} ${sy(20000)}" fill="none" stroke="#9db4d6" stroke-width="2.4"/><path d="M${X0} ${sy(11000)}H${X1}" stroke="#ffb347" stroke-dasharray="5 4"/><text x="${X1}" y="${sy(11000)-6}" class="ta" text-anchor="end">tropopause ≈ 11 km</text><text x="${X0+8}" y="${sy(5500)}" class="tbl">troposphère</text><text x="${X0+8}" y="${sy(15500)}" class="ta">stratosphère</text><path d="M${X0} ${Y1}V${Y0}H${X1}" fill="none" stroke="#22314f"/><text x="${X1}" y="${Y0+16}" class="tbl" text-anchor="end">température (°C)</text>`;
  [-60,-40,-20,0,20].forEach(t=>s+=`<text x="${sx(t)}" y="${Y0+16}" class="tbl" text-anchor="middle">${t}</text>`);
  s+=`<circle cx="${sx(T)}" cy="${sy(h)}" r="6" fill="#fff"/>`+plane(sx(T)+60,sy(h),.7,0)+`<text x="${X1}" y="${sy(9000)}" class="twh" text-anchor="end">pôles : 8 à 10 km</text><text x="${X1}" y="${sy(17000)}" class="twh" text-anchor="end">équateur : 16 à 18 km</text>`;
  m.svg.innerHTML=s;m.msg.className="vst";m.msg.textContent="À "+fr(h/1000,1)+" km : "+fr(T,1)+" °C, "+fr(p/100)+" hPa, vitesse du son "+fr(snd(h))+" m/s, densité "+fr(rho(h),3)+" kg/m³. Au-dessus de 11 km la température reste à −56,5 °C jusque vers 20 km (atmosphère standard)."};
 bind(m,f);f()};

/* 7 · Guerre électronique et SPECTRA */
SVD[7]=box=>{const m=mk(box,`${chips(["Radar adverse","Laser","Missile infrarouge"])}<div class="vctl"><label class="chk"><input type="checkbox" data-i="sp" checked> SPECTRA actif</label></div>`,"",230);
 let k=0,t0=null;const f=()=>{const on=m.q('[data-i="sp"]').checked,cx=300,cy=115;let s="";
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="${on?150:0}" ry="${on?96:0}" fill="none" stroke="#4aa3ff" stroke-dasharray="3 5" opacity=".7"><animate attributeName="opacity" values=".25;.8;.25" dur="2.4s" repeatCount="indefinite"/></ellipse>`+plane(cx,cy,1.8,0);
  if(k==0){s+=`<g><circle cx="60" cy="60" r="10" fill="#ff7a7a"/><text x="60" y="38" class="tre" text-anchor="middle">radar</text><path d="M70 66L${cx-50} ${cy-8}" stroke="#ff7a7a" stroke-width="2" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" to="-22" dur=".6s" repeatCount="indefinite"/></path></g>`;
   if(on)s+=[0,1,2].map(i=>`<circle cx="${cx-60}" cy="${cy}" r="8" fill="none" stroke="#ffb347" stroke-width="2"><animate attributeName="r" from="8" to="90" dur="1.8s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" from=".9" to="0" dur="1.8s" begin="${i*.6}s" repeatCount="indefinite"/></circle>`).join("")}
  if(k==1){s+=`<g><circle cx="${cx}" cy="22" r="8" fill="#ff7a7a"/><text x="${cx+16}" y="26" class="tre">laser</text><path d="M${cx} 30V${cy-30}" stroke="#ff7a7a" stroke-width="2"><animate attributeName="opacity" values="1;.2;1" dur=".5s" repeatCount="indefinite"/></path></g>`}
  if(k==2){s+=`<g id="irg"></g>`;t0=null}
  s+=`<text x="24" y="218" class="tbl">${on?"détection à 360° : radar, laser, infrarouge":"Sans alerte, l’avion ne voit pas la menace"}</text>`;
  m.svg.innerHTML=s;m.msg.className="vst"+(on?"":" bad");
  m.msg.textContent=!on?"Sans suite de guerre électronique, la menace n’est détectée qu’à vue ou par un autre appareil.":k==0?"Un récepteur d’alerte radar identifie l’émission ; le brouilleur (antennes à balayage électronique) brouille la poursuite adverse.":k==1?"Un détecteur d’alerte laser prévient le pilote qu’un dispositif l’éclaire (télémètre, désignation) : il peut réagir par une manœuvre.":"Le détecteur de départ missile (DDM-NG, deux capteurs près de la dérive) repère la flamme ; l’avion lâche des leurres infrarouges qui attirent le missile."};
 run(box,(dt,t)=>{if(k!=2)return;if(t0==null)t0=t;const on=m.q('[data-i="sp"]').checked,p=((t-t0)%4)/4,cx=300,cy=115,L=(a,b,u)=>a+(b-a)*u,q=.45;
   const tx=on?cx-52:cx,ty=on?cy+6:cy;let x=L(500,tx,Math.min(p/.75,1)),y=L(210,ty,Math.min(p/.75,1)),s="";
   if(on&&p>q){const x1=L(500,tx,q/.75),y1=L(210,ty,q/.75),u=Math.min(1,(p-q)/.4);x=(1-u)*(1-u)*x1+2*u*(1-u)*(x1-50)+u*u*150;y=(1-u)*(1-u)*y1+2*u*(1-u)*(y1-20)+u*u*190;
    for(let j=0;j<3;j++){const v=Math.max(0,Math.min(1,(p-q-j*.04)/.4));if(v>0)s+=`<circle cx="${L(cx-30,140+j*14,v)}" cy="${L(cy+6,185+j*8,v)}" r="${5-v*2}" fill="#ffb347"/>`}}
   if(on||p<.75)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#ff7a7a"/><text x="${x+9}" y="${y+4}" class="tre">missile</text>`;
   else s+=`<circle cx="${cx}" cy="${cy}" r="${10+(p-.75)*120}" fill="#ff7a3a" opacity="${1-(p-.75)*4}"/>`;
   layer(m,"irg").innerHTML=s});
 pick(m,n=>{k=n;f()});m.q('[data-i="sp"]').addEventListener("change",f);f()};

/* 8 · Turboréacteur double flux avec postcombustion (coupe animée) */
SVD[8]=box=>{const ST=[["Soufflante",62,100,"La soufflante accélère l’air. Dans un moteur double flux, une grande part passe autour du cœur (flux froid) et fournit une partie de la poussée."],["Compresseur",108,232,"Étage après étage, les aubes de plus en plus petites compriment l’air du cœur : sa pression et sa température montent."],["Chambre de combustion",240,328,"Le carburant est injecté dans l’air comprimé et brûle en continu : c’est ici que l’air devient très chaud."],["Turbine",334,396,"Les gaz chauds font tourner la turbine, qui entraîne la soufflante et le compresseur par un arbre. Elle prend de l’énergie au jet, juste ce qu’il faut."],["Postcombustion",402,482,"On injecte du carburant dans la veine chaude, derrière la turbine : il reste de l’oxygène, ça brûle encore. Poussée en hausse, consommation énorme."],["Tuyère",482,560,"La tuyère accélère le jet vers l’arrière : la poussée vient de cette accélération (action-réaction). En postcombustion, elle s’ouvre davantage."]];
 const m=mk(box,chips(ST.map(s=>s[0]))+`<div class="vctl">${sl("r","Régime moteur",20,100,5,70)}<label class="chk"><input type="checkbox" data-i="pc"> Postcombustion</label></div>`,"",250);
 const bl=(x,y0,y1,st,len)=>{let d="";for(let y=y0;y<=y1;y+=st)d+="M"+x+" "+y+"l"+len+" -7";return d};
 const ROT=(id,d)=>`<g id="${id}" clip-path="url(#ecl)"><path d="${d}" fill="none" stroke="#cfe0f5" stroke-width="2.2" stroke-linecap="round"/></g>`;
 const COMP=[0,1,2,3].map(i=>bl(130+i*30,70-i*3,200,11,8)).join("");
 m.svg.innerHTML=`<defs><linearGradient id="eg" gradientUnits="userSpaceOnUse" x1="40" x2="560"><stop offset="0" stop-color="#4aa3ff"/><stop offset=".42" stop-color="#ffb347"/><stop offset=".7" stop-color="#ff7a3a"/><stop offset="1" stop-color="#ff5a5a"/></linearGradient><clipPath id="ecl"><rect x="56" y="58" width="410" height="114"/></clipPath><radialGradient id="efl"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff7a3a" stop-opacity="0"/></radialGradient></defs>
 <rect id="ehl" x="0" y="46" width="0" height="138" fill="#ffb347" opacity=".14"/>
 <path d="M52 52H470L560 80V150L470 178H52Q38 115 52 52Z" fill="#ffffff06" stroke="#cfe0f5" stroke-width="1.6"/>
 <path d="M60 94V136M96 84V146" stroke="#22314f"/>
 ${ROT("efn",bl(78,50,200,14,10))}${ROT("ecp",COMP)}${ROT("etb",bl(346,60,200,12,9)+bl(372,60,200,12,9))}
 <ellipse id="efl1" cx="284" cy="115" rx="42" ry="30" fill="url(#efl)"/><ellipse id="efl2" cx="284" cy="115" rx="26" ry="18" fill="#fff" opacity=".6"/>
 <g id="eab"><path d="M404 98L478 106V124L404 132Z" fill="url(#efl)"/></g>
 <path id="eex" d="M560 100L560 130Q650 115 560 100Z" fill="#ffb347" opacity=".5"/>
 <path class="sk" id="ef1" d="M44 96H560" stroke="url(#eg)" stroke-width="2.4" fill="none"/><path class="sk" id="ef2" d="M44 115H560" stroke="url(#eg)" stroke-width="2.4" fill="none"/><path class="sk" id="ef3" d="M44 134H560" stroke="url(#eg)" stroke-width="2.4" fill="none"/>
 <path class="sk" id="ef4" d="M50 58H470L548 84" stroke="#4aa3ff" stroke-width="2.2" fill="none"/><path class="sk" id="ef5" d="M50 172H470L548 146" stroke="#4aa3ff" stroke-width="2.2" fill="none"/>
 ${ST.map((s,i)=>`<text x="${(s[1]+s[2])/2}" y="206" text-anchor="middle" class="twh" style="font-size:10.5px">${["Soufflante","Compresseur","Combustion","Turbine","Postcomb.","Tuyère"][i]}</text>`).join("")}<text x="52" y="36" class="tbl">air froid</text><text x="690" y="36" class="tre" text-anchor="end">gaz brûlants</text>`;
 m.svg.setAttribute("viewBox","0 0 700 250");const LAB=["Soufflante","Compresseur","Combustion","Turbine","Postcomb.","Tuyère"];let sel=-1,ph=0,last=0;const hl=m.q("#ehl"),R=()=>val(m,"r"),PC=()=>m.q('[data-i="pc"]').checked;
 const info=()=>{const r=R(),pc=PC();out(m,"r",r+" %");m.svg.querySelectorAll(".sk").forEach(e=>e.style.setProperty("--d",(1.5-r/80).toFixed(2)+"s"));
  m.q("#eab").style.opacity=pc?(r>=90?1:.45):0;m.q("#eex").setAttribute("d","M560 100L560 130Q"+(pc?(560+150):(560+40))+" 115 560 100Z");m.q("#eex").style.opacity=pc?.85:.3+r/400;
  m.msg.className="vst";m.msg.textContent=sel>=0?ST[sel][3]:(pc?"Postcombustion allumée"+(r<90?" (elle ne s’allume vraiment qu’à plein régime)":"")+" : environ 75 kN pour un M88, contre environ 50 kN à sec.":"Régime "+r+" %. Clique sur un élément du moteur pour comprendre son rôle. À plein régime, un M88 donne environ 50 kN à sec.");
  hl.setAttribute("width",sel>=0?ST[sel][2]-ST[sel][1]:0);hl.setAttribute("x",sel>=0?ST[sel][1]:0)};
 pick(m,k=>{sel=k;info()});bind(m,info);info();
 const loop=n=>{const dt=Math.min(.05,(n-last)/1000||0);last=n;ph+=dt*(R()/100)*70;
  m.q("#efn").setAttribute("transform","translate(0 "+(ph%14)+")");m.q("#ecp").setAttribute("transform","translate(0 "+(ph*.8%11)+")");m.q("#etb").setAttribute("transform","translate(0 "+(ph%12)+")");
  const f=R()/100,fl=.85+.15*Math.sin(n/60);m.q("#efl1").setAttribute("rx",(26+26*f)*fl);m.q("#efl2").setAttribute("rx",(14+14*f)*fl);m.q("#eab").style.transform="scaleX("+(.9+.1*Math.sin(n/45))+")";
  if(vis)raf=requestAnimationFrame(loop)};let vis=0,raf=0;
 if(!RM)new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting?1:0;if(vis){cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}else cancelAnimationFrame(raf)}),{threshold:.2}).observe(m.svg)};

/* ----- Animations en continu : la boucle ne dessine que si la fiche est ouverte et la page affichée ----- */
const run=(box,fn)=>{let last=0;const d=box.closest("details"),sec=box.closest("section"),f=n=>{const dt=Math.min(.05,(n-last)/1000||0);last=n;if(d.open&&!sec.hidden)fn(dt,n/1000);requestAnimationFrame(f)};fn(0,0);requestAnimationFrame(f)};
const layer=(m,id)=>m.svg.querySelector("#"+id);

/* 1 · Poussée vectorielle (animée) */
SVD[1]=box=>{const m=mk(box,`<div class="vctl">${sl("a","Braquage de la tuyère",-20,20,1,0)}</div>`,"");
 m.svg.innerHTML=`<g id="svtJet"></g><g transform="translate(120 115)"><path class="o" d="M-110-30H30L56-22V22L30 30H-110Z"/><g id="svtNoz"><path d="M0-22L44-14V14L0 22Z" fill="#ffb34722" stroke="#ffb347" stroke-width="1.6"/></g></g><g id="svtPlane"></g><path d="M330 115H505" stroke="#22314f" stroke-dasharray="3 5"/><text x="20" y="30" class="twh">Tuyère</text><text x="505" y="215" class="tbl" text-anchor="end" id="svtAtt"></text>`;
 layer(m,"svtNoz").setAttribute("transform","translate(56 0)");
 let pit=0,ang=0;const P=[];
 run(box,dt=>{const a=val(m,"a");ang+=(a-ang)*Math.min(1,dt*6);pit+=((-ang*1.1)-pit)*Math.min(1,dt*2.2);const r=ang*Math.PI/180;
  for(let i=0;i<3&&dt;i++)P.push({x:218,y:115+(Math.random()-.5)*16,vx:Math.cos(r)*(170+Math.random()*60),vy:Math.sin(r)*(170+Math.random()*60),t:0});
  let s="";for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>.55){P.splice(i,1);continue}const k=p.t/.55;s+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(3+k*7).toFixed(1)}" fill="${k<.3?"#fff3c4":k<.65?"#ffb347":"#ff6a3a"}" opacity="${(.75*(1-k)).toFixed(2)}"/>`}
  layer(m,"svtJet").innerHTML=s;layer(m,"svtNoz").setAttribute("transform",`translate(56 0) rotate(${ang})`);
  layer(m,"svtPlane").innerHTML=`<g transform="translate(415 115) rotate(${pit.toFixed(2)}) scale(-1 1)">${"<path class='o' d='M-70 0Q-70-9-50-10L50-10Q90-6 100 0Q90 6 50 10L-50 10Q-70 9-70 0Z'/><path class='o' d='M-60-10-70-34-56-34-36-10Z'/><path class='o' d='M-10 8 40 30 52 30 20 8Z'/>"}<path d="M-70 0l-30 ${(ang*.9).toFixed(1)}" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></g>`;
  layer(m,"svtAtt").textContent="assiette "+fr(pit,0)+"°";out(m,"a",(a>0?"vers le bas ":a<0?"vers le haut ":"axial ")+Math.abs(a)+"°");
  const t="Jet dans l’axe : poussée droit devant. Déplace le curseur.";
  const tt=a==0?t:a>0?"Jet vers le bas : la réaction pousse la queue vers le haut, le nez descend.":"Jet vers le haut : la réaction pousse la queue vers le bas, le nez monte. Cela marche même à très basse vitesse, là où les gouvernes répondent mal.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"})};
/* 2 · Ravitaillement (animé) : carburant qui circule, réservoir qui se remplit */
SVD[2]=box=>{const m=mk(box,chips(["Perche rigide (boom)","Tuyau et panier"]),"");let k=0,L=0;
 m.svg.innerHTML=`<g id="rvg"></g>`;pick(m,n=>{k=n;L=0});
 run(box,(dt,t)=>{const boom=!k,flow=boom?4000:1750,cap=5900;L+=flow/60*dt*10;if(L>cap*1.08)L=0;
  const y1=75+Math.sin(t*1.3)*3,y2=165+Math.sin(t*1.7+1)*3,
   pl=(id,cx,cy,len)=>{const a=SILX.AC.find(q=>q[0]==id),sh=SILX.shape(a[2],a[3],a[4]),z=len/a[2];return`<g transform="translate(${cx} ${cy}) rotate(90) scale(${z}) translate(0 ${-a[2]/2})"><path d="${sh.d}" fill="#13264d" stroke="#cfe0f5" stroke-width="${1.6/z}"/></g>`};
  const d=boom?`M298 ${y1}L150 ${y2}`:`M345 ${y1+42}C290 ${y1+75} 240 ${y2} 166 ${y2}`;
  let s=pl("a330",360,y1,130)+pl("rafale",130,y2,70)+`<path d="${d}" fill="none" stroke="${boom?"#cfe0f5":"#8fa1c0"}" stroke-width="${boom?5:3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffb347" stroke-width="2" stroke-dasharray="5 11" stroke-dashoffset="${(-t*(boom?90:45))%160}"/>`;
  if(!boom)s+=`<path d="M166 ${y2}l14-10v20Z" fill="#ffb347" opacity=".8"/>`;
  const q=Math.min(1,L/cap);s+=`<text x="20" y="24" class="twh">Ravitailleur</text><text x="80" y="132" class="twh">Receveur</text><rect x="452" y="96" width="30" height="110" rx="5" fill="none" stroke="#8fa1c0"/><rect x="455" y="${(203-104*q).toFixed(1)}" width="24" height="${(104*q).toFixed(1)}" rx="3" fill="#ffb347"/><text x="467" y="222" class="tbl" text-anchor="middle">${fr(Math.min(cap,L),0)} L</text><text x="20" y="214" class="ta">${boom?"≈ 3 500 à 4 500 L/min":"≈ 1 500 à 2 000 L/min"} · plein (≈ 5 900 L) en ${fr(cap/flow,1)} min</text><text x="20" y="230" class="tbl">animation accélérée 10 fois</text>`;
  layer(m,"rvg").innerHTML=s;m.svg.setAttribute("viewBox","0 0 520 236");
  const tt=boom?"La perche rigide, pilotée par un opérateur à bord du ravitailleur, est la plus rapide. Elle sert aux bombardiers et gros porteurs de l’USAF.":"Le tuyau flexible se termine par un panier : c’est le receveur qui vient y planter sa perche. Plus lent, mais utilisé par la Navy, la France et la plupart des chasseurs.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"})};
/* 5 · Traînées de condensation (animées) */
SVD[5]=box=>{const m=mk(box,`<div class="vctl">${sl("h","Altitude",4000,13000,250,10500)}</div>${chips(["Air sec","Air humide"])}`,"",210);let hum=0,acc=0;const P=[];
 m.svg.innerHTML=`<rect width="520" height="210" rx="8" fill="#0d2850"/><g id="ctc"></g>${plane(420,95,1.5,0)}<text x="14" y="22" class="tbl" id="ctt"></text>`;pick(m,n=>{hum=n;P.length=0});
 run(box,dt=>{const h=val(m,"h"),T=Tk(h)-273.15,ok=T<-40,vie=hum?4.2:1.4;out(m,"h",fr(h/1000,1)+" km · "+fr(T,0)+" °C");layer(m,"ctt").textContent=fr(T,0)+" °C";
  acc+=dt*(ok?45:0);while(acc>1){acc--;for(const dy of[-7,7])P.push({x:392,y:95+dy,t:0,r:Math.random()})}
  let s="";for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=dt;p.x-=95*dt;p.y+=(p.r-.5)*(hum?14:5)*dt;if(p.t>vie||p.x<-20){P.splice(i,1);continue}const k=p.t/vie;s+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(2.5+p.t*(hum?5:2.5)).toFixed(1)}" fill="#fff" opacity="${(.55*(1-k)).toFixed(2)}"/>`}
  layer(m,"ctc").innerHTML=s;const tt=ok?"À "+fr(T,0)+" °C, la vapeur d’eau des moteurs se condense puis gèle. "+(hum?"Dans l’air humide, la traînée persiste, s’élargit et peut devenir un cirrus.":"Dans l’air sec, elle se dissipe vite."):"À "+fr(T,0)+" °C, l’air n’est pas assez froid : pas de traînée visible. Monte en altitude. Seuil indicatif : environ −40 °C.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"})};
/* 9 · Pourquoi une aile porte */
SVD[9]=box=>{const m=mk(box,`<div class="vctl">${sl("a","Incidence",-4,22,1,6)}</div>`,"",250);m.svg.innerHTML=`<g id="awa"></g>`;
 const D=[];for(let l=0;l<9;l++)for(let i=0;i<14;i++)D.push({l,x:i*40+l*7});
 run(box,(dt,t)=>{const a=val(m,"a"),st=a>15,cz=st?Math.max(.5,1.85-(a-15)*.16):.2+.11*a,r=a*Math.PI/180,cx=250,cy=125;out(m,"a",a+"°");
  let s="";D.forEach(p=>{p.x+=dt*(p.l<4?130:95);if(p.x>540)p.x-=560;const base=45+p.l*20,dx=(p.x-cx)/80,near=Math.exp(-dx*dx),sd=base<cy?-1:1,prox=Math.max(0,1-Math.abs(base-cy)/95);
   let y=base+sd*near*26*prox-near*a*.55*prox+(p.x>cx?Math.min(1,(p.x-cx)/120)*a*1.5*prox:0),x=p.x;
   if(st&&base<cy+8&&p.x>cx-30){const k=Math.min(1,(p.x-cx+30)/90)*prox;y+=Math.sin(t*9+p.x*.09+p.l*2)*15*k-10*k;x+=Math.cos(t*7+p.l*3+p.x*.05)*9*k}
   s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.3" fill="${st&&base<cy&&p.x>cx?"#ff7a7a":base<cy?"#7cc0ff":"#4a7fc4"}"/>`});
  s+=`<g transform="translate(${cx} ${cy}) rotate(${a})"><path d="M-70 2C-68-14-30-20 5-15C35-11 62-2 72 3C40 5 0 7-35 9C-58 10-70 8-70 2Z" fill="#13264d" stroke="#ffb347" stroke-width="2"/></g>`;
  const h=cz*52;s+=`<path d="M${cx-10} ${cy-22}V${cy-22-h}" stroke="#5fd0a0" stroke-width="5"/><path d="M${cx-10} ${cy-32-h}l-8 12h16Z" fill="#5fd0a0"/><text x="${cx+2}" y="${cy-20-h}" class="tgn">portance (Cz ≈ ${fr(cz,2)})</text><text x="14" y="238" class="tbl">schéma : air plus rapide au-dessus, air dévié vers le bas derrière l’aile</text>`;
  layer(m,"awa").innerHTML=s;const tt=st?"Décrochage : au-delà de l’angle critique, l’air se détache du dessus de l’aile et la portance chute.":"L’aile dévie l’air vers le bas : par réaction, l’air la pousse vers le haut. La pression est plus basse au-dessus qu’en dessous.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"+(st?" bad":"")})};
/* 10 · Cône de Mach */
SVD[10]=box=>{const m=mk(box,`<div class="vctl">${sl("m","Vitesse",0,2.5,.05,1.4)}</div>`,"",250);m.svg.innerHTML=`<g id="mco"></g>`;let x=60,acc=0,old=-1;let W=[];
 run(box,dt=>{const M=val(m,"m"),c=95;if(M!=old){old=M;W=[];x=60}out(m,"m","Mach "+fr(M,2));x+=M*c*dt;acc+=dt;if(acc>.22){acc=0;W.push({x,r:0})}
  if(x>500){x=60;W=[]}W.forEach(w=>w.r+=c*dt);W=W.filter(w=>w.r<330);
  let s=W.map(w=>`<circle cx="${w.x.toFixed(1)}" cy="125" r="${w.r.toFixed(1)}" fill="none" stroke="#7cc0ff" stroke-width="1.4" opacity="${(1-w.r/330).toFixed(2)}"/>`).join("");
  if(M>1){const mu=Math.asin(1/M),l=330;s+=`<path d="M${x-l*Math.cos(mu)} ${125-l*Math.sin(mu)}L${x} 125L${x-l*Math.cos(mu)} ${125+l*Math.sin(mu)}" fill="none" stroke="#ffb347" stroke-width="2.6"/><text x="14" y="24" class="ta">angle du cône : ${fr(mu*180/Math.PI,0)}°</text>`}
  s+=plane(x-10,125,.8,0);layer(m,"mco").innerHTML=s;
  const tt=M<.05?"À l’arrêt, les ondes sonores partent en cercles réguliers.":M<.98?"Subsonique : les ondes se tassent devant l’avion mais le précèdent toujours.":M<=1.02?"À Mach 1, les ondes s’accumulent au nez : c’est le « mur du son ».":"Supersonique : l’avion va plus vite que ses ondes, qui s’alignent sur un cône. Au passage du cône au sol, on entend le bang.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"})};
/* 11 · Virage et facteur de charge */
SVD[11]=box=>{const m=mk(box,`<div class="vctl">${sl("b","Inclinaison",0,80,1,30)}</div>`,"",250);m.svg.innerHTML=`<g id="vir"></g>`;let b=0;
 run(box,dt=>{const t=val(m,"b");b+=(t-b)*(dt?Math.min(1,dt*5):1);out(m,"b",t+"°");const r=b*Math.PI/180,n=1/Math.cos(r),cx=200,cy=165,H=55,lx=H*Math.tan(r);
  const fl=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1);return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none"/><path d="M${x2} ${y2}l${(-11*Math.cos(a-.4)).toFixed(1)} ${(-11*Math.sin(a-.4)).toFixed(1)}M${x2} ${y2}l${(-11*Math.cos(a+.4)).toFixed(1)} ${(-11*Math.sin(a+.4)).toFixed(1)}" stroke="${c}" stroke-width="${w}"/>`};
  const k=Math.min(1,150/(H*n)),top=cy-H*k;
  let s=`<g transform="translate(${cx} ${cy}) rotate(${b.toFixed(1)})"><path class="o" d="M-110 0H-20M20 0H110M0-20V-52"/><circle class="o" r="20"/><path class="o" d="M-34 14H34"/></g>`+fl(cx,cy,cx+lx*k,top,"#5fd0a0",4)+fl(cx,cy,cx,cy+H*k,"#ff7a7a",4)+(b>2?fl(cx,cy,cx+lx*k,cy,"#ffb347",2.5)+`<path d="M${cx} ${top}H${cx+lx*k}V${cy}" stroke="#8fa1c0" stroke-dasharray="3 4" fill="none"/>`:"");
  s+=`<text x="360" y="60" class="ta" style="font-size:34px">${fr(n,2)} g</text><text x="360" y="84" class="twh">facteur de charge</text><text x="360" y="120" class="twh">décrochage : +${fr((Math.sqrt(n)-1)*100,0)} %</text><text x="360" y="150" class="tgn">vert : portance</text><text x="360" y="168" class="tre">rouge : poids</text><text x="360" y="186" class="ta">orange : force de virage</text>`;
  layer(m,"vir").innerHTML=s;const tt="En palier, la partie verticale de la portance doit toujours équilibrer le poids : en s’inclinant, il faut donc plus de portance. À 60°, on subit 2 g.";if(m.msg.textContent!=tt)m.msg.textContent=tt;m.msg.className="vst"+(n>4?" warn":"")})};

document.querySelectorAll("#sav .dw[data-i]").forEach(d=>{const fn=SVD[+d.dataset.i];if(fn)fn(d)});
})();
