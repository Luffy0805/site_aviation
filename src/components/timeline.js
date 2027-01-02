/* ===== Composant : frise chronologique horizontale HT() ===== */
/* ===== Frises horizontales ===== */
function HT(id,a){const t=$(id),ys=a.map(x=>+(x[0].match(/\d{4}/)||[0])[0]),y0=Math.floor(Math.min(...ys)/10)*10,y1=Math.max(Math.ceil(Math.max(...ys)/10)*10,y0+10),seen={};
 const X=y=>2+(y-y0)/(y1-y0)*96;let h="",m=0,q=0;
 for(let d=y0;d<=y1;d+=10)h+=`<i class="dc" style="left:${X(d)}%"><u>${d}</u></i>`;
 a.forEach((x,i)=>{const n=seen[ys[i]]=(seen[ys[i]]||0)+1,s2=x[2],H=s2?14+(q++%2)*11:30+(m++%3)*22;h+=`<div class="ev${s2?" s2":""}" tabindex="0" data-i="${i}" style="left:${X(ys[i])+(n-1)*1.1}%;top:${100-H}px;height:${H}px"><s>${ys[i]}</s></div>`});
 t.innerHTML=`<div class="tx"><div class="ax"></div><div class="dur" style="left:${X(Math.min(...ys))}%;width:${X(Math.max(...ys))-X(Math.min(...ys))}%"></div>${h}</div><div class="tinfo"></div><p class="src tlg">Gros points : les étapes. Petits points : les repères chiffrés.</p>`;
 const set=i=>{t.querySelectorAll(".ev").forEach(e=>e.classList.toggle("on",+e.dataset.i==i));t.querySelector(".tinfo").innerHTML="<b>"+a[i][0]+"</b><p>"+lk(a[i][1])+"</p>"};
 t.querySelectorAll(".ev").forEach(e=>{e.onmouseenter=e.onclick=e.onfocus=()=>set(+e.dataset.i)});set(0)}

/* silhouette d'avion : PIC(id, longueur en px, couleur) ; nez en haut */
function PIC(id,h,c){const a=SILX.AC.find(q=>q[0]==id)||SILX.AC.find(q=>q[0]=="a380"),w=h*a[3]/a[2];return'<svg width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" viewBox="'+(-a[3]/2)+" 0 "+a[3]+" "+a[2]+'"><path d="'+SILX.shape(a[2],a[3],a[4]).d+'" fill="'+c+'"/></svg>'}
function WAFFLE(el){el.innerHTML='<div class="pct"><b style="color:#ffb347">49 %<span>Emirates · 123 avions</span></b><b style="color:#4aa3ff">51 %<span>13 autres compagnies · 128 avions</span></b></div><div class="wf">'+Array.from({length:252},(_,i)=>i<251?"<span>"+PIC("a380",20,i<123?"#ffb347":"#4aa3ff")+"</span>":'<span class="vide" title="case vide : 251 ne forme pas un rectangle"></span>').join("")+'</div><p class="vst">Une silhouette = un A380 livré (251). La case en pointillé est vide.</p>'}
/* sélecteur rangé : Civil / Militaire et recherche */
function GRP(ch){const bs=[...ch.querySelectorAll("button")],q=document.createElement("input"),mil=b=>/Rafale|Mirage|Gripen|Typhoon|F-\d|A400|MRTT|C-5|C-17|C-130|MQ-9|SR-71|U-2|X-15|B-2|B-52|Su-|MiG|KC-|Spitfire/.test(b.textContent);
 q.type="search";q.placeholder="Chercher un avion…";ch.textContent="";ch.append(q);
 [["Civil",bs.filter(b=>!mil(b))],["Militaire",bs.filter(mil)]].forEach(([n,l])=>{const h=document.createElement("h4");h.textContent=n;ch.append(h,...l)});
 q.oninput=()=>bs.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q.value.toLowerCase()))}
