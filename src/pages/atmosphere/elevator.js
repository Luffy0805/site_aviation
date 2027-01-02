/* ===== Atmosphère : l'ascenseur d'altitude (atmosphère standard ISA, 0 à 110 km) =====
   Couches de l'atmosphère standard 1976 : [altitude de base (km), température de base (K), gradient (K/km), pression de base (Pa)] */
(()=>{
const box=$("elbox");if(!box)return;box.parentNode.querySelectorAll(".src").forEach(q=>q.innerHTML=lk(q.innerHTML));
const L=[[0,288.15,-6.5,101325],[11,216.65,0,22632.06],[20,216.65,1,5474.889],[32,228.65,2.8,868.0187],[47,270.65,0,110.9063],[51,270.65,-2.8,66.93887],[71,214.65,-2,3.95642]],TOP=84.852,K=34.1632,Rg=287.053,fr=(n,d=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
function atm(h){let est=0;if(h>TOP){est=1;const T=186.87,p=0.3734*Math.exp(-(h-TOP)/5.6);return{T,p,rho:p/(Rg*T),a:0,est}}
 let b=L[0];for(const l of L)if(h>=l[0])b=l;const T=b[1]+b[2]*(h-b[0]),p=b[2]?b[3]*Math.pow(b[1]/T,K/b[2]):b[3]*Math.exp(-K*(h-b[0])/b[1]);return{T,p,rho:p/(Rg*T),a:Math.sqrt(1.4*Rg*T),est}}
const MS=[[2,"Cessna 172"],[4.8,"Mont Blanc"],[8.85,"Everest"],[11.9,"Avion de ligne"],[18,"Concorde"],[21,"U-2"],[26,"SR-71"],[39,"Saut de Baumgartner"],[100,"Limite de Kármán"],[108,"X-15 (record, 1963)"]],LAY=[[11,"Troposphère → stratosphère (≈ 11 km)"],[50,"Stratosphère → mésosphère (≈ 50 km)"],[85,"Mésosphère → thermosphère (≈ 85 km)"]];
box.innerHTML='<div class="vz"><label class="vsl">Altitude <b id="elv"></b><input type="range" id="el" min="0" max="110" step=".5" value="11"></label><svg id="elsvg" viewBox="0 0 760 470" role="img" aria-label="Ascenseur d’altitude : température, pression et densité"></svg><p class="vst" id="elst"></p></div>';
const Y=h=>450-420*Math.sqrt(h/110);
const sv=$("elsvg"),drag=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());if(e.type=="pointerdown"){if(p.x>500)return;sv.setPointerCapture(e.pointerId)}else if(!sv.hasPointerCapture(e.pointerId))return;const u=Math.max(0,Math.min(1,(450-p.y)/420));$("el").value=Math.round(220*u*u)/2;$("el").dispatchEvent(new Event("input",{bubbles:true}))};
sv.addEventListener("pointerdown",drag);sv.addEventListener("pointermove",drag);
const upd=()=>{const h=+$("el").value,a=atm(h),P0=101325;$("elv").textContent=fr(h,1)+" km";
 let s='<defs><linearGradient id="elg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7fb6ee"/><stop offset=".25" stop-color="#4a86c8"/><stop offset=".5" stop-color="#1d3f73"/><stop offset=".75" stop-color="#0a1a38"/><stop offset="1" stop-color="#02040a"/></linearGradient></defs><rect x="30" y="14" width="460" height="448" rx="10" fill="url(#elg)"/>';
 for(let i=0;i<45;i++)s+='<circle cx="'+(40+i*97%440)+'" cy="'+(20+i*43%120)+'" r="'+(i%3?.7:1.2)+'" fill="#fff" opacity=".7"/>';
 [[300,385],[420,350],[180,420]].forEach(([x,y])=>s+='<g fill="#fff" opacity=".28"><circle cx="'+x+'" cy="'+y+'" r="13"/><circle cx="'+(x+17)+'" cy="'+(y-7)+'" r="18"/><circle cx="'+(x+35)+'" cy="'+y+'" r="12"/></g>');
 s+='<path d="M30 452Q260 432 490 452V462H30Z" fill="#2c6b45"/>';
 LAY.forEach(l=>s+='<path d="M30 '+Y(l[0])+'H490" stroke="#ffb347" stroke-opacity=".6" stroke-dasharray="4 5"/><text x="482" y="'+(Y(l[0])-4)+'" text-anchor="end" fill="#ffd08a" font-size="10">'+l[1]+'</text>');
 s+='<path d="M14 30V450" stroke="#3b5784" stroke-width="6" stroke-linecap="round"/><path d="M14 '+Y(h)+'H490" stroke="#ffb347" stroke-width="2"/><circle cx="14" cy="'+Y(h)+'" r="11" fill="#ffb347" stroke="#fff" stroke-width="2"/><text x="16" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#ffb347">'+fr(h,h%1?1:0)+' km</text>';
 const IC={"Cessna 172":["c172",18],"Avion de ligne":["a320",24],"Concorde":["concorde",30],"SR-71":["sr71",28],"X-15 (record, 1963)":["x15",22]};
 MS.forEach(m=>{const y=Y(m[0]),c=IC[m[1]],col=m[0]<6?"#08152b":"#fff";s+='<text x="44" y="'+(y+4)+'" fill="'+col+'" font-size="11" font-weight="700">'+m[1]+" · "+fr(m[0],m[0]%1?1:0)+' km</text>';
  if(c){const q=SILX.AC.find(v=>v[0]==c[0]),z=c[1]/q[2];s+='<g transform="translate(250 '+y+') rotate(90) scale('+z+') translate(0 '+(-q[2]/2)+')"><path d="'+SILX.shape(q[2],q[3],q[4]).d+'" fill="'+col+'"/></g>'}
  else if(m[1]=="U-2")s+='<path transform="translate(300 '+y+') scale(.65)" d="M12 0L4-2 2-21-2-21-1-2-9-1-12-5-13 0-12 5-9 1-1 2-2 21 2 21 4 2Z" fill="#fff"/>';
  else if(m[1].startsWith("Saut"))s+='<g transform="translate(250 '+y+')" stroke="#ffb347" fill="#ffb347"><path d="M-9-2Q0-13 9-2Z"/><path d="M-8-2 0 7 8-2" fill="none"/><circle cy="8" r="2.5"/></g>';
  else if(m[0]<10)s+='<path transform="translate(250 '+y+')" d="M-14 6-3-8 2-2 6-6 15 6Z" fill="'+(m[0]<6?"#24415f":"#dce8f8")+'"/>';
  else s+='<circle cx="250" cy="'+y+'" r="3" fill="#fff"/>'});
 const arc="M-29.7 29.7A42 42 0 1 1 29.7 29.7",dial=(y,v,f,t,c)=>'<g transform="translate(625 '+y+')"><path d="'+arc+'" fill="none" stroke="#3b5784" stroke-opacity=".4" stroke-width="9" stroke-linecap="round"/><path d="'+arc+'" pathLength="100" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+Math.max(1,Math.min(100,f*100))+' 100"/><text y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#e8eef8">'+v+'</text><text y="52" text-anchor="middle" font-size="12" fill="#8fa1c0">'+t+"</text></g>";
 const pr=a.p>=100?fr(a.p/100,a.p>=1000?0:1)+" hPa":fr(a.p,a.p<1?3:1)+" Pa",rr=a.rho/1.225;
 s+=dial(68,fr(a.T-273.15,0)+" °C"+(a.est?" *":""),(a.T-180)/120,"température","#4aa3ff")+dial(188,pr,a.p/P0,"pression ("+fr(a.p/P0*100,a.p/P0<.01?3:1)+" % du sol)","#ffb347")+dial(308,fr(rr*100,rr<.01?3:1)+" %",rr,"densité / sol ("+fr(a.rho,a.rho<.01?4:3)+" kg/m³)","#5fd0a0");
 s+='<text x="625" y="410" text-anchor="middle" font-size="12" fill="#8fa1c0">Mach 1 (vitesse du son)</text><text x="625" y="432" text-anchor="middle" font-size="15" font-weight="700" fill="#e8eef8">'+(a.a?fr(a.a*3.6)+" km/h":"— (air trop rare)")+'</text>'+(a.a?'<text x="625" y="454" text-anchor="middle" font-size="12" fill="#8fa1c0">Mach 0,8 = '+fr(a.a*3.6*.8)+' km/h</text>':"");
 $("elsvg").innerHTML=s;
 const st=$("elst");st.className="vst"+(h>85?" warn":"");
 st.textContent=h<=11?"Dans la troposphère, la température baisse d’environ 6,5 °C par kilomètre. À "+fr(h,1)+" km, la pression est de "+fr(a.p/P0*100,0)+" % de celle du sol.":h<=20?"Dans la basse stratosphère, la température reste à −56,5 °C : c’est le domaine des avions de ligne et du Concorde.":h<=50?"La température remonte (la couche d’ozone absorbe les ultraviolets). Pression et densité sont déjà dérisoires : seuls ballons, U-2 et SR-71 y volent.":h<=85?"Dans la mésosphère, la température rechute et l’air est presque inexistant : ni avion à ailes ni hélice ne peuvent s’y appuyer.":"Au-delà de 85 km, le modèle standard s’arrête : valeurs estimées. La limite de Kármán (100 km) est la frontière conventionnelle de l’espace ; l’X-15 l’a dépassée en 1963."};
$("el").addEventListener("input",upd);upd();
})();
