/* ===== Page : Simulateur de mission ===== (moteur : features/mission-engine.js, données : data/mission-data.js) */
SE("mssee",["{rafale|Rafale}","{mirage|Mirage 2000}","{a330mrtt|A330 MRTT}","{rayon|Rayon d’action}","{bases|Bases et porte-avions}","{transport|Transport et ravitailleurs}"]);
window.msBoot=()=>{if(window.msBoot.d)return;window.msBoot.d=1;
 const $=id=>document.getElementById(id),clone=o=>JSON.parse(JSON.stringify(o)),R=Math.PI/180;
 const fm=(n,d)=>(+n).toLocaleString("fr-FR",{maximumFractionDigits:d||0});
 const hm=s=>{s=Math.max(0,Math.round(s));return"H+"+Math.floor(s/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0")};
 const hms=s=>{s=Math.max(0,Math.round(s));return"H+"+Math.floor(s/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
 const WP=(lo,la)=>{const p=la*R;return[500+lo*(2.71381873-.413749749*p*p-.0372533282*p**4),260.02432747-179.73260463*p-4.37599424*p**3+5.51023973*p**5]};
 let uid=20;const nid=p=>p+(++uid);
 const kind=f=>MS_AC[f.type].k;
 const defLoad=ty=>ty=="m2000"?{t2:2,t12:0,w:{gbu:2,micair:2},pod:0}:ty=="nounou"?{t2:3,t12:0,w:{},pod:0}:{t2:3,t12:0,w:{aasm:4,micaem:2},pod:0};
 /* ---------- scénarios ---------- */
 const L3=w=>({t2:3,t12:0,w,pod:0}),F=(o)=>Object.assign({out:[],back:[],escort:0,loi:30,prof:"hi",target:0,n:1,loads:[],t0:0},o);
 const SCEN=[
  {n:"Serval, 13 janvier 2013 (approximatif)",plan:()=>({carrier:{on:0,pos:0},zones:[{id:"z1",name:"Z1",ref:"f1",leg:"out",km:1800,tanker:"t1"},{id:"z2",name:"Z2",ref:"f1",leg:"back",km:900,tanker:"t2"}],
   flights:[F({id:"f1",type:"rafale",n:4,base:0,land:11,target:0,out:["z1"],back:["z2"],loads:[0,1,2,3].map(()=>L3({aasm:4,micaem:2}))}),F({id:"t1",type:"mrtt",base:2,land:2}),F({id:"t2",type:"mrtt",base:2,land:11})]})},
  {n:"Frappe interarmées : trois bases et le porte-avions",plan:()=>({carrier:{on:1,pos:0},zones:[{id:"z1",name:"Z1",ref:"f1",leg:"out",km:1100,tanker:"t1"},{id:"z2",name:"Z2",ref:"f2",leg:"out",km:120,tanker:"n1"}],
   flights:[F({id:"f1",type:"rafale",n:2,base:8,land:8,target:6,out:["z1"],loads:[0,1].map(()=>L3({aasm:4,micaem:2}))}),
    F({id:"f2",type:"rafaleM",n:2,base:"cdg",land:"cdg",target:6,prof:"hi",out:["z2"],loads:[0,1].map(()=>({t2:2,t12:0,w:{scalp:1,aasm:2,micaem:2},pod:1}))}),
    F({id:"f3",type:"m2000",n:2,base:7,land:7,target:6,loads:[0,1].map(()=>({t2:2,t12:0,w:{gbu:2,micair:2},pod:0}))}),
    F({id:"t1",type:"mrtt",base:8,land:8}),F({id:"n1",type:"nounou",base:"cdg",land:"cdg",escort:1,loads:[{t2:3,t12:0,w:{},pod:0}]})]})},
  {n:"Escorte en formation : le ravitailleur vole avec les Mirage",plan:()=>({carrier:{on:0,pos:0},zones:[{id:"z1",name:"Z1",ref:"f1",leg:"out",km:450,tanker:"t1"},{id:"z2",name:"Z2",ref:"f1",leg:"out",km:1300,tanker:"t1"},{id:"z3",name:"Z3",ref:"f1",leg:"back",km:1000,tanker:"t2"}],
   flights:[F({id:"f1",type:"m2000",n:4,base:2,land:2,target:4,out:["z1","z2"],back:["z3"],loads:[0,1,2,3].map(()=>({t2:2,t12:0,w:{gbu:2,micair:2},pod:0}))}),F({id:"t1",type:"mrtt",base:2,land:2,escort:1}),F({id:"t2",type:"mrtt",base:2,land:2})]})},
  {n:"Raid profond sur Moscou (hypothétique) : ravitaillement auto",auto:1,plan:()=>({carrier:{on:0,pos:0},zones:[],flights:[F({id:"f1",type:"rafale",n:4,base:bi("sd"),land:bi("sd"),target:ti("mow"),loads:[0,1,2,3].map(()=>({t2:2,t12:0,w:{scalp:2,micaem:2},pod:1}))})]})},
  {n:"Raid transocéanique « Black Buck » transposé : Ascension → Malouines",auto:1,plan:()=>({carrier:{on:0,pos:0},zones:[],flights:[F({id:"f1",type:"rafale",n:2,base:bi("asc"),land:bi("asc"),target:ti("sta"),loads:[0,1].map(()=>L3({aasm:4,micair:2}))})]})},
  {n:"Pénétration à très basse altitude vers Kidal : ravitaillement auto",auto:1,plan:()=>({carrier:{on:0,pos:0},zones:[],flights:[F({id:"f1",type:"rafale",n:4,base:bi("sd"),land:bi("sd"),target:ti("kid"),prof:"lo",loads:[0,1,2,3].map(()=>L3({aasm:4,micaem:2}))})]})},
  {n:"Patrouille aérienne de longue durée",plan:()=>({carrier:{on:0,pos:0},zones:[{id:"z1",name:"Z1",ref:"f1",leg:"back",km:480,tanker:"t1"}],
   flights:[F({id:"f1",type:"rafale",n:2,base:2,land:2,target:3,prof:"cap",loi:90,back:["z1"],loads:[0,1].map(()=>({t2:2,t12:0,w:{meteor:2,micaem:2,micair:2},pod:0}))}),F({id:"t1",type:"mrtt",base:2,land:2})]})}];
 let jLast=null,plan=null,res=null,ts=0,playing=false,speed=10,raf=0,lastNow=0,hudT=0,tabL="v",tabR="a",selAc={},openF={},preAll={},follow=false,view={routes:1,trails:1,labels:1,radar:1,bases:1};
 const bi=id=>MS_BAS.findIndex(b=>b[0]==id),ti=id=>MS_TGT.findIndex(b=>b[0]==id),defBase=ty=>{const sp=MS_AC[ty];return sp.carrier&&plan.carrier.on?"cdg":ty=="mrtt"?bi("ist"):ty=="m2000"?bi("nan"):sp.carrier?bi("lan"):bi("sd")};
 const cs=f=>{const s=plan.flights.filter(x=>kind(x)==kind(f));return(kind(f)=="f"?"C":"T")+(s.indexOf(f)+1)};
 const flabel=f=>{const sp=MS_AC[f.type];return sp.k=="t"?sp.n:(f.n>1?f.n+" × ":"")+sp.n};
 const baseName=b=>b=="cdg"?"Porte-avions Charles de Gaulle":MS_BAS[b][1];
 /* ---------- panneau de gauche ---------- */
 const sel=(opts,v,a)=>"<select "+a+">"+opts.map(o=>"<option value=\""+o[0]+"\""+(String(o[0])==String(v)?" selected":"")+">"+o[1]+"</option>").join("")+"</select>";
 const baseOpts=sp=>MS_BAS.map((b,i)=>[i,b[1]]).concat(plan.carrier.on&&sp.carrier?[["cdg","Porte-avions Charles de Gaulle"]]:[]);
 function armHTML(f,i){const sp=MS_AC[f.type],b=MSE.base(f.type),a=Math.min(selAc[f.id]||0,f.loads.length-1),ld=f.loads[a],ck=MSE.checks(f.type,ld),nn=f.type=="nounou";
  const row=(nm,key,v,max,w)=>"<tr><td>"+nm+"</td><td><button data-act=\"stp\" data-i=\""+i+"\" data-a=\""+a+"\" data-w=\""+key+"\" data-d=\"-1\">−</button></td><td><b>"+v+"</b></td><td><button data-act=\"stp\" data-i=\""+i+"\" data-a=\""+a+"\" data-w=\""+key+"\" data-d=\"1\">+</button></td></tr>";
  let h="<div class=\"msw\"><div class=\"chips\">"+f.loads.map((_,j)=>"<button data-act=\"selac\" data-i=\""+i+"\" data-a=\""+j+"\""+(j==a?" class=\"on\"":"")+">Avion "+(j+1)+"</button>").join("")+"</div><div class=\"mspre\">"+(MS_PRE[f.type]||[]).map((q,pi)=>"<button data-act=\"pre\" data-i=\""+i+"\" data-a=\""+a+"\" data-p=\""+pi+"\">"+q[0]+"</button>").join("")+"</div>"+(f.loads.length>1?"<label class=\"mscb\"><input type=\"checkbox\" data-pa=\""+i+"\""+(preAll[f.id]!==false?" checked":"")+"> modifier tous les avions du vol en même temps"+"</label>":"")+"<table>";
  h+=row("Réservoir de 2 000 L (+1 600 kg de carburant)","t2",ld.t2||0);
  if(b.max.t12)h+=row("Réservoir ventral de 1 250 L * (+1 000 kg)","t12",ld.t12||0);
  if(!nn){(sp.allow||Object.keys(MS_W)).forEach(k=>{h+=row(MS_W[k].n+" · "+MS_W[k].m+" kg",k,(ld.w&&ld.w[k])||0)});h+=row(MS_POD.n+" · "+MS_POD.m+" kg","pod",ld.pod||0)}
  h+="</table><div class=\"mssm\">Masse au décollage : <b class=\""+(ck.to>b.mtow?"bad":"ok")+"\">"+fm(ck.to/1000,1)+" t</b> sur "+fm(b.mtow/1000,1)+" t · carburant "+fm(ck.cap/1000,1)+" t · charge externe "+fm(ck.ext/1000,1)+" t sur "+fm(b.ext/1000,1)+" t · "+ck.n+"/"+b.stn+" emplacements"+(ck.w.length?"<br><span class=\"bad\">"+ck.w.join(" ; ")+"</span>":"")+"</div>";
  if(f.loads.length>1)h+="<button data-act=\"copy\" data-i=\""+i+"\" data-a=\""+a+"\" style=\"margin-top:6px\">Copier l’avion "+(a+1)+" sur tous les autres</button>";
  return h+"</div>"}
 function cardF(f,i){const sp=MS_AC[f.type],tk=sp.k=="t",c=sp.col,ty=Object.keys(MS_AC).filter(k=>MS_AC[k].k==sp.k).map(k=>[k,MS_AC[k].full]);
  const zl=(key)=>plan.zones.length?plan.zones.map(z=>"<label><input type=\"checkbox\" data-f=\""+i+"\" data-k=\""+key+"\" data-z=\""+z.id+"\""+((f[key]||[]).includes(z.id)?" checked":"")+">"+z.name+"</label>").join(""):"<span style=\"color:var(--mut)\">aucune zone (onglet Zones)</span>";
  let h="<details class=\"msf\" data-i=\""+i+"\""+(openF[f.id]?" open":"")+"><summary><i style=\"background:"+c+"\"></i><b>"+cs(f)+"</b> "+flabel(f)+"<em>"+hm(f.t0*60)+"</em><button class=\"msx\" data-act=\"delf\" data-i=\""+i+"\" title=\"Supprimer ce vol\">×</button></summary><div class=\"msfb\">";
  h+="<label>Appareil"+sel(ty,f.type,"data-f=\""+i+"\" data-k=\"type\"")+"</label>";
  if(!tk)h+="<label>Nombre d’avions"+sel([1,2,3,4].map(n=>[n,n]),f.n,"data-f=\""+i+"\" data-k=\"n\"")+"</label>";
  h+="<label>Décollage de"+sel(baseOpts(sp),f.base,"data-f=\""+i+"\" data-k=\"base\"")+"</label><label>Atterrissage à"+sel(baseOpts(sp),f.land,"data-f=\""+i+"\" data-k=\"land\"")+"</label>";
  h+="<label>Décollage (min)<input type=\"number\" min=\"0\" max=\"600\" step=\"5\" value=\""+f.t0+"\" data-f=\""+i+"\" data-k=\"t0\"></label>";
  if(!tk){h+="<label>Objectif"+sel(MS_TGT.map((t,j)=>[j,t[1]]),f.target,"data-f=\""+i+"\" data-k=\"target\"")+"</label><label>Profil"+sel([["hi","Frappe en haute altitude"],["lo","Pénétration basse altitude"],["cap","Patrouille sur zone"]],f.prof,"data-f=\""+i+"\" data-k=\"prof\"")+"</label>";
   if(f.prof=="cap")h+="<label>Attente (min)<input type=\"number\" min=\"5\" max=\"240\" step=\"5\" value=\""+f.loi+"\" data-f=\""+i+"\" data-k=\"loi\"></label>";
   h+="<label>Ravitaille à l’aller<span class=\"msck\">"+zl("out")+"</span></label><label>Ravitaille au retour<span class=\"msck\">"+zl("back")+"</span></label>"}
  else{h+="<label class=\"mscb\"><input type=\"checkbox\" data-f=\""+i+"\" data-k=\"escort\""+(f.escort?" checked":"")+"> Escorte : accompagne les avions ravitaillés jusqu’à la zone suivante</label>";
   const zs=plan.zones.filter(z=>z.tanker==f.id);h+="<label>Zones servies<span>"+(zs.length?zs.map(z=>z.name).join(", "):"<span style=\"color:#ff7a7a\">aucune (onglet Zones)</span>")+"</span></label>"}
  if(!(tk&&!sp.base))h+="<div><b style=\"font-size:.8rem\">Armement"+(f.n>1&&!tk?" (avion par avion)":"")+"</b>"+armHTML(f,i)+"</div>";
  return h+"</div></details>"}
 function paneV(){return"<div class=\"chips\">"+[["rafale","Rafale"],["rafaleM","Rafale M"],["m2000","Mirage 2000D"],["mrtt","MRTT"],["nounou","Nounou"]].map(x=>"<button data-act=\"add\" data-ty=\""+x[0]+"\">+ "+x[1]+"</button>").join("")+"</div><div style=\"margin-top:8px\">"+plan.flights.map(cardF).join("")+"</div>"}
 function paneZ(){const fs=plan.flights.filter(f=>kind(f)=="f"),ts=plan.flights.filter(f=>kind(f)=="t");
  let h="<div class=\"chips\"><button data-act=\"addz\">+ Zone de ravitaillement</button></div><p style=\"color:var(--mut);font-size:.77rem;margin:7px 0\">Une zone est un point d’orbite du ravitailleur, placé sur l’aller ou le retour d’un vol de chasse. Les avions concernés doivent la cocher dans leur fiche, à l’aller ou au retour. Garde-la à plus de 400 km de l’objectif : plus près, le ravitailleur est vu par les radars.</p>";
  plan.zones.forEach((z,i)=>{const rf=plan.flights.find(f=>f.id==z.ref),mx=rf?Math.round(MSE.legLen(plan,rf,z.leg)):0;
   h+="<div class=\"mszn\"><label>Nom<input type=\"text\" value=\""+z.name+"\" data-zi=\""+i+"\" data-zk=\"name\"></label><label>Sur le trajet de"+sel(fs.map(f=>[f.id,cs(f)+" · "+flabel(f)]),z.ref,"data-zi=\""+i+"\" data-zk=\"ref\"")+"</label><label>Étape"+sel([["out","Aller (base → objectif)"],["back","Retour (objectif → base)"]],z.leg,"data-zi=\""+i+"\" data-zk=\"leg\"")+"</label><label>À <b>"+fm(z.km)+"</b> km<input type=\"range\" min=\"0\" max=\""+mx+"\" step=\"10\" value=\""+z.km+"\" data-zi=\""+i+"\" data-zk=\"km\"></label><label>Ravitailleur"+sel([["","— aucun —"]].concat(ts.map(f=>[f.id,cs(f)+" · "+MS_AC[f.type].n])),z.tanker||"","data-zi=\""+i+"\" data-zk=\"tanker\"")+"</label><button data-act=\"delz\" data-i=\""+i+"\">Supprimer cette zone</button></div>"});
  return h}
 function paneC(){return"<div class=\"mszn\"><label>Porte-avions<span class=\"msck\"><label><input type=\"checkbox\" data-cv=\"on\""+(plan.carrier.on?" checked":"")+"> Charles de Gaulle dans la zone</label></span></label><label>Position"+sel(MS_CDG.map((c,i)=>[i,c[0]]),plan.carrier.pos,"data-cv=\"pos\"")+"</label><span style=\"color:var(--mut);font-size:.76rem\">Seuls le Rafale M et le Rafale « nounou » décollent du porte-avions. Il reste immobile (position arrondie).</span></div><div class=\"mszn\"><label>Affichage<span class=\"msck\"><label><input type=\"checkbox\" data-vw=\"routes\""+(view.routes?" checked":"")+"> trajets prévus</label><label><input type=\"checkbox\" data-vw=\"trails\""+(view.trails?" checked":"")+"> trajets effectués</label><label><input type=\"checkbox\" data-vw=\"labels\""+(view.labels?" checked":"")+"> noms</label><label><input type=\"checkbox\" data-vw=\"bases\""+(view.bases?" checked":"")+"> toutes les bases utilisables</label><label><input type=\"checkbox\" data-vw=\"radar\""+(view.radar?" checked":"")+"> portée des radars à l’objectif"+"</label></span></label></div>"}
 function renderLeft(){const p=$("mslp"),sc=p.scrollTop;p.innerHTML="<div id=\"mswr\">"+(res&&res.warn.length?res.warn.map(w=>"<div class=\"mswarn\">⚠ "+w+"</div>").join(""):"")+"</div>"+(tabL=="v"?paneV():tabL=="z"?paneZ():paneC());p.scrollTop=sc}
 /* ---------- modifications du plan ---------- */
 function fixPlan(){const ids=new Set(plan.flights.map(f=>f.id));plan.zones=plan.zones.filter(z=>ids.has(z.ref));plan.zones.forEach(z=>{if(z.tanker&&!ids.has(z.tanker))z.tanker=null;const rf=plan.flights.find(f=>f.id==z.ref);if(rf)z.km=Math.min(z.km,Math.round(MSE.legLen(plan,rf,z.leg)))});
  const zi=new Set(plan.zones.map(z=>z.id));plan.flights.forEach(f=>{f.out=(f.out||[]).filter(x=>zi.has(x));f.back=(f.back||[]).filter(x=>zi.has(x));const sp=MS_AC[f.type];if(!plan.carrier.on||!sp.carrier){if(f.base=="cdg")f.base=0;if(f.land=="cdg")f.land=0}
   const need=sp.k=="t"&&!sp.base?0:f.n;while(f.loads.length<need)f.loads.push(clone(f.loads[0]||defLoad(f.type)));f.loads.length=Math.max(need,sp.k=="t"&&!sp.base?0:1)})}
 function normT0(){if(!plan.flights.length)return;const m=Math.min(...plan.flights.map(f=>f.t0));plan.flights.forEach(f=>{f.t0=Math.round(f.t0-m)})}
 function newFlight(ty){const k=MS_AC[ty].k,f=F({id:nid(k),type:ty,n:k=="f"?2:1,base:0,land:0,target:0}),b0=defBase(ty);f.base=b0;f.land=b0;{const lf=[...plan.flights].reverse().find(x=>kind(x)=="f");if(k=="f"&&lf)f.target=lf.target}f.loads=MS_AC[ty].base||k=="f"?Array.from({length:f.n},()=>clone(defLoad(ty))):[];return f}
 function act(b){const d=b.dataset,i=+d.i;
  if(d.act=="add"){plan.flights.push(newFlight(d.ty))}
  else if(d.act=="addz"){const f=plan.flights.find(f=>kind(f)=="f");if(!f)return;plan.zones.push({id:nid("z"),name:"Z"+(plan.zones.length+1),ref:f.id,leg:"out",km:300,tanker:(plan.flights.find(f=>kind(f)=="t")||{}).id||null})}
  else if(d.act=="delf"){plan.flights.splice(i,1);fixPlan()}else if(d.act=="delz"){plan.zones.splice(i,1);fixPlan()}
  else if(d.act=="selac"){selAc[plan.flights[i].id]=+d.a}
  else if(d.act=="pre"){const f=plan.flights[i],q=MS_PRE[f.type][+d.p][1],tg=preAll[f.id]!==false?f.loads.map((_,j)=>j):[+d.a];tg.forEach(j=>{f.loads[j]={t2:q.t2||0,t12:q.t12||0,w:clone(q.w||{}),pod:q.pod||0}})}
  else if(d.act=="copy"){const f=plan.flights[i];f.loads=f.loads.map(()=>clone(f.loads[+d.a]))}
  else if(d.act=="stp"){const f=plan.flights[i],ld=f.loads[+d.a],k=d.w,dl=+d.d,sp=MS_AC[f.type],b2=MSE.base(f.type);
   if(k=="t2")ld.t2=Math.max(0,Math.min(b2.max.t2,(ld.t2||0)+dl));else if(k=="t12")ld.t12=Math.max(0,Math.min(1,(ld.t12||0)+dl));else if(k=="pod")ld.pod=Math.max(0,Math.min(1,(ld.pod||0)+dl));
   else{ld.w=ld.w||{};ld.w[k]=Math.max(0,Math.min(8,(ld.w[k]||0)+dl));if(!ld.w[k])delete ld.w[k]}}
  if(d.act=="stp"){const f=plan.flights[i];if(f.loads.length>1&&preAll[f.id]!==false){const src=clone(f.loads[+d.a]);f.loads=f.loads.map(()=>clone(src))}}
  renderLeft();recompute()}
 function onField(e){const t=e.target,d=t.dataset;let re=false;
  if(d.f!==undefined){const f=plan.flights[+d.f],k=d.k,v=t.type=="checkbox"?t.checked:t.value;
   if(k=="type"){f.type=v;{const b1=defBase(v);f.base=b1;f.land=b1}f.loads=Array.from({length:MS_AC[v].base||MS_AC[v].k=="f"?f.n:0},()=>clone(defLoad(v)));if(MS_AC[v].k=="t")f.n=1;fixPlan();re=true}
   else if(k=="n"){f.n=+v;fixPlan();re=true}else if(k=="base"||k=="land")f[k]=v=="cdg"?"cdg":+v;
   else if(k=="t0")f.t0=Math.max(0,+v||0);else if(k=="loi")f.loi=Math.max(5,+v||30);else if(k=="target")f.target=+v;else if(k=="prof"){f.prof=v;re=true}
   else if(k=="escort")f.escort=t.checked?1:0;
   else if(k=="out"||k=="back"){const a=f[k],z=d.z,ix=a.indexOf(z);if(t.checked&&ix<0)a.push(z);if(!t.checked&&ix>=0)a.splice(ix,1)}
   if(k=="t0"){const s=t.closest("details").querySelector("summary em");if(s)s.textContent=hm(f.t0*60)}
   else if(k=="out"||k=="back"||k=="escort"){}}
  else if(d.zi!==undefined){const z=plan.zones[+d.zi],k=d.zk;z[k]=k=="km"?+t.value:k=="tanker"?(t.value||null):t.value;if(k=="ref"||k=="leg"){fixPlan();re=true}if(k=="name"||k=="tanker")re=k=="tanker";if(k=="km"){t.closest("label").firstChild.nextSibling.textContent=fm(z.km)}}
  else if(d.cv!==undefined){if(d.cv=="on")plan.carrier.on=t.checked?1:0;else plan.carrier.pos=+t.value;fixPlan();re=true}
  else if(d.pa!==undefined){preAll[plan.flights[+d.pa].id]=t.checked;return}
  else if(d.vw!==undefined){view[d.vw]=t.checked?1:0;buildDyn();render(ts);return}
  else return;
  if(re)renderLeft();recompute()}
 $("mslp").addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b)act(b)});
 $("mslp").addEventListener("change",e=>{if(e.target.type!="range"&&e.target.type!="text"&&e.target.type!="number")onField(e)});
 $("mslp").addEventListener("input",e=>{if(e.target.type=="range"||e.target.type=="text"||e.target.type=="number")onField(e)});
 $("mslp").addEventListener("toggle",e=>{const d=e.target;if(d.classList&&d.classList.contains("msf")){const f=plan.flights[+d.dataset.i];if(f)openF[f.id]=d.open}},true);
 $("mslt").onclick=e=>{const b=e.target.closest("button");if(!b)return;tabL=b.dataset.t;$("mslt").querySelectorAll("button").forEach(q=>q.classList.toggle("on",q==b));renderLeft()};
 /* ---------- carte ---------- */
 const svg=$("msmap"),DT=MSE.DT,PLANE="M0 -9L2.2 -3L9 3L9 5L2 3L1.4 8L4 10L4 11L0 10L-4 11L-4 10L-1.4 8L-2 3L-9 5L-9 3L-2.2 -3Z",SHIP="M-15 0L-11 -4.5L13 -4.5L16 0L12 4.5L-12 4.5Z";
 const bg=$("msbg");bg.innerHTML="<path class=\"sph\" d=\""+MAPD.sphere+"\"/><path class=\"grt\" d=\""+MAPD.grat+"\"/><path class=\"lnd\" d=\""+MAPD.land+"\"/>";svg.innerHTML="<g id=\"msd\"></g>";
 let vb=[0,0,1000,520],TR=[];const CH=40;
 const ppu=()=>(svg.clientWidth||800)/vb[2],setVB=v=>{vb=v;svg.setAttribute("viewBox",vb.join(" "));bg.setAttribute("viewBox",vb.join(" "))},pr=p=>WP(p[0],p[1]);
 const offs=(P,k)=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],hx=b[0]-a[0],hy=b[1]-a[1],l=Math.hypot(hx,hy)||1;return[p[0]-hy/l*k,p[1]+hx/l*k]});
 function fit(){if(!res)return;const pts=[];res.groups.forEach(g=>{g.wps.forEach(w=>pts.push(w.pos));pts.push(MSE.posOf(plan,g.f.base),MSE.posOf(plan,g.f.land))});if(plan.carrier.on)pts.push(MS_CDG[plan.carrier.pos].slice(1,3));
  if(!pts.length){setVB([0,0,1000,520]);return}
  let x1=1e9,x2=-1e9,y1=1e9,y2=-1e9;pts.map(pr).forEach(p=>{x1=Math.min(x1,p[0]);x2=Math.max(x2,p[0]);y1=Math.min(y1,p[1]);y2=Math.max(y2,p[1])});
  const asp=(svg.clientWidth||800)/(svg.clientHeight||500);let w=Math.max(x2-x1,80)*1.45,h=Math.max(y2-y1,45)*1.45;if(w/h<asp)w=h*asp;else h=w/asp;setVB([(x1+x2)/2-w/2,(y1+y2)/2-h/2,w,h])}
 function buildDyn(){if(!res)return;const k=1/ppu(),px=n=>n*k;let h="";TR=[];
  if(view.routes)res.groups.forEach(g=>{const pts=[MSE.posOf(plan,g.f.base)].concat(g.wps.map(w=>w.pos));let P=[];for(let i=0;i<pts.length-1;i++){const s=MSE.gcpts(pts[i],pts[i+1],30).map(pr);P=P.concat(i?s.slice(1):s)}
   P=offs(P,px(4+3*g.i));h+="<polyline points=\""+P.map(p=>p[0].toFixed(2)+","+p[1].toFixed(2)).join(" ")+"\" fill=\"none\" stroke=\""+g.col+"\" stroke-opacity=\".4\" stroke-width=\""+px(1.4)+"\" stroke-dasharray=\""+px(5)+" "+px(4)+"\"/>";
   for(let i=0;i<pts.length-1;i++)for(const q of[.3,.7]){const ix=Math.round(i*30+q*30),a=P[Math.max(0,ix-1)],b=P[Math.min(P.length-1,ix+1)],m=P[ix];if(!m)continue;h+="<path d=\"M-3.2 -3L2.6 0L-3.2 3\" transform=\"translate("+m[0].toFixed(2)+" "+m[1].toFixed(2)+") rotate("+(Math.atan2(b[1]-a[1],b[0]-a[0])/R).toFixed(1)+") scale("+k+")\" fill=\"none\" stroke=\""+g.col+"\" stroke-opacity=\".7\" stroke-width=\"1.5\"/>"}});
  res.zones.forEach(z=>{const p=pr(z.pos);h+="<circle cx=\""+p[0]+"\" cy=\""+p[1]+"\" r=\""+px(12)+"\" fill=\"#5fd0a014\" stroke=\"#5fd0a0\" stroke-width=\""+px(1.4)+"\" stroke-dasharray=\""+px(4)+" "+px(3)+"\"/>"+(view.labels?"<text x=\""+(p[0]+px(15))+"\" y=\""+(p[1]-px(13))+"\" font-size=\""+px(11)+"\" font-weight=\"700\" fill=\"#5fd0a0\" stroke=\"#07101f\" stroke-width=\""+px(3)+"\" paint-order=\"stroke\">"+z.name+"</text>":"")});
  res.groups.forEach(g=>g.wps.forEach(w=>{if(w.k!="ing"&&w.k!="egr")return;const p=pr(w.pos);h+="<path d=\"M-4.5 -3.5L4.5 -3.5L0 4.5Z\" transform=\"translate("+p[0]+" "+p[1]+") scale("+k+")\" fill=\"#ff9f5a\" stroke=\"#07101f\" stroke-width=\"1.2\"/>"+(view.labels?"<text x=\""+(p[0]+px(7))+"\" y=\""+(p[1]+px(3))+"\" font-size=\""+px(9.5)+"\" fill=\"#ff9f5a\" stroke=\"#07101f\" stroke-width=\""+px(2.4)+"\" paint-order=\"stroke\">"+(w.k=="ing"?"descente à très basse altitude":"remontée")+"</text>":"")}));
  const used=new Set();res.groups.forEach(g=>{used.add(g.f.base);used.add(g.f.land)});MS_BAS.forEach((bs,b)=>{const u=used.has(b);if(!u&&!view.bases)return;const p=WP(bs[2],bs[3]);h+="<circle cx=\""+p[0]+"\" cy=\""+p[1]+"\" r=\""+px(u?3.6:2.4)+"\" fill=\""+(u?"#fff":"#8fa6c8")+"\" fill-opacity=\""+(u?1:.75)+"\" stroke=\"#07101f\" stroke-width=\""+px(1.1)+"\"/>"+(view.labels?"<text x=\""+(p[0]+px(6))+"\" y=\""+(p[1]+px(u?14:11))+"\" font-size=\""+px(u?11:9)+"\" fill=\""+(u?"#e6efff":"#8fa6c8")+"\" fill-opacity=\""+(u?1:.85)+"\" stroke=\"#07101f\" stroke-width=\""+px(2.6)+"\" paint-order=\"stroke\">"+bs[1].split(" (")[0]+"</text>":"")});
  if(plan.carrier.on&&(used.has("cdg")||res.groups.length)){const c=MS_CDG[plan.carrier.pos],p=WP(c[1],c[2]);h+="<path d=\""+SHIP+"\" transform=\"translate("+p[0]+" "+p[1]+") scale("+k*1.05+")\" fill=\"#5fd0ff\" stroke=\"#07101f\" stroke-width=\"1.2\"/>"+(view.labels?"<text x=\""+(p[0]+px(18))+"\" y=\""+(p[1]+px(4))+"\" font-size=\""+px(11)+"\" font-weight=\"700\" fill=\"#5fd0ff\" stroke=\"#07101f\" stroke-width=\""+px(3)+"\" paint-order=\"stroke\">Charles de Gaulle</text>":"")}
  const tg=new Set();res.groups.forEach(g=>{if(!g.tk)tg.add(g.f.target)});if(view.radar)tg.forEach(i=>{const t=MS_TGT[i];[[MSE.horizon(20,35000),"#ff5a5a","haute altitude"],[MSE.horizon(20,500),"#ffb347","basse altitude"],[MSE.horizon(20,26000),"#4aa3ff","ravitailleur à 26 000 ft"]].forEach(q=>{const pts=[];for(let b=0;b<72;b++){const d=MSE.dest([t[2],t[3]],b*5*R,q[0]);pts.push(WP(d[0],d[1]))}h+="<path d=\"M"+pts.map(x=>x[0].toFixed(2)+" "+x[1].toFixed(2)).join("L")+"Z\" fill=\""+q[1]+"0d\" stroke=\""+q[1]+"\" stroke-opacity=\".75\" stroke-width=\""+px(1.3)+"\" stroke-dasharray=\""+px(6)+" "+px(4)+"\"/>"+(view.labels?"<text x=\""+pts[0][0]+"\" y=\""+(pts[0][1]-px(4))+"\" text-anchor=\"middle\" font-size=\""+px(9.5)+"\" fill=\""+q[1]+"\" stroke=\"#07101f\" stroke-width=\""+px(2.4)+"\" paint-order=\"stroke\">vu à "+fm(q[0])+" km ("+q[2]+")</text>":"")})});
  tg.forEach(i=>{const t=MS_TGT[i],p=WP(t[2],t[3]);h+="<path d=\"M-5 -5L5 5M5 -5L-5 5\" transform=\"translate("+p[0]+" "+p[1]+") scale("+k+")\" stroke=\"#ff5a5a\" stroke-width=\"2.4\" fill=\"none\"/>"+(view.labels?"<text x=\""+(p[0]+px(9))+"\" y=\""+(p[1]-px(8))+"\" font-size=\""+px(11)+"\" font-weight=\"700\" fill=\"#ff8a8a\" stroke=\"#07101f\" stroke-width=\""+px(3)+"\" paint-order=\"stroke\">"+t[1].split(" (")[0]+"</text>":"")});
  if(view.trails)res.groups.forEach(g=>{const o=g.fr;let s0=0;while(s0<res.N-1&&o.ph[s0]==0)s0++;const P=[],idx=[];for(let i=s0;i<res.N;i+=2){P.push(pr([o.lon[i],o.lat[i]]));idx.push(i)}if(P.length<2){TR.push(null);return}
   const Qo=offs(P,px(4+3*g.i)),Q=P.map((p,i)=>[1,2,5].includes(o.ph[idx[i]])?Qo[i]:p),len=[0];for(let i=1;i<Q.length;i++)len.push(len[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const nc=Math.ceil((Q.length-1)/CH);TR.push({len,s0,nc,cur:-1,els:null,g:g.i});
   for(let c=0;c<nc;c++){const a=c*CH,b2=Math.min(Q.length-1,(c+1)*CH);h+="<path id=\"mstr"+g.i+"_"+c+"\" d=\"M"+Q.slice(a,b2+1).map(p=>p[0].toFixed(2)+" "+p[1].toFixed(2)).join("L")+"\" fill=\"none\" stroke=\""+g.col+"\" stroke-width=\""+px(2.6)+"\" stroke-linecap=\"round\" stroke-linejoin=\"round\" display=\"none\"/>"}});
  else TR=res.groups.map(()=>null);
  h+="<g id=\"mslk\"></g>";res.groups.forEach(g=>{h+="<circle id=\"msst"+g.i+"\" r=\"0\" fill=\"#ff5a5a30\" stroke=\"#ff5a5a\" stroke-width=\""+px(1.6)+"\" display=\"none\"/>"});
  [...res.groups].sort((a,b)=>b.tk-a.tk).forEach(g=>{h+="<g id=\"msi"+g.i+"\"><path d=\""+PLANE+"\" fill=\""+g.col+"\" stroke=\"#07101f\" stroke-width=\"1\"/></g>"+(view.labels?"<text id=\"msn"+g.i+"\" font-size=\""+px(11.5)+"\" font-weight=\"700\" fill=\""+g.col+"\" stroke=\"#07101f\" stroke-width=\""+px(3.2)+"\" paint-order=\"stroke\"></text>":"")});
  $("msd").innerHTML=h;TR.forEach(q=>{if(q){q.els=[];for(let c=0;c<q.nc;c++)q.els.push($("mstr"+q.g+"_"+c))}})}
 function draw(t){if(!res)return;const N=res.N,kf=t/DT,i0=Math.min(N-1,Math.floor(kf)),i1=Math.min(N-1,i0+1),i2=Math.min(N-1,i0+3),f=kf-i0,k=1/ppu(),pos={};let lk="";
  res.groups.forEach((g,gi)=>{const o=g.fr,lo=o.lon[i0]+(o.lon[i1]-o.lon[i0])*f,la=o.lat[i0]+(o.lat[i1]-o.lat[i0])*f,P=WP(lo,la),A=pr([o.lon[i0],o.lat[i0]]),B=pr([o.lon[i2],o.lat[i2]]);
   if(Math.hypot(B[0]-A[0],B[1]-A[1])>1e-5*vb[2])g.hd=Math.atan2(B[1]-A[1],B[0]-A[0]);const hd=g.hd||0,ph0=o.ph[i0],off=[1,2,5].includes(ph0)?k*(4+3*gi):0,x=P[0]-Math.sin(hd)*off,y=P[1]+Math.cos(hd)*off,ph=o.ph[i0];pos[gi]=[x,y,ph];
   const ic=$("msi"+g.i);if(!ic)return;const sz=g.tk?1.15:.85;ic.setAttribute("transform","translate("+x.toFixed(2)+" "+y.toFixed(2)+") rotate("+(hd/R+90).toFixed(1)+") scale("+(k*sz).toFixed(5)+")");ic.setAttribute("opacity",ph==0?.5:ph==9?.5:1);
   const nt=$("msn"+g.i);if(nt){nt.setAttribute("x",x+k*13);nt.setAttribute("y",y+k*(gi*11.5-9));nt.textContent=cs(g.f)+(g.n>1?" ×"+g.n:"")}
   const st=$("msst"+g.i);if(st){if(ph==6){st.setAttribute("display","inline");st.setAttribute("cx",x);st.setAttribute("cy",y);st.setAttribute("r",k*(12+(t%8)*2.5))}else st.setAttribute("display","none")}
   const tr=TR[gi];if(tr&&tr.els){const j=Math.max(0,Math.min(tr.len.length-1,Math.floor((i0-tr.s0)/2))),fc=Math.min(tr.nc-1,Math.floor(j/CH));if(tr.cur!==fc){const a=Math.min(tr.cur<0?0:tr.cur,fc),b3=Math.max(tr.cur,fc);for(let c=a;c<=b3;c++)tr.els[c].setAttribute("display",c<=fc?"inline":"none");tr.cur=fc}tr.els[fc].setAttribute("stroke-dasharray",(tr.len[j]-tr.len[fc*CH])+" 1e6")}});
  res.groups.forEach((g,gi)=>{if(pos[gi][2]!=4)return;res.groups.forEach((q,qi)=>{if(q.tk&&pos[qi][2]==8&&Math.hypot(pos[qi][0]-pos[gi][0],pos[qi][1]-pos[gi][1])<k*90)lk+="<line x1=\""+pos[qi][0]+"\" y1=\""+pos[qi][1]+"\" x2=\""+pos[gi][0]+"\" y2=\""+pos[gi][1]+"\" stroke=\"#5fd0a0\" stroke-width=\""+k*2.4+"\" stroke-dasharray=\""+k*4+" "+k*3+"\"/>"})});
  const L=$("mslk");if(L)L.innerHTML=lk}
 $("msz1").onclick=()=>zoom(.7);$("msz2").onclick=()=>zoom(1.4);$("msz0").onclick=()=>{fit();buildDyn();render(ts)};
 function zoom(f,cx,cy){const w=vb[2]*f,h=vb[3]*f,x=cx==null?vb[0]+vb[2]/2:cx,y=cy==null?vb[1]+vb[3]/2:cy;setVB([x-(x-vb[0])*f,y-(y-vb[1])*f,w,h]);buildDyn();render(ts)}
 svg.addEventListener("wheel",e=>{e.preventDefault();const r=svg.getBoundingClientRect(),cx=vb[0]+(e.clientX-r.left)/r.width*vb[2],cy=vb[1]+(e.clientY-r.top)/r.height*vb[3];zoom(e.deltaY<0?.8:1.25,cx,cy)},{passive:false});
 let pan=null;svg.addEventListener("pointerdown",e=>{pan={x:e.clientX,y:e.clientY,vb:vb.slice(),m:false};svg.setPointerCapture(e.pointerId)});
 svg.addEventListener("pointermove",e=>{if(!pan)return;const dx=(e.clientX-pan.x)/svg.clientWidth*pan.vb[2],dy=(e.clientY-pan.y)/svg.clientHeight*pan.vb[3];if(Math.abs(e.clientX-pan.x)+Math.abs(e.clientY-pan.y)>3)pan.m=true;if(pan.m){setVB([pan.vb[0]-dx,pan.vb[1]-dy,pan.vb[2],pan.vb[3]]);draw(ts)}});
 svg.addEventListener("pointerup",()=>{if(pan&&pan.m){buildDyn();render(ts)}pan=null});
 /* ---------- avions (cartes d’état) et journal ---------- */
 const SYM={to:"▲",ld:"▼",rf:"⛽",dr:"✱",sc:"➤",st:"◆",hl:"◷",lo:"↓",hi:"↑",cp:"◎",wn:"⚠"};
 const radarLine=g=>{const hi=MSE.horizon(20,35000),lo=MSE.horizon(20,500),p=g.f.prof;return"<b>Radar à l’objectif</b> : haute altitude, vu à "+fm(hi)+" km (alerte "+fm(hi/g.b.v*60)+" min) ; basse altitude, "+fm(lo)+" km ("+fm(lo/g.b.vl*60,1)+" min). Profil choisi : <b>"+(p=="lo"?"basse altitude (descente à "+fm(MSE.LIN)+" km avant l’objectif, soit avant d’être vu ; carburant ×1,7 jusqu’à "+fm(MSE.LOUT)+" km après)":p=="cap"?"patrouille à 25 000 ft ("+fm(MSE.horizon(20,25000))+" km)":"haute altitude")+"</b>"};
 function buildHUD(){const p=$("msrp");let h="";
  if(tabR=="a"){h="<div class=\"msnote\"><b>Comment lire :</b> la barre montre le carburant restant sur la capacité des réservoirs (barre pleine = réservoirs pleins, trait rouge = réserve de 1 000 kg). La masse totale additionne l’avion à vide, le carburant et la charge externe.</div>";
   res.groups.forEach(g=>{h+="<div class=\"msg\" data-g=\""+g.i+"\"><h5><i style=\"background:"+g.col+"\"></i>"+cs(g.f)+" · "+g.label+"<span class=\"ph\"></span></h5><div class=\"gr\"><div><b class=\"v\"></b><small>km/h</small></div><div><b class=\"a\"></b><small>pieds</small></div><div><b class=\"b\"></b><small>kg/h par avion</small></div></div>"+(g.tk?"":"<div class=\"msrd\">"+radarLine(g)+"</div>");
    res.ac.forEach((x,ai)=>{if(x.g==g.i)h+="<div class=\"msa\" data-a=\""+ai+"\"><div class=\"l\"><span>"+x.name+"</span><b class=\"f\"></b></div><div class=\"msbar\"><i></i>"+(g.tk&&g.mr?"":"<s style=\"left:"+Math.min(99,1000/x.cap*100)+"%\"></s>")+"</div><div class=\"l\"><span class=\"w\"></span><span class=\"m\"></span></div></div>"});h+="</div>"})}
  else if(tabR=="j")h="<label class=\"mscb msfol\"><input type=\"checkbox\" id=\"msfol\""+(follow?" checked":"")+"> suivre la mission dans le journal</label>"+res.events.map(e=>"<div class=\"msj\" data-t=\""+e.t+"\"><time>"+hm(e.t)+"</time><span class=\"k\">"+(SYM[e.k]||"•")+"</span><span><b style=\"color:"+res.groups[e.g].col+"\">"+cs(res.groups[e.g].f)+(e.a>=0&&res.groups[e.g].n>1?"·"+(e.a+1):"")+"</b> "+e.s+"</span></div>").join("");
  else h=costHTML();
  p.innerHTML=h;jLast=null;const fo=$("msfol");if(fo)fo.onchange=()=>{follow=fo.checked;jLast=null;updHUD(ts)}}
 function updHUD(t){const k=Math.min(res.N-1,Math.floor(t/DT));
  if(tabR=="a"){$("msrp").querySelectorAll(".msg").forEach(c=>{const g=res.groups[+c.dataset.g],ph=g.fr.ph[k],P=MS_PH[ph];const s=c.querySelector(".ph");s.textContent=P[0];s.style.background=P[1];
   c.querySelector(".v").textContent=fm(g.fr.spd[k]);c.querySelector(".a").textContent=fm(Math.round(g.fr.alt[k]/100)*100);
   let b=0;res.ac.forEach(x=>{if(x.g==g.i&&x.burn[k]>b)b=x.burn[k]});c.querySelector(".b").textContent=fm(b);
   c.querySelectorAll(".msa").forEach(a=>{const x=res.ac[+a.dataset.a],fu=x.fuel[k],lost=x.lostAt>=0&&t>=x.lostAt,wm=x.wm[k];
    a.querySelector(".f").textContent=lost?"perdu (panne sèche)":"carburant "+fm(fu)+" / "+fm(x.cap)+" kg · "+Math.round(fu/x.cap*100)+" %";a.querySelector(".msbar i").style.width=(fu/x.cap*100)+"%";
    a.querySelector(".w").textContent=g.tk&&g.mr?"réservoirs du ravitailleur":"charge externe "+fm(wm)+" kg";a.querySelector(".m").textContent="masse totale "+fm(x.empty+fu+wm)+" kg"})})}
  else if(tabR=="j"){let last=null;$("msrp").querySelectorAll(".msj").forEach(r=>{const on=+r.dataset.t<=t;r.classList.toggle("past",on);if(on)last=r});if(follow&&last&&last!==jLast){jLast=last;const bx=$("msrp"),rc=bx.getBoundingClientRect(),rl=last.getBoundingClientRect();bx.scrollTop+=(rl.top-rc.top)-rc.height/2+rl.height/2}}}
 /* ---------- coût estimé ---------- */
 const eur=v=>v>=1e6?fm(v/1e6,2)+" M€":fm(Math.round(v/100)*100)+" €";
 function costHTML(){const C=MS_COST;let TF=0,TW=0,TM=0,H=0,body="";
  res.groups.forEach(g=>{let kg=0,hrs=0,wc=0,wl={};
   res.ac.filter(a=>a.g==g.i).forEach(a=>{kg+=a.burn.reduce((s,v)=>s+v,0)*DT/3600;const to=res.events.find(e=>e.g==g.i&&e.a==a.j&&e.k=="to"),ld=res.events.find(e=>e.g==g.i&&e.a==a.j&&e.k=="ld"),end=ld?ld.t:(a.lostAt>=0?a.lostAt:res.tEnd);hrs+=Math.max(0,(end-(to?to.t:0))/3600);
    Object.keys(a.w0||{}).forEach(k=>{if(MS_W[k].c=="aa")return;const n=(a.w0[k]||0)-((a.w1||{})[k]||0);if(n>0){wl[k]=(wl[k]||0)+n;wc+=n*C.w[k]}})});
   const fc=kg/C.dens*C.eurL,mc=hrs*C.mx[g.f.type],tot=fc+wc+mc;TF+=fc;TW+=wc;TM+=mc;H+=hrs;
   body+="<div class=\"msg\"><h5><i style=\"background:"+g.col+"\"></i>"+cs(g.f)+" · "+g.label+"<span style=\"background:#ffb347\">"+eur(tot)+"</span></h5><div class=\"msco\"><div><span>Carburant brûlé</span><b>"+fm(kg/1000,1)+" t · "+eur(fc)+"</b></div><div><span>Munitions consommées</span><b>"+(Object.keys(wl).length?Object.keys(wl).map(k=>wl[k]+" × "+MS_W[k].n.replace(" *","").split(",")[0]).join(", ")+" · "+eur(wc):"aucune")+"</b></div><div><span>Entretien ("+fm(hrs,1)+" h de vol × "+fm(C.mx[g.f.type])+" €)</span><b>"+eur(mc)+"</b></div></div></div>"});
  const T=TF+TW+TM;
  return"<div class=\"msg\" style=\"border-color:var(--amb)\"><h5>Coût total estimé de la mission<span style=\"background:#ffb347\">"+eur(T)+"</span></h5><div class=\"msco\"><div><span>Carburant</span><b>"+eur(TF)+" ("+Math.round(TF/Math.max(1,T)*100)+" %)</b></div><div><span>Munitions</span><b>"+eur(TW)+" ("+Math.round(TW/Math.max(1,T)*100)+" %)</b></div><div><span>Entretien et soutien</span><b>"+eur(TM)+" ("+Math.round(TM/Math.max(1,T)*100)+" %)</b></div><div><span>Heures de vol cumulées</span><b>"+fm(H,1)+" h</b></div></div></div>"+body+"<div class=\"msnote\"><b>Estimation à lire avec prudence *.</b> Prix du carburant : "+C.eurL+" € le litre ; entretien : 14 600 €/h pour le Rafale (Cour des comptes, entretien programmé 2009-2013), 5 000 €/h pour le Mirage 2000D (environ le tiers du Rafale d’après le ministère des Armées) et 8 000 €/h pour le MRTT (estimés) ; munitions (estimées) : AASM "+fm(C.w.aasm)+" €, GBU-12 "+fm(C.w.gbu)+" €, SCALP "+fm(C.w.scalp)+" €, Exocet "+fm(C.w.exo)+" €. Les missiles air-air non tirés ne sont pas comptés. Ne comprend ni l’achat des avions, ni les soldes, ni les pertes.</div>"}
 $("msrt").onclick=e=>{const b=e.target.closest("button");if(!b)return;tabR=b.dataset.t;$("msrt").querySelectorAll("button").forEach(q=>q.classList.toggle("on",q==b));buildHUD();updHUD(ts)};
 $("msrp").addEventListener("click",e=>{const j=e.target.closest(".msj");if(j)seek(+j.dataset.t)});
 /* ---------- timeline H-0 ---------- */
 let TL=null;
 function buildTL(){const box=$("mstl"),W=box.clientWidth||1000,Hh=box.clientHeight||200,Lm=128,T=40,Bm=4,rows=res.ac.length,rh=Math.max(7,Math.min(20,(Hh-T-Bm)/Math.max(1,rows))),tot=Math.max(60,res.tEnd),x=t=>Lm+(W-Lm-14)*t/tot;TL={W,Lm,tot,x};
  let s="<svg viewBox=\"0 0 "+W+" "+Hh+"\" preserveAspectRatio=\"none\" role=\"img\" aria-label=\"Frise chronologique de H+0 à la fin de la mission\">",step=[600,900,1800,3600,7200].find(v=>x(v)-x(0)>70)||7200;
  for(let t=0;t<=tot;t+=step)s+="<line x1=\""+x(t)+"\" x2=\""+x(t)+"\" y1=\"2\" y2=\""+Hh+"\" stroke=\"#ffffff14\"/><text x=\""+(x(t)+3)+"\" y=\"14\" font-size=\"11\" fill=\"#9db4d6\">"+(t==0?"H-0":hm(t))+"</text>";
  s+="<text x=\""+x(tot)+"\" y=\"27\" text-anchor=\"end\" font-size=\"11\" fill=\"#ffb347\">fin "+hm(tot)+"</text>";
  res.ac.forEach((a,r)=>{const g=res.groups[a.g],y=T+r*rh,to=g.t0+a.j*30;s+="<text x=\""+(Lm-6)+"\" y=\""+(y+rh*.72)+"\" text-anchor=\"end\" font-size=\""+Math.min(11,rh-1)+"\" fill=\""+g.col+"\">"+cs(g.f)+(g.n>1?"·"+(a.j+1):"")+" "+(g.mr?"A330":g.b.n.replace("Mirage 2000D","M2000D").replace("Rafale ","Raf. "))+"</text>";
   let cur=-1,st=0;const ph=g.fr.ph,end=a.lostAt>=0?Math.floor(a.lostAt/DT):res.N-1;
   const flush=(k)=>{if(cur<0)return;s+="<rect x=\""+x(st*DT)+"\" y=\""+(y+1)+"\" width=\""+Math.max(.5,x((k)*DT)-x(st*DT))+"\" height=\""+(rh-2)+"\" fill=\""+MS_PH[cur][1]+"\" fill-opacity=\""+(cur==0||cur==9?.35:.95)+"\"><title>"+MS_PH[cur][0]+" · "+hm(st*DT)+" → "+hm(k*DT)+"</title></rect>"};
   for(let k=0;k<=end;k++){const c=k*DT<to?0:ph[k];if(c!=cur){flush(k);cur=c;st=k}}flush(end+1);
   if(a.lostAt>=0)s+="<text x=\""+x(a.lostAt)+"\" y=\""+(y+rh*.8)+"\" font-size=\""+rh+"\" fill=\"#ff5a5a\" font-weight=\"700\">✕</text>"});
  res.events.forEach(e=>{if(!"to ld rf dr sc wn".includes(e.k)||(e.k=="rf"&&!/plein fait|début/.test(e.s)))return;res.ac.forEach((aa,ai)=>{if(aa.g!=e.g||(e.a>=0&&aa.j!=e.a))return;const y=T+ai*rh;s+="<text x=\""+x(e.t)+"\" y=\""+(y+rh*.8)+"\" text-anchor=\"middle\" font-size=\""+Math.min(11,rh)+"\" fill=\""+(e.k=="dr"||e.k=="sc"?"#fff":e.k=="wn"?"#ff7a7a":"#0b1226")+"\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#0b122688\" stroke-width=\"2\"><title>"+hm(e.t)+" · "+e.s.replace(/"/g,"")+"</title>"+SYM[e.k]+"</text>"})});
  s+="<line id=\"mstcur\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\""+Hh+"\" stroke=\"#fff\" stroke-width=\"1.6\"/><text id=\"mstct\" y=\"36\" font-size=\"11\" font-weight=\"700\" fill=\"#fff\" stroke=\"#08101f\" stroke-width=\"3\" paint-order=\"stroke\"></text></svg>";box.innerHTML=s;
  const sv=box.firstChild,seekX=e=>{const r=sv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W;seek(Math.max(0,Math.min(tot,(px-Lm)/(W-Lm-14)*tot)))};let dn=false;
  sv.onpointerdown=e=>{dn=true;sv.setPointerCapture(e.pointerId);seekX(e)};sv.onpointermove=e=>{if(dn)seekX(e)};sv.onpointerup=()=>{dn=false}}
 function curTL(t){if(!TL)return;const c=$("mstcur"),l=$("mstct");if(!c)return;const X=TL.x(Math.min(t,TL.tot));c.setAttribute("x1",X);c.setAttribute("x2",X);l.setAttribute("x",X>TL.W-90?X-6:X+5);l.setAttribute("text-anchor",X>TL.W-90?"end":"start");l.textContent=hm(t)}
 /* ---------- carte seule ---------- */
 function updMini(t){const k=Math.min(res.N-1,Math.floor(t/DT));$("msmt").textContent=hm(t);const s=$("msmsl");if(document.activeElement!==s){s.max=res.tEnd;s.value=t}
  $("msmh").innerHTML=res.groups.map(g=>{const fu=Math.min(...res.ac.filter(a=>a.g==g.i).map(a=>a.fuel[k])),lost=res.ac.filter(a=>a.g==g.i).every(a=>a.lostAt>=0&&t>=a.lostAt);return"<div><i style=\"background:"+g.col+"\"></i><b>"+cs(g.f)+(g.n>1?" ×"+g.n:"")+"</b> "+MS_PH[g.fr.ph[k]][0]+" · "+fm(g.fr.spd[k])+" km/h · "+fm(Math.round(g.fr.alt[k]/100)*100)+" ft · "+(lost?"perdu":"carburant mini "+fm(fu)+" kg")+"</div>"}).join("")}
 /* ---------- lecture ---------- */
 function render(t,force){ts=t;draw(t);$("mst").textContent=hm(t);curTL(t);if(document.fullscreenElement===$("msc"))updMini(t);const n=performance.now();if(force||!playing||n-hudT>120){hudT=n;updHUD(t)}}
 function seek(t){ts=Math.max(0,Math.min(res.tEnd,t));render(ts,1)}
 function setPlaying(p){playing=p;$("msplay").textContent=p?"⏸ Pause":"▶ Lecture";$("msplay").classList.toggle("on",!p);$("msmplay").textContent=p?"⏸":"▶";cancelAnimationFrame(raf);if(p){if(ts>=res.tEnd-1)ts=0;lastNow=performance.now();raf=requestAnimationFrame(tick)}}
 function tick(now){if(!playing)return;const dt=Math.min(.25,(now-lastNow)/1000);lastNow=now;ts=Math.min(res.tEnd,ts+dt*speed*60);render(ts);if(ts>=res.tEnd){setPlaying(false);render(ts,1)}else raf=requestAnimationFrame(tick)}
 $("msspd").innerHTML=[1,2,5,10,30,60].map(v=>"<button data-v=\""+v+"\""+(v==speed?" class=\"on\"":"")+" title=\""+v+" min de mission par seconde\">×"+v+"</button>").join("");
 $("msmspd").innerHTML=$("msspd").innerHTML;
 const setSpd=e=>{const b=e.target.closest("button");if(!b)return;speed=+b.dataset.v;["msspd","msmspd"].forEach(id=>$(id).querySelectorAll("button").forEach(q=>q.classList.toggle("on",+q.dataset.v==speed)))};$("msspd").onclick=setSpd;$("msmspd").onclick=setSpd;
 $("msplay").onclick=()=>setPlaying(!playing);$("msrew").onclick=()=>{setPlaying(false);seek(0)};
 $("msmplay").onclick=()=>setPlaying(!playing);$("msmrew").onclick=()=>{setPlaying(false);seek(0)};$("msmsl").oninput=e=>{seek(+e.target.value)};
 document.addEventListener("keydown",e=>{if(location.hash!="#mission"||!res)return;const tg=document.activeElement.tagName;
  if(e.code=="Space"&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(tg)){e.preventDefault();setPlaying(!playing)}
  else if((e.code=="ArrowRight"||e.code=="ArrowLeft")&&!/SELECT|TEXTAREA/.test(tg)&&!(tg=="INPUT"&&document.activeElement.type!="checkbox")){e.preventDefault();const st=(e.shiftKey?600:e.altKey||e.ctrlKey?3600:60)*(e.code=="ArrowRight"?1:-1);seek(ts+st)}
  else if((e.code=="Home"||e.code=="End")&&!/INPUT|SELECT|TEXTAREA/.test(tg)){e.preventDefault();seek(e.code=="Home"?0:res.tEnd)}});
 /* ---------- calage automatique ---------- */
 function syncTankers(){const old={},sk=[],tks=plan.flights.filter(f=>kind(f)=="t");plan.flights.forEach(f=>{old[f.id]=f.t0});
  tks.forEach(f=>{const zs=plan.zones.filter(z=>z.tanker==f.id);if(!zs.length)sk.push(cs(f)+" n’est affecté à aucune zone");else if(!plan.flights.some(x=>kind(x)=="f"&&zs.some(z=>(x.out||[]).includes(z.id)||(x.back||[]).includes(z.id))))sk.push(cs(f)+" : aucun avion ne ravitaille à sa zone (coche la zone dans la fiche du vol de chasse)")});
  const ok=tks.filter(f=>!sk.some(s=>s.startsWith(cs(f)+" ")));const g0=MSE.autoT0(plan);Object.keys(g0).forEach(id=>{const f=plan.flights.find(x=>x.id==id);if(f)f.t0=g0[id]});
  /* on mesure dans la simulation quand les avions arrivent vraiment à la zone, puis on cale le ravitailleur 10 min avant */
  for(let it=0;it<6;it++){normT0();const r=MSE.sim(plan);let mv=0;
   ok.forEach(f=>{const gi=r.groups.findIndex(g=>g.id==f.id),z=MSE.zoneOrder(plan,f.id)[0];if(gi<0||!z)return;
    const ta=r.events.find(e=>e.g==gi&&e.k=="st"&&e.s.indexOf("arrive en zone "+z.name+" ")==0),tf=r.events.filter(e=>e.k=="hl"&&e.s.indexOf("en zone "+z.name+" ")==0).map(e=>e.t);
    if(!ta||!tf.length)return;const d=Math.round((Math.min(...tf)-600-ta.t)/60);if(Math.abs(d)>=1){f.t0+=d;mv=1}});
   if(!mv)break}
  /* zones suivantes : le ravitailleur attend à la zone précédente juste ce qu’il faut */
  plan.zones.forEach(z=>{z.wait=0});
  for(let it=0;it<8;it++){const r=MSE.sim(plan);let mv=0;
   ok.forEach(f=>{const gi=r.groups.findIndex(g=>g.id==f.id),zs=MSE.zoneOrder(plan,f.id);for(let k=1;k<zs.length;k++){const z=zs[k],ta=r.events.find(e=>e.g==gi&&e.k=="st"&&e.s.indexOf("arrive en zone "+z.name+" ")==0),tf=r.events.filter(e=>e.k=="hl"&&e.s.indexOf("en zone "+z.name+" ")==0).map(e=>e.t);if(!ta||!tf.length)continue;const d=Math.round(Math.min(...tf)-600-ta.t);if(d>=60){z.wait=(z.wait||0)+d;mv=1;break}}});
   if(!mv)break}
  normT0();
  return{ch:ok.map(f=>cs(f)+" décolle à "+hm(f.t0*60)).join(" ; "),sk,moved:plan.flights.some(f=>f.t0!=old[f.id])}}
 let msgT=0;const msg=s=>{const e=$("msmsg");e.textContent=s;e.style.opacity=1;clearTimeout(msgT);msgT=setTimeout(()=>{e.style.opacity=0},11000)};
 /* ravitaillement automatique : zones placées le plus tard possible, hors de portée des radars de l’objectif, avec le moins de ravitailleurs possible */
 function autoRefuel(quiet){plan.zones=[];plan.flights.forEach(f=>{f.out=[];f.back=[]});const used=new Map(),added=[];let fail="";const SAFE=Math.ceil(MSE.horizon(20,26000)/10)*10+20;
  for(let it=0;it<9;it++){fixPlan();syncTankers();const r=MSE.sim(plan);let hit=null;
   for(const g of r.groups){if(g.tk||hit)continue;const thc=1500,thp=2700,arr=r.events.filter(e=>e.g==g.i&&(e.k=="sc"||/^arrive sur (l’objectif|zone : patrouille)/.test(e.s))),tT=arr.length?Math.min(...arr.map(e=>e.t)):1e12;
    for(const a of r.ac){if(a.g!=g.i||hit)continue;let kc=-1;for(let k=1;k<r.N;k++){const ph=g.fr.ph[k];if(ph==9)break;if(ph==0)continue;if(a.fuel[k]<=thc){kc=k;break}}if(kc<0)continue;
     let kp=kc;while(kp>1&&a.fuel[kp-1]<=thp&&g.fr.ph[kp-1]>0)kp--;hit={g,leg:kp*DT<tT?"out":"back",pos:[g.fr.lon[kp],g.fr.lat[kp]]}}}
   if(!hit)break;
   const f=hit.g.f,A=MSE.posOf(plan,f.base),T=MS_TGT[f.target].slice(2,4),L=MSE.posOf(plan,f.land),D1=MSE.dist(A,T),D2=MSE.dist(T,L);let km=hit.leg=="out"?MSE.dist(A,hit.pos):MSE.dist(T,hit.pos);
   const safe=Math.max(SAFE,f.prof=="lo"?(hit.leg=="out"?MSE.LIN:MSE.LOUT)+40:0);
   if(hit.leg=="out")km=Math.min(km,D1-safe);else km=Math.max(km,safe);
   if(km<10||km>(hit.leg=="out"?D1:D2)){fail="Impossible de placer un ravitailleur à plus de "+SAFE+" km de l’objectif (hors de portée de ses radars) : le trajet est trop court pour cela.";break}
   km=Math.round(km/10)*10;
   if(plan.zones.some(z=>z.ref==f.id&&z.leg==hit.leg&&Math.abs(z.km-km)<200)){fail="Le carburant reste insuffisant malgré les zones déjà placées : le trajet est trop long pour cet armement ou ce nombre de ravitailleurs.";break}
   const z={id:nid("z"),name:"Z"+(plan.zones.length+1),ref:f.id,leg:hit.leg,km,tanker:null},pz=MSE.zonePos(plan,z);
   /* un même ravitailleur sert deux zones voisines (aller et retour au même endroit) ; sinon un ravitailleur libre, sinon on en crée un */
   let tk=null;used.forEach((pos,id)=>{if(!tk&&MSE.dist(pos,pz)<700&&plan.zones.filter(q=>q.tanker==id).length<3)tk=plan.flights.find(x=>x.id==id)});
   if(!tk)tk=plan.flights.find(x=>kind(x)=="t"&&!used.has(x.id));
   if(!tk){tk=newFlight("mrtt");let b=bi("ist");if(MSE.dist(MS_BAS[b].slice(2,4),pz)>3500){let bd=1e9;MS_BAS.forEach((q,j)=>{const d=MSE.dist(q.slice(2,4),pz);if(d<bd){bd=d;b=j}})}tk.base=b;tk.land=b;plan.flights.push(tk)}
   used.set(tk.id,pz);z.tanker=tk.id;plan.zones.push(z);added.push(z.name+" ("+(hit.leg=="out"?"avant":"après")+" l’objectif, à "+fm(km)+" km, "+cs(tk)+" de "+MSE.bname(plan,tk.base)+")");
   plan.flights.forEach(f2=>{if(kind(f2)!="f")return;if(f2===f){(hit.leg=="out"?f.out:f.back).push(z.id);return}
    const A2=MSE.posOf(plan,f2.base),T2=MS_TGT[f2.target].slice(2,4),L2=MSE.posOf(plan,f2.land),near=(a,b)=>MSE.gcpts(a,b,40).some(q=>MSE.dist(q,pz)<150);if(near(A2,T2))f2.out.push(z.id);else if(near(T2,L2))f2.back.push(z.id)})}
  fixPlan();syncTankers();renderLeft();recompute();
  if(!quiet)msg(fail||(added.length?added.length+" zone"+(added.length>1?"s":"")+" de ravitaillement : "+added.join(" ; ")+". Ravitailleurs calés sur l’arrivée des avions.":"Aucun ravitaillement nécessaire : tous les avions rentrent avec une marge suffisante."))}
  function syncTOT(){syncTankers();let r=MSE.sim(plan);const arr={};r.events.forEach(e=>{if(/^arrive sur (l’objectif|zone : patrouille)|^arrive sur zone/.test(e.s)&&!r.groups[e.g].tk){const id=r.groups[e.g].id;if(arr[id]==null)arr[id]=e.t}});
  const fl=plan.flights.filter(f=>kind(f)=="f"&&arr[f.id]!=null);if(fl.length>1){const L=Math.max(...fl.map(f=>arr[f.id]));fl.forEach(f=>{f.t0+=Math.round((L-arr[f.id])/60/5)*5});syncTankers()}}
 $("mssync").onclick=()=>{const q=syncTankers();renderLeft();recompute();msg(q.ch?"Ravitailleurs calés pour arriver 10 min avant les avions : "+q.ch+(q.moved?"":" (déjà calés, rien à changer)")+(q.sk.length?" · À corriger : "+q.sk.join(" ; ")+".":"."):"Rien à caler : "+(q.sk.length?q.sk.join(" ; "):"aucun ravitailleur")+". « Ravitaillement auto » place les zones et les ravitailleurs pour toi.")};
 $("mstot").onclick=()=>{syncTOT();renderLeft();recompute();msg("Décollages décalés pour que les vols arrivent ensemble sur l’objectif.")};$("msauto").onclick=()=>autoRefuel();
 /* ---------- recalcul ---------- */
 function legend(){const used=new Set();res.groups.forEach(g=>g.fr.ph.forEach(p=>used.add(p)));$("msleg").innerHTML="<span><i style=\"background:#fff;height:2px\"></i>trait plein : trajet effectué · pointillé : trajet prévu</span>"+[...used].sort((a,b)=>a-b).filter(p=>p!=9&&p!=0).map(p=>"<span><i style=\"background:"+MS_PH[p][1]+"\"></i>"+MS_PH[p][0]+"</span>").join("")}
 function recompute(){fixPlan();res=MSE.sim(plan);ts=Math.min(ts,res.tEnd);$("mstend").textContent="/ fin "+hm(res.tEnd);const w=$("mswr");if(w)w.innerHTML=res.warn.map(x=>"<div class=\"mswarn\">⚠ "+x+"</div>").join("");legend();$("msmsl").max=res.tEnd;buildHUD();buildDyn();buildTL();render(ts,1)}
 function loadScen(i){setPlaying(false);plan=SCEN[i].plan();selAc={};openF={};fixPlan();if(SCEN[i].auto)autoRefuel(1);else if(i==1)syncTOT();else syncTankers();ts=0;res=MSE.sim(plan);fit();renderLeft();recompute()}
 $("mscen").innerHTML=SCEN.map((s,i)=>"<option value=\""+i+"\">"+s.n+"</option>").join("");$("mscen").onchange=e=>loadScen(+e.target.value);
 /* ---------- plein écran et affichage ---------- */
 const fsT=el=>{try{const p=document.fullscreenElement?document.exitFullscreen():(el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el);if(p&&p.catch)p.catch(()=>{})}catch(e){}};
 $("msfs").onclick=()=>fsT($("msapp"));
 const relayout=()=>{if(!res||!$("msc").clientWidth)return;fit();buildDyn();buildTL();render(ts,1)};
 document.addEventListener("fullscreenchange",()=>{const fe=document.fullscreenElement;$("msfs").textContent=fe===$("msapp")?"✕ Quitter le plein écran":"⛶ Plein écran";$("msmapfs").textContent=fe===$("msc")?"✕ Quitter la carte":"⛶ Carte seule";setTimeout(()=>{relayout();render(ts,1)},150)});
 $("msmapfs").onclick=()=>fsT($("msc"));
 $("msmx").onclick=()=>{if(document.fullscreenElement)fsT(null)};
 let rz=0;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(relayout,150)});
 window.addEventListener("hashchange",()=>{if(location.hash=="#mission")setTimeout(relayout,120);else if(playing)setPlaying(false)});
 $("mssrc").innerHTML="<b>Données recoupées :</b> Rafale (ministère des Armées) : 4,7 t de carburant interne, jusqu’à 6,7 t en externe, 9,5 t d’emport, 14 points d’emport, masse à vide de la classe 10 t ; Mirage 2000D (ministère des Armées, FAS) : 6,2 t de carburant au maximum, réservoirs de 2 000 L ; A330 MRTT (Airbus) : 111 t, 1 300 kg/min par nacelle ; SCALP-EG : 1 300 kg (MBDA) ; AASM Hammer 340 kg, MICA 112 kg, Meteor 190 kg et réservoir de 2 000 L = 1 600 kg (données de la page Rafale). <b>Hypothèses *</b> : portée des radars = horizon radioélectrique 4,12 × (√20 m + √altitude), antenne à 20 m ; consommation de 1,95 kg/km (Rafale) et 1,75 kg/km (Mirage 2000D) avec réservoirs, plus 0,05 par tonne d’armement, ×1,7 à basse altitude ; vitesses de transit de 830 km/h (Rafale), 800 km/h (Mirage), 860 km/h (MRTT), 560 km/h pendant le ravitaillement ; 1 800 kg/h en attente ; 600 kg pour la frappe ; réserve de 1 000 kg ; flux de la nacelle de la « nounou » : 700 kg/min ; masses de la GBU-12 (275 kg), de l’Exocet (670 kg), de la nacelle (300 kg) et de la nacelle de ravitaillement (800 kg) ; positions des bases et des objectifs arrondies ; le porte-avions est immobile. Les avions d’un même vol volent en bloc (même position) mais chacun garde son carburant et son armement. Quand ravitailleur et avions volent ensemble, la vitesse est celle de l’avion le plus lent. Modèle pédagogique : ce n’est pas un outil de planification réelle.";
const ap=$("msapp");ap.addEventListener("pointerenter",()=>document.body.classList.add("nocc"));ap.addEventListener("pointerleave",()=>{if(!document.fullscreenElement)document.body.classList.remove("nocc")});
 document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement)document.body.classList.add("nocc");else if(!ap.matches(":hover"))document.body.classList.remove("nocc")});
 window.MSDBG={seek,loadScen,play:setPlaying,view,rebuild:()=>{buildDyn();render(ts,1)},get:()=>({plan,res,ts,playing})};
 loadScen(0);if(location.hash=="#mission")setTimeout(relayout,350);
};
/* Initialisation différée : le simulateur ne se construit qu’à la première ouverture de la page. */
window.addEventListener("hashchange",()=>{if(location.hash=="#mission")window.msBoot()});
if(location.hash=="#mission")window.msBoot();
