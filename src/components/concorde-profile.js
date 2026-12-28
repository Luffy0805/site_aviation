/* ===== Londres–New York : profil de vol animé, Concorde contre Airbus A350 =====
   Profil schématique : points de passage (minute, altitude en ft, Mach) interpolés. Durées totales typiques
   (Concorde ≈ 3 h 30 en vol ; A350 ≈ 7 h 30 *) ; les phases intermédiaires sont des estimations *.
   Distance affichée = distance intégrée (Mach × vitesse du son − vent de face), ramenée à 5 540 km. */
function CCPROFILE(el){
 const KM=5540,TMAX=450,DUR=16,W=760,L=64,R=24,fr=(n,d)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
 const CON=[[0,0,0],[1.2,0,.33],[3,3000,.45],[10,15000,.7],[18,26000,.93],[32,30000,.97],[36,34000,1.15],[50,45000,1.7],[62,50000,2],[150,58000,2],[164,53000,1.6],[176,40000,1.1],[190,28000,.9],[201,10000,.6],[210,0,.28]];
 const A35=[[0,0,0],[1.5,0,.25],[4,3000,.42],[16,20000,.65],[30,32000,.8],[45,35000,.84],[205,35000,.84],[211,37000,.84],[335,37000,.84],[341,39000,.84],[418,39000,.84],[430,25000,.7],[442,8000,.45],[450,0,.25]];
 const snd=h=>{const m=h*.3048,T=m<11000?288.15-.0065*m:216.65;return 340.294*Math.sqrt(T/288.15)*3.6};
 const at=(K,t)=>{for(let i=1;i<K.length;i++)if(t<=K[i][0]){const a=K[i-1],b=K[i],f=(t-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}const z=K[K.length-1];return[z[1],z[2]]};
 const mk=(K,wind,col,name)=>{const T=K[K.length-1][0],cum=[0];for(let t=0;t<TMAX;t+=.5){const[h,M]=at(K,Math.min(t+.25,T));cum.push(cum[cum.length-1]+(t<T?Math.max(0,M*snd(h)-wind*Math.min(1,h/30000))*.5/60:0))}
  const tot=cum[Math.floor(T/.5)]||cum[cum.length-1];return{K,T,col,name,cum,tot,d:t=>{const i=Math.min(t,T)/.5,j=Math.floor(i);return(cum[j]+(cum[Math.min(j+1,cum.length-1)]-cum[j])*(i-j))/tot*KM}}};
 const P=[mk(CON,20,"#ffb347","Concorde"),mk(A35,100,"#4aa3ff","Airbus A350")];
 const X=t=>L+t/TMAX*(W-L-R),YA=h=>236-h/60000*200,YM=m=>480-m/2.2*180;
 const path=(K,f,Y,t1)=>{let d="";for(let t=0;t<=t1+.01;t+=3){const v=f(at(K,t));d+=(d?"L":"M")+X(t).toFixed(1)+" "+Y(v).toFixed(1)}const v=f(at(K,t1));return d+"L"+X(t1).toFixed(1)+" "+Y(v).toFixed(1)};
 let g='';
 [0,20000,40000,60000].forEach(h=>g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+YA(h)+'" y2="'+YA(h)+'" stroke="#ffffff1c"/><text x="'+(L-8)+'" y="'+(YA(h)+4)+'" text-anchor="end" font-size="11" fill="#9db4d6">'+(h/1000)+'</text>');
 [0,.5,1,1.5,2].forEach(m=>g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+YM(m)+'" y2="'+YM(m)+'" stroke="'+(m==1?"#ffffff55":"#ffffff1c")+'"'+(m==1?' stroke-dasharray="5 4"':'')+'/><text x="'+(L-8)+'" y="'+(YM(m)+4)+'" text-anchor="end" font-size="11" fill="#9db4d6">'+fr(m,1)+'</text>');
 for(let h=0;h<=7;h++)g+='<line x1="'+X(h*60)+'" x2="'+X(h*60)+'" y1="36" y2="480" stroke="#ffffff10"/><text x="'+X(h*60)+'" y="498" text-anchor="middle" font-size="11" fill="#9db4d6">'+h+' h</text>';
 g+='<text x="'+L+'" y="22" font-size="11.5" fill="#9db4d6">Altitude (milliers de pieds)</text><text x="'+L+'" y="286" font-size="11.5" fill="#9db4d6">Mach (1 = vitesse du son)</text><text x="'+(W-R)+'" y="'+(YM(1)-6)+'" text-anchor="end" font-size="11" fill="#cfe0f5">Mach 1</text><text x="'+((L+W-R)/2)+'" y="520" text-anchor="middle" font-size="11.5" fill="#9db4d6">Temps de vol (heures)</text>';
 P.forEach(p=>{g+='<path d="'+path(p.K,v=>v[0],YA,p.T)+'" fill="none" stroke="'+p.col+'" stroke-opacity=".25" stroke-width="2"/><path d="'+path(p.K,v=>v[1],YM,p.T)+'" fill="none" stroke="'+p.col+'" stroke-opacity=".25" stroke-width="2"/><path class="ccl" fill="none" stroke="'+p.col+'" stroke-width="3" stroke-linejoin="round"/><path class="ccl" fill="none" stroke="'+p.col+'" stroke-width="3" stroke-linejoin="round"/><circle class="ccd" r="5.5" fill="'+p.col+'" stroke="#0b1226" stroke-width="2"/><circle class="ccd" r="5.5" fill="'+p.col+'" stroke="#0b1226" stroke-width="2"/>'});
 const lab=(x,y,n,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+c+'" stroke="#0b1226" stroke-width="3.5" paint-order="stroke">'+n+'</text>';
 g+=lab(X(105),YA(58000)-10,"Concorde",P[0].col)+lab(X(260),YA(35000)-10,"Airbus A350",P[1].col)+lab(X(105),YM(2)-10,"Concorde",P[0].col)+lab(X(260),YM(.84)-10,"Airbus A350",P[1].col);
 g+='<line x1="'+X(210)+'" x2="'+X(210)+'" y1="36" y2="480" stroke="#ffb347" stroke-opacity=".5" stroke-dasharray="4 4"/><text x="'+(X(210)+6)+'" y="52" font-size="11.5" fill="#ffb347">Concorde arrive : 3 h 30 *</text><line id="cccur" x1="0" x2="0" y1="36" y2="480" stroke="#e6efff" stroke-opacity=".7"/>';
 el.innerHTML='<div class="chips"><button class="on" id="ccplay">▶ Lancer le vol</button></div><label class="ccsl">Temps écoulé <b id="cctv">0 h 00</b><input type="range" id="ccsl" min="0" max="'+TMAX+'" step="1" value="0"></label><svg viewBox="0 0 '+W+' 530" class="ccsv" role="img" aria-label="Profils de vol : altitude et Mach en fonction du temps">'+g+'</svg><div class="kt" id="cck1"></div><div class="kt" id="cck2"></div><p class="vst" id="cctx"></p>';
 const $c=id=>el.querySelector("#"+id),live=[...el.querySelectorAll(".ccl")],dots=[...el.querySelectorAll(".ccd")],ks=[$c("cck1"),$c("cck2")];
 const ph=(i,t)=>i==0?(t>=210?"arrivé":t<3?"décollage *":t<32?"montée subsonique *":t<62?"accélération supersonique *":t<150?"croisière à Mach 2, qui monte peu à peu *":t<190?"décélération et descente *":"approche *"):(t>=450?"arrivé":t<45?"montée *":t<418?"croisière *":"descente *");
 const hm=t=>Math.floor(t/60)+" h "+String(Math.round(t%60)).padStart(2,"0");
 function draw(t){
  P.forEach((p,i)=>{const tt=Math.min(t,p.T),[h,M]=at(p.K,tt);
   live[i*2].setAttribute("d",path(p.K,v=>v[0],YA,tt));live[i*2+1].setAttribute("d",path(p.K,v=>v[1],YM,tt));
   dots[i*2].setAttribute("cx",X(tt));dots[i*2].setAttribute("cy",YA(h));dots[i*2+1].setAttribute("cx",X(tt));dots[i*2+1].setAttribute("cy",YM(M));
   ks[i].innerHTML='<div style="border-top-color:'+p.col+'"><b style="color:'+p.col+'">'+p.name+'</b><span>'+ph(i,t)+'</span></div><div style="border-top-color:'+p.col+'"><b>Mach '+fr(M,2)+'</b><span>≈ '+fr(Math.round(M*snd(h)/10)*10)+' km/h dans l’air</span></div><div style="border-top-color:'+p.col+'"><b>'+fr(Math.round(h/100)*100)+' ft</b><span>altitude (FL '+String(Math.round(h/100)).padStart(3,"0")+')</span></div><div style="border-top-color:'+p.col+'"><b>'+fr(Math.round(p.d(t)/10)*10)+' km</b><span>parcourus sur '+fr(KM)+' km</span></div>'});
  const cx=X(Math.min(t,TMAX));const cu=$c("cccur");cu.setAttribute("x1",cx);cu.setAttribute("x2",cx);
  $c("cctv").textContent=hm(t);$c("ccsl").value=t;
  $c("cctx").textContent=t>=TMAX?"Le Concorde s’est posé après "+hm(210)+" ; l’A350 se pose à son tour après "+hm(TMAX)+".":t>=210?"Le Concorde est arrivé après "+hm(210)+" ; l’A350 a encore "+fr(Math.round((KM-P[1].d(t))/10)*10)+" km à parcourir.":"";
 }
 let raf=0;const btn=$c("ccplay"),RMq=matchMedia("(prefers-reduced-motion: reduce)");
 const stop=()=>{cancelAnimationFrame(raf);raf=0};
 btn.onclick=()=>{stop();if(RMq.matches){draw(TMAX);btn.textContent="↻ Rejouer";return}
  const t0=performance.now();btn.textContent="↻ Rejouer";
  const f=n=>{const t=Math.min(TMAX,(n-t0)/(DUR*1000)*TMAX);draw(t);if(t<TMAX)raf=requestAnimationFrame(f);else raf=0};raf=requestAnimationFrame(f)};
 $c("ccsl").oninput=e=>{stop();draw(+e.target.value)};
 draw(0);
}
