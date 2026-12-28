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