function COLS(el){el.innerHTML='<div class="cols">'+[1,12,10,18,26,30,25,30,27,28,15,12,8,4,5].map((n,i)=>'<div'+(i==12?' class="stop" title="2019 : arrêt annoncé"':"")+'><b>'+n+"</b>"+Array.from({length:n},()=>PIC("a380",9,n==30?"#ffb347":"#4aa3ff")).join("")+"<u>"+(2007+i)+"</u></div>").join("")+'</div><p class="vst">Une silhouette = un A380 livré. Trait rouge : arrêt de la production annoncé en 2019.</p>'}
function JERRY(el,d,rows){const l=rows.map(r=>r[1]*d/100),u=[20,50,100,200,500].find(s=>Math.max(...l)/s<=8)||1000,n=Math.ceil(Math.max(...l)/u);
 el.innerHTML='<p class="vst">Carburant par personne, en bidons de '+u+' L</p>'+rows.map((r,i)=>{const out=r[1]<.01;return'<div class="jr"><b>'+r[0]+"</b><span>"+(out?r[2]:Array.from({length:n},(_,k)=>'<i style="--f:'+Math.max(0,Math.min(1,l[i]/u-k))*100+"%;--c:"+(r[3]?"#ffb347":"#4aa3ff")+'"></i>').join(""))+"</span><em>"+(out?"":Math.round(l[i])+" L")+"</em></div>"}).join("")}

