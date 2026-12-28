/* ===== Moteur du simulateur de mission =====
   Pas de 15 s. Chaque vol est un groupe qui se déplace d’un seul bloc ; chaque avion a son carburant, ses armes et sa consommation.
   Phases : 0 au sol, 1 décollage, 2 transit, 3 attente en zone, 4 ravitaillement, 6 frappe, 7 patrouille, 8 orbite du ravitailleur, 9 posé
   (la basse altitude est une phase d’affichage : transit avec g.low). Hypothèses marquées * dans les données. */
const MSE=(()=>{
 const R=Math.PI/180,DT=15,TMAX=22*3600,KLO=1.7,HOLD=1800,VREF=560,VORB=650,COMB=600,STRK=180,LOW=300,STAND=250,ORB=15,HZ=4.12*(Math.sqrt(20)+Math.sqrt(35000*.3048)),LIN=Math.round(HZ+130),LOUT=Math.round(HZ+30);
 const dist=(a,b)=>{const p=(b[0]-a[0])*R,q=(b[1]-a[1])*R,h=Math.sin(q/2)**2+Math.cos(a[1]*R)*Math.cos(b[1]*R)*Math.sin(p/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(h)))};
 const brg=(a,b)=>{const p=(b[0]-a[0])*R,f1=a[1]*R,f2=b[1]*R;return Math.atan2(Math.sin(p)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(p))};
 const dest=(a,t,km)=>{const d=km/6371,f1=a[1]*R,l1=a[0]*R,f2=Math.asin(Math.sin(f1)*Math.cos(d)+Math.cos(f1)*Math.sin(d)*Math.cos(t)),l2=l1+Math.atan2(Math.sin(t)*Math.sin(d)*Math.cos(f1),Math.cos(d)-Math.sin(f1)*Math.sin(f2));return[((l2/R+540)%360)-180,f2/R]};
 const along=(a,b,km)=>{const d=dist(a,b);return d<1e-6?a.slice():dest(a,brg(a,b),Math.min(km,d))};
 const gcpts=(a,b,n)=>{const d=dist(a,b),t=brg(a,b),o=[];for(let i=0;i<=n;i++)o.push(i==0?a.slice():i==n?b.slice():dest(a,t,d*i/n));return o};
 const base=ty=>{const s=MS_AC[ty];return s.base?MS_AC[s.base]:s};
 const wmass=ld=>Object.entries(ld.w||{}).reduce((s,[k,n])=>s+n*MS_W[k].m,0)+(ld.pod?MS_POD.m:0);
 const capOf=(ty,ld)=>{const b=base(ty);let f=b.int+(ld.t2||0)*MS_T2+(ld.t12||0)*MS_T12;if(b.fmax)f=Math.min(f,b.fmax);return f};
 /* contrôles de masse et d’emport d’un avion de chasse */
 function checks(ty,ld){const s=MS_AC[ty],b=base(ty),wm=wmass(ld)+(s.buddy||0),cap=capOf(ty,ld),tf=(ld.t2||0)*MS_T2+(ld.t12||0)*MS_T12,ext=wm+tf,to=b.empty+cap+wm,n=Object.values(ld.w||{}).reduce((a,x)=>a+x,0)+(ld.t2||0)+(ld.t12||0)+(ld.pod?1:0)+(s.buddy?1:0),hv=(ld.t2||0)+(ld.t12||0)+(ld.w&&ld.w.scalp||0)+(ld.w&&ld.w.exo||0),w=[];
  if(to>b.mtow)w.push("masse au décollage "+Math.round(to)+" kg au-dessus du maximum ("+b.mtow+" kg)");if(ext>b.ext)w.push("charge externe "+Math.round(ext)+" kg au-dessus du maximum ("+b.ext+" kg)");if(n>b.stn)w.push(n+" emplacements utilisés sur "+b.stn);if(hv>b.heavy)w.push(hv+" charges lourdes sur "+b.heavy+" emplacements renforcés");
  return{to,ext,cap,wm,n,hv,w,kb:b.kb+.05*((ld.t2||0)+.6*(ld.t12||0))+.05*wm/1000}}
 const posOf=(plan,b)=>b=="cdg"?MS_CDG[plan.carrier.pos].slice(1,3):MS_BAS[b].slice(2,4);
 const bname=(plan,b)=>b=="cdg"?"le porte-avions Charles de Gaulle":MS_BAS[b][1].split(" (")[0];
 const de=(plan,b)=>{const n=bname(plan,b);return b=="cdg"?"du porte-avions Charles de Gaulle":(/^[AEIOUÉH]/.test(n)?"d’":"de ")+n};
 const vers=(plan,b)=>b=="cdg"?"sur le porte-avions Charles de Gaulle":"à "+bname(plan,b);
 function zonePos(plan,z){const rf=plan.flights.find(f=>f.id==z.ref);if(!rf)return null;const A=posOf(plan,rf.base),T=MS_TGT[rf.target].slice(2,4),L=posOf(plan,rf.land);return z.leg=="back"?along(T,L,z.km):along(A,T,z.km)}
 function legLen(plan,rf,leg){const A=posOf(plan,rf.base),T=MS_TGT[rf.target].slice(2,4),L=posOf(plan,rf.land);return leg=="back"?dist(T,L):dist(A,T)}
 function sim(plan){
  const fl=plan.flights,byId=id=>fl.find(f=>f.id==id),tmin=fl.length?Math.min(...fl.map(f=>f.t0)):0,events=[],warn=[];
  const Z=plan.zones.map(z=>({z,id:z.id,name:z.name,pos:zonePos(plan,z),tg:null,on:false,queue:[],serving:null,exp:new Set(),done:new Set(),tArr:0})).filter(q=>q.pos);
  const Zb=id=>Z.find(q=>q.id==id);
  const G=fl.map((f,i)=>{const spec=MS_AC[f.type],b=base(f.type),tk=spec.k=="t",mr=tk&&!spec.base,nn=mr?1:f.n,ac=[];
   for(let j=0;j<nn;j++){const ld=f.loads[j]||f.loads[0]||{t2:0,t12:0,w:{},pod:0};
    if(mr)ac.push({j,name:"A330 MRTT",cap:spec.fuel,fuel:spec.fuel,kb:0,wm:0,w:{},w0:{},empty:120000});
    else{const wm=wmass(ld)+(spec.buddy||0),cap=capOf(f.type,ld),k0=b.kb+.05*((ld.t2||0)+.6*(ld.t12||0));ac.push({j,name:b.n+(nn>1?" "+(j+1):""),cap,fuel:cap,k0,wm,w:Object.assign({},ld.w),w0:Object.assign({},ld.w),empty:b.empty,kb:k0+.05*wm/1000})}}
   return{i,f,spec,b,tk,mr,ac,pos:posOf(plan,f.base).slice(),c:null,alt:0,spd:0,ph:0,wps:[],wi:0,t0:(f.t0-tmin)*60,low:false,form:null,zr:null,tH:0,tEnd:0,tto:0,sc:false,T:f.target!=null&&!tk?MS_TGT[f.target].slice(2,4):null}});
  Z.forEach(q=>{q.tg=G.find(g=>g.tk&&g.f.id==q.z.tanker)||null});
  G.forEach(g=>{const f=g.f,A=posOf(plan,f.base),L=posOf(plan,f.land);
   if(!g.tk){const T=g.T,zs=ids=>ids.map(Zb).filter(Boolean),oz=zs(f.out||[]).sort((a,b)=>dist(A,a.pos)-dist(A,b.pos)),bz=zs(f.back||[]).sort((a,b)=>dist(T,a.pos)-dist(T,b.pos));
    oz.forEach(q=>{g.wps.push({pos:q.pos,k:"zone",zr:q});if(q.tg)q.exp.add(f.id)});
    if(f.prof=="lo"){const last=g.wps.length?g.wps[g.wps.length-1].pos:A,d=dist(last,T);g.wps.push({pos:along(last,T,d>LIN*1.15?d-LIN:0),k:"ing"})}
    g.wps.push({pos:T,k:"tgt"});
    if(f.prof=="lo"){const nx=bz.length?bz[0].pos:L,d=dist(T,nx);g.wps.push({pos:along(T,nx,Math.min(LOUT,d)),k:"egr"})}
    bz.forEach(q=>{g.wps.push({pos:q.pos,k:"zone",zr:q});if(q.tg)q.exp.add(f.id)})}
   else Z.filter(q=>q.tg==g).sort((a,b)=>((a.z.leg=="back")-(b.z.leg=="back"))||(a.z.km-b.z.km)).forEach(q=>g.wps.push({pos:q.pos,k:"zone",zr:q}));
   g.wps.push({pos:L,k:"land"});
   g.ac.forEach(a=>events.push({t:g.t0+a.j*30,g:g.i,a:a.j,k:"to",s:"décolle "+de(plan,f.base)}));
   if(g.tk&&!Z.some(q=>q.tg==g))warn.push("Le ravitailleur « "+label(g)+" » n’est affecté à aucune zone : il ne sert à rien.");
   if(f.base=="cdg"&&!g.spec.carrier)warn.push(label(g)+" ne peut pas décoller du porte-avions (seuls le Rafale M et le Rafale « nounou » le peuvent).");
   if(f.land=="cdg"&&!g.spec.carrier)warn.push(label(g)+" ne peut pas se poser sur le porte-avions.");
   if(!g.tk)g.ac.forEach(a=>{const c=checks(f.type,f.loads[a.j]||f.loads[0]);c.w.forEach(x=>warn.push(a.name+" ("+bname(plan,f.base)+") : "+x+"."))})});
  const hz=(ha,hf)=>4.12*(Math.sqrt(ha)+Math.sqrt(hf*.3048)),SAFE=Math.round(hz(20,26000)/10)*10;
  Z.forEach(q=>{if(!q.tg)return;G.forEach(g=>{if(g.tk||!((g.f.out||[]).includes(q.id)||(g.f.back||[]).includes(q.id))||!g.T)return;const d=dist(q.pos,g.T);if(d<SAFE){const m="La zone "+q.name+" est à "+Math.round(d)+" km de l’objectif : un ravitailleur à 26 000 ft y serait vu par les radars (portée d’environ "+SAFE+" km). Éloigne-la.";if(!warn.includes(m))warn.push(m)}})});
  G.forEach(g=>{if(g.tk||g.f.prof!="lo"||!g.T)return;(g.f.out||[]).forEach(id=>{const q=Zb(id);if(q&&dist(q.pos,g.T)<LIN)warn.push("La zone "+q.name+" est dans la phase basse altitude de "+label(g)+" (à moins de "+LIN+" km de l’objectif) : impossible de ravitailler à très basse altitude.")});(g.f.back||[]).forEach(id=>{const q=Zb(id);if(q&&dist(q.pos,g.T)<LOUT)warn.push("La zone "+q.name+" est dans la phase basse altitude de "+label(g)+" (à moins de "+LOUT+" km de l’objectif).")})});
  function label(g){return(g.mr||g.f.n<2?"":g.f.n+" × ")+g.b.n+(g.tk&&!g.mr?" (nounou)":"")}
  const Zl=q=>q.name,E=(t,g,a,k,s)=>events.push({t,g:g.i,a,k,s});
  const rate=(g,a,v)=>g.mr?6000:v*a.kb*(g.low?KLO:1);
  const burn=(g,r)=>g.ac.forEach(a=>{if(a.lost){a.b=0;return}const x=typeof r=="function"?r(a):r;a.fuel=Math.max(0,a.fuel-x*DT/3600);a.b=x});
  const setAlt=(g,t)=>{const s=g.mr?450:1000;g.alt=Math.max(0,g.alt+Math.max(-s,Math.min(s,t-g.alt)))};
  const orbit=(g,ts)=>{g.pos=dest(g.c,(VORB/ORB)*(ts/3600)+g.i,ORB)};
  const reserve=(T,q)=>T.spec.res+dist(q.pos,posOf(plan,T.f.land))/T.b.v*(T.mr?6000:T.ac[0].kb*T.b.v);
  const moving=g=>g.ph==2||g.ph==1;
  function arrive(g,wp,ts){
   if(wp.k=="zone"){const q=wp.zr;g.c=q.pos;
    if(g.tk){g.ph=8;q.on=true;q.tArr=ts;E(ts,g,0,"st","arrive en zone "+Zl(q)+" et se met en orbite")}
    else{g.ph=3;g.zr=q;g.tH=ts;q.queue.push(g);E(ts,g,-1,"hl","en zone "+Zl(q)+" : attend le ravitailleur")}}
   else if(wp.k=="ing"){g.low=true;g.wi++;E(ts,g,-1,"lo","descend à très basse altitude pour la pénétration")}
   else if(wp.k=="egr"){g.low=false;g.wi++;E(ts,g,-1,"hi","remonte en altitude")}
   else if(wp.k=="tgt"){g.c=wp.pos;
    if(g.f.prof=="cap"){g.ph=7;g.tEnd=ts+g.f.loi*60;E(ts,g,-1,"cp","arrive sur zone : patrouille de "+g.f.loi+" min")}
    else{g.ph=6;g.tEnd=ts+STRK;E(ts,g,-1,"st","arrive sur l’objectif : "+MS_TGT[g.f.target][1]);
     g.ac.forEach(a=>{if(a.lost)return;a.fuel=Math.max(0,a.fuel-COMB);let d=[];for(const k of["aasm","gbu","exo"])if(a.w[k]>0){a.wm-=a.w[k]*MS_W[k].m;d.push(a.w[k]+" × "+MS_W[k].n.replace(" *",""));a.w[k]=0}
      a.kb=a.k0+.05*a.wm/1000;if(d.length)E(ts+a.j*10,g,a.j,"dr",a.name+" : largage de "+d.join(" et "))})}}
   else if(wp.k=="land"){g.ph=9;g.spd=0;g.alt=0;g.ac.forEach(a=>{if(!a.lost)E(ts+a.j*40,g,a.j,"ld","se pose "+vers(plan,g.f.land)+" avec "+Math.round(a.fuel).toLocaleString("fr-FR")+" kg")})}}
  function finish(g,q,ts){q.serving=null;q.done.add(g.f.id);g.zr=null;g.wi++;g.ph=2;g.ac.forEach(a=>{a.fed=0;a.fedEv=0});E(ts,g,-1,"rf","ravitaillement terminé : repart");if(q.tg.f.escort){g.form=q.tg;q.tg.form=g}}
  function step(g,ts){
   g.ac.forEach(a=>{a.b=0});
   if(ts<g.t0){g.ph=0;return}
   if(g.ph==0){g.ph=1;g.tto=ts+(g.ac.length-1)*30+120}
   if(g.ph==9)return;
   if(g.ph==1){g.spd=300;setAlt(g,3000);burn(g,g.mr?6000:3000);if(ts>=g.tto)g.ph=2;return}
   if(g.ph==2){const wp=g.wps[g.wi];if(!wp){g.ph=9;return}
    let v=g.low?g.b.vl:g.b.v;
    if(g.form){const p=g.form;if(p.form===g&&moving(p)&&dist(g.pos,p.pos)<40)v=Math.min(v,p.b.v);else g.form=null}
    const d=dist(g.pos,wp.pos);
    if(!g.tk&&!g.sc&&g.T&&g.ac.some(a=>(a.w.scalp||0)>0)&&dist(g.pos,g.T)<=STAND&&g.wps.slice(g.wi).some(w=>w.k=="tgt")){g.sc=true;let n=0;g.ac.forEach(a=>{n+=a.w.scalp||0;a.wm-=(a.w.scalp||0)*MS_W.scalp.m;a.w.scalp=0;a.kb=a.k0+.05*a.wm/1000});E(ts,g,-1,"sc","tir de "+n+" SCALP-EG à "+Math.round(dist(g.pos,g.T))+" km de l’objectif");if(!g.ac.some(a=>["aasm","gbu","exo"].some(k=>(a.w[k]||0)>0))){const ti=g.wps.findIndex((w,ix)=>ix>=g.wi&&w.k=="tgt");if(ti>=0){g.wps.splice(g.wi,ti-g.wi+1);E(ts,g,-1,"hi","demi-tour : plus rien à larguer, retour sans survoler l’objectif")}}}
    burn(g,a=>rate(g,a,v));g.spd=v;
    const alt=wp.k=="land"&&d<110?0:g.low?500:g.mr?30000:35000;setAlt(g,alt);
    const s=v*DT/3600;if(s>=d){g.pos=wp.pos.slice();arrive(g,wp,ts)}else g.pos=dest(g.pos,brg(g.pos,wp.pos),s);return}
   if(g.ph==3){const q=g.zr;g.spd=VORB;orbit(g,ts);burn(g,g.mr?6000:HOLD);setAlt(g,25000);
    if(!q.tg||(!q.on&&ts-g.tH>2700)){q.queue=q.queue.filter(x=>x!==g);q.done.add(g.f.id);g.wi++;g.ph=2;E(ts,g,-1,"wn","pas de ravitailleur en zone "+Zl(q)+" : poursuit sans ravitaillement")}
    else if(q.on&&!q.serving&&q.queue[0]===g){q.serving=g;q.queue.shift();g.ph=4;{const T=q.tg,av0=Math.max(0,T.ac[0].fuel-reserve(T,q)),av=Math.max(0,av0-(T.mr?6000:HOLD)*(av0/(T.spec.flow*T.spec.pods))/60),L=g.ac.filter(a=>!a.lost).map(a=>({a,n:Math.max(0,a.cap-a.fuel)})).sort((x,y)=>x.n-y.n);let rest=av,left=L.length;L.forEach(o=>{const give=Math.min(o.n,rest/left);o.a.give=give;rest-=give;left--});if(av<L.reduce((s,o)=>s+o.n,0))E(ts,g,-1,"wn","le ravitailleur ne peut pas tout donner : "+Math.round(av).toLocaleString("fr-FR")+" kg à partager équitablement entre "+L.length+" avion"+(L.length>1?"s":""))}E(ts,g,-1,"rf","début du ravitaillement ("+label(q.tg)+")")}return}
   if(g.ph==4){const q=g.zr,T=q.tg,ta=T.ac[0];g.spd=VREF;orbit(g,ts);burn(g,a=>VREF*a.kb);setAlt(g,25000);
    const P=T.spec.pods,fl=T.spec.flow*DT/60;let avail=Math.max(0,ta.fuel-reserve(T,q)),used=0;
    for(const a of g.ac){if(used>=P)break;if(a.fedEv||a.lost)continue;const need=a.give!=null?Math.min(a.give,a.cap-a.fuel):a.cap-a.fuel;if(need<=1){a.fedEv=1;continue}const x=Math.min(need,fl,avail);if(x<=.5)break;a.fuel+=x;if(a.give!=null)a.give-=x;ta.fuel-=x;avail-=x;used++;a.fed=(a.fed||0)+x;
      if((a.give!=null?Math.min(a.give,a.cap-a.fuel):a.cap-a.fuel)<=1){a.fedEv=1;E(ts,g,a.j,"rf",a.name+(a.fuel>=a.cap-5?" : plein fait, +":" : reçoit +")+Math.round(a.fed).toLocaleString("fr-FR")+" kg")}}
    const full=g.ac.every(a=>a.fedEv||a.lost);
    if(full||avail<=.5){g.ac.forEach(a=>{a.give=null});if(!full)E(ts,T,0,"wn","le ravitailleur n’a plus de carburant à donner (réserve pour rentrer)");finish(g,q,ts)}return}
   if(g.ph==6||g.ph==7){g.spd=VORB;orbit(g,ts);burn(g,HOLD);setAlt(g,g.ph==6?(g.low?500:30000):25000);if(ts>=g.tEnd){g.wi++;g.ph=2;E(ts,g,-1,"hi","quitte l’objectif")}return}
   if(g.ph==8){const q=g.wps[g.wi].zr;g.spd=VORB;orbit(g,ts);burn(g,g.mr?6000:HOLD);setAlt(g,26000);
    const all=[...q.exp].every(id=>q.done.has(id));
    const need=g.spec.res+dist(q.pos,posOf(plan,g.f.land))/g.b.v*(g.mr?6000:g.ac[0].kb*g.b.v),low=g.ac[0].fuel<=need+1500&&!q.serving;
    const done=all&&!q.serving&&!q.queue.length&&ts-q.tArr>300;if(done&&q.doneT==null)q.doneT=ts;const nz=g.wps[g.wi+1],wait=nz&&nz.zr&&nz.zr.z.wait?nz.zr.z.wait:0;
    if((done&&ts>=q.doneT+wait)||ts-q.tArr>10*3600||low){if(low&&!all)E(ts,g,0,"wn","doit rentrer : il ne lui reste que le carburant du retour");if(!all)E(ts,g,0,"wn","quitte la zone "+Zl(q)+" sans avoir ravitaillé tous les avions attendus (trop tard : ils sont arrivés après son départ, ou jamais)");q.on=false;g.wi++;g.ph=2;E(ts,g,0,"st","quitte la zone "+Zl(q))}}}
  const order=[...G].sort((a,b)=>(b.tk-a.tk)),fr=G.map(()=>({lon:[],lat:[],alt:[],spd:[],ph:[]})),AC=[];G.forEach(g=>g.ac.forEach(a=>{AC.push({g:g.i,j:a.j,name:a.name,cap:a.cap,a,fuel:[],burn:[],wm:[],lostAt:-1})}));
  let ts=0,N=0;
  for(;ts<=TMAX;ts+=DT,N++){
   order.forEach(g=>step(g,ts));
   G.forEach(g=>{const o=fr[g.i];o.lon.push(g.pos[0]);o.lat.push(g.pos[1]);o.alt.push(g.alt);o.spd.push(g.spd);o.ph.push(g.ph==2&&g.low?5:g.ph)});
   AC.forEach(x=>{x.fuel.push(x.a.fuel);x.burn.push(x.a.b||0);x.wm.push(x.a.wm);const g=G[x.g];
    if(x.a.fuel<=0&&!x.a.lost&&g.ph!=0&&g.ph!=9){x.a.lost=true;x.lostAt=ts;E(ts,g,x.a.j,"wn",x.name+" : panne sèche, l’avion est perdu")}
    if(!g.tk&&!x.a.low1&&x.a.fuel<1000&&g.ph!=0&&g.ph!=9){x.a.low1=true;E(ts,g,x.a.j,"wn",x.name+" : carburant sous la réserve de 1 000 kg")}});
   G.forEach(g=>{if(g.ph!=9&&g.ac.length&&g.ac.every(a=>a.lost)){g.ph=9;g.spd=0}});
   if(G.length&&G.every(g=>g.ph==9)){N++;break}}
  if(G.length&&!G.every(g=>g.ph==9))warn.push("Au moins un avion ne se pose pas en 22 h de simulation.");
  events.sort((a,b)=>a.t-b.t);
  return{DT,N,tmin,groups:G.map(g=>({i:g.i,id:g.f.id,label:label(g),col:g.spec.col,spec:g.spec,b:g.b,tk:g.tk,mr:g.mr,f:g.f,fr:fr[g.i],t0:g.t0,n:g.ac.length,wps:g.wps})),ac:AC.map(x=>({g:x.g,j:x.j,name:x.name,cap:x.cap,fuel:x.fuel,burn:x.burn,wm:x.wm,lostAt:x.lostAt,empty:x.a.empty,w0:x.a.w0,w1:x.a.w})),events,zones:Z.map(q=>({id:q.id,name:q.name,pos:q.pos,tg:q.tg?q.tg.i:-1})),warn,tEnd:(N-1)*DT}}
 /* ETA analytique pour caler les ravitailleurs (minutes de décollage conseillées) */
 const zoneOrder=(plan,id)=>plan.zones.filter(z=>z.tanker==id&&zonePos(plan,z)).sort((a,b)=>((a.leg=="back")-(b.leg=="back"))||(a.km-b.km));
 function autoT0(plan){const o={};plan.flights.filter(f=>MS_AC[f.type].k=="t").forEach(t=>{const zs=zoneOrder(plan,t.id);if(!zs.length)return;const z=zs[0],p=zonePos(plan,z),tb=base(t.type);let best=1e9;
   plan.flights.filter(f=>MS_AC[f.type].k=="f"&&((f.out||[]).includes(z.id)||(f.back||[]).includes(z.id))).forEach(f=>{const A=posOf(plan,f.base),T=MS_TGT[f.target].slice(2,4),b=base(f.type);let d=0,cur=A;const pts=[];
    const isOut=(f.out||[]).includes(z.id);if(isOut){d=dist(A,p)}else{const oz=(f.out||[]).map(id=>plan.zones.find(q=>q.id==id)).filter(Boolean).map(q=>zonePos(plan,q));pts.push(...oz);pts.push(T);pts.push(p);d=0;pts.forEach(x=>{d+=dist(cur,x);cur=x})}
    const eta=f.t0*60+240+d/b.v*3600+600*(isOut?0:(f.out||[]).length+1);best=Math.min(best,eta)});
   if(best<1e9)o[t.id]=Math.round((best-600-dist(posOf(plan,t.base),p)/tb.v*3600-240)/60/5)*5});return o}
 /* horizon radioélectrique : un radar à ha mètres voit un avion à hf pieds jusqu’à 4,12 × (√ha + √h) km */
 const horizon=(ha,hf)=>4.12*(Math.sqrt(ha)+Math.sqrt(hf*.3048));
 return{LIN,LOUT,zoneOrder,horizon,sim,checks,capOf,wmass,dist,brg,dest,along,gcpts,posOf,bname,de,vers,zonePos,legLen,autoT0,DT,base}
})();