/* page Aéroports : un dessin différent par classement ; lignes = [nom, valeur, libellé] */
const APC=n=>(n.match(/\(([A-Z]{3})\)/)||[,""])[1],APN=n=>n.replace(/^\d+\. /,"").replace(/ \(.*$/,"");
function APOD(el,R){el.innerHTML='<div class="apod">'+[1,0,2].map(i=>'<div class="p'+i+'"><i>'+(i+1)+"</i><b>"+APN(R[i][0])+"</b><span>"+R[i][2]+"</span></div>").join("")+'</div><div class="apvig">'+R.slice(3).map((r,k)=>"<div><i>"+(k+4)+". "+APC(r[0])+"</i><span>"+APN(r[0])+"</span><b>"+r[2]+"</b></div>").join("")+"</div>"}
function ARUN(el,R){const m=R[0][1];el.innerHTML=R.map(r=>'<div class="arw"><b>'+APC(r[0])+'</b><div><i style="width:'+r[1]/m*100+'%" title="'+APN(r[0])+" : "+r[2]+'"></i></div><span>'+r[2]+"</span></div>").join("")}
function ACLK(el,R){el.innerHTML='<div class="aclk">'+R.map(r=>{const s=31536000/r[1];return'<div><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="55" fill="none" stroke="#3b5784" stroke-opacity=".45" stroke-width="8"/><circle cx="65" cy="65" r="55" fill="none" stroke="#ffb347" stroke-width="8" pathLength="100" stroke-dasharray="'+Math.min(100,s/.9)+' 100" transform="rotate(-90 65 65)"/><text x="65" y="74" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">'+Math.round(s)+" s</text></svg><span>"+APN(r[0])+"</span><b>"+r[2]+" mouvements</b></div>"}).join("")+'</div><p class="vst">Un décollage ou un atterrissage toutes les… secondes (moyenne sur 24 h), et le total de l’année.</p>'}
function APAX(el,R){el.innerHTML='<p class="unit">1 personnage = 10 passagers</p>'+R.map((r,k)=>{const n=r[1];return'<div class="apx"><span>'+APN(r[0])+"</span><div>"+Array.from({length:Math.ceil(n/10)},(_,j)=>'<svg viewBox="0 0 16 26" style="opacity:'+(.35+.65*Math.min(1,n/10-j))+'"><circle cx="8" cy="5" r="5"/><path d="M0 26Q0 11 8 11T16 26Z"/></svg>').join("")+"</div><b>"+n+"</b></div>"}).join("")}
function AFR(el,R){const C=R.map((r,i)=>i?"#4aa3ff":"#ffb347"),tot=R.reduce((a,r)=>a+r[1],0),q=R.map(r=>r[1]/tot*100),n=q.map(Math.floor);
 q.map((v,i)=>[v-n[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,100-n.reduce((a,b)=>a+b,0)).forEach(x=>n[x[1]]++);
 el.innerHTML='<div class="afr"><div class="afg">'+n.map((k,i)=>PIC("a320",26,C[i]).repeat(k)).join("")+'</div><div class="afl">'+R.map((r,i)=>'<div style="color:'+C[i]+'"><span>'+APN(r[0])+"</span><b>"+r[2]+"</b><em>"+q[i].toFixed(1).replace(".",",")+" %</em></div>").join("")+'<div><span>Total des dix</span><b>'+(tot/1e6).toLocaleString("fr-FR",{maximumFractionDigits:1})+" M</b><em>100 %</em></div></div></div><p class=\"vst\">100 avions = le total des dix aéroports ; valeurs en millions de passagers (M).</p>"}

/* rotation : véhicules vus de dessus qui viennent se placer autour de l'avion */
function rotVeh(sc,t,act){const svg=$("rotpl");if(!svg)return;svg.setAttribute("viewBox","0 -44 640 312");
 const R=(x,y,w,h,f,r)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||3)+'" fill="'+f+'" stroke="#0b1226"/>',cab=(x,y)=>R(x,y,22,12,"#e8eef8")+R(x+3,y+2,16,4,"#31476e",1);
 /* clé : [x, y, dx, dy de départ, dessin, nom, y du nom] */
 const V={pax:[140,97,0,-130,R(-8,-58,16,58,"#4aa3ff")+R(-13,-72,26,18,"#7cc0ff",9)+R(-11,-8,22,10,"#cfe0f5")+'<path d="M-8-44H8M-8-30H8M-8-16H8" stroke="#0b1226"/>',"PASSERELLE",-80],
  bag:[210,126,0,140,R(-7,0,14,48,"#c58bff")+'<path d="M-7 8H7M-7 18H7M-7 28H7M-7 38H7" stroke="#0b1226"/>'+R(-6,14,12,8,"#ffd84d",1)+cab(-11,48)+R(16,30,24,14,"#8b5cf6")+R(16,48,24,14,"#8b5cf6"),"SOUTE",76],
  fuel:[372,182,0,110,R(-13,-6,26,46,"#ff7a7a",12)+cab(-11,42)+'<path d="M0-6C0-24-14-24-14-34" fill="none" stroke="#ffb347" stroke-width="3"/>',"CARBURANT",68],
  cat:[478,98,0,-135,R(-12,-46,24,38,"#ffd84d")+cab(-11,-60)+R(-8,-8,16,10,"#8fa1c0")+'<path d="M-8-40 8-14M8-40-8-14" stroke="#0b1226"/>',"REPAS",-68],
  clean:[478,126,0,140,R(-6,0,12,10,"#8fa1c0")+R(-12,10,24,32,"#5fd0a0")+cab(-11,44),"NETTOYAGE",70],
  push:[68,112,-110,0,'<path d="M0 0H-20" stroke="#cfe0f5" stroke-width="4"/>'+R(-52,-13,32,26,"#ffb347",5)+R(-46,-9,12,18,"#31476e")+[-50,-28].map(x=>R(x,-18,10,5,"#111827")+R(x,13,10,5,"#111827")).join(""),"TRACTEUR",30]};
 Object.keys(V).forEach(k=>{const v=V[k],g=$("rti-"+k);if(!g)return;const tk=sc.k.filter(a=>a[1]==k);
  if(!g.dataset.v){g.dataset.v=1;const lx=k=="push"?-36:0;g.innerHTML=v[4]+'<rect x="'+(lx-34)+'" y="'+(v[6]-10)+'" width="68" height="14" rx="4" fill="#0b1226"/><text x="'+lx+'" y="'+v[6]+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">'+v[5]+"</text>"}
  let p=0;tk.forEach(a=>p=Math.max(p,Math.min(1,(t-a[2]+1.5)/1.5,(a[3]+1.5-t)/1.5)));p=Math.max(0,p);
  g.style.opacity=tk.length?.25+.75*p:0;g.style.display=p>0?"":"none";g.setAttribute("transform","translate("+(v[0]+v[2]*(1-p))+" "+(v[1]+v[3]*(1-p))+")")});
 let h=$("rotnow");if(!h){svg.insertAdjacentHTML("beforebegin",'<div id="rotnow"></div>');h=$("rotnow")}
 const left=Math.ceil(sc.T-t),crit=act.filter(a=>a[4]).map(a=>a[0]);
 h.innerHTML="<b>"+(left>0?"Départ dans "+left+" min":"Prêt à repousser")+"</b><span>"+(crit.length?"Chemin critique : "+crit.join(" + "):act.length?act.length+" tâche(s) en cours":"")+"</span>"}
