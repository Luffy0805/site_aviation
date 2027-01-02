/* ===== Météo et portance (modèle simplifié*) ===== */
addEventListener("load",()=>{const $=i=>document.getElementById(i);
const S=[["❄ Givre","La glace déforme le bord d’attaque : moins de portance, plus de traînée, décrochage plus tôt.","Dégivrage des bords d’attaque, antigivrage, éviter la zone."],["⇄ Cisaillement","Le vent change brusquement. Quand le vent de face disparaît, la vitesse de l’air chute, la portance aussi.","Alerte en cabine, plein gaz, remise de gaz si nécessaire."],["〰 Turbulence","L’air monte et descend : l’incidence varie sans cesse, la portance aussi.","Ceintures attachées, vitesse adaptée, changement d’altitude."]];
let sc=0,t=0,avant=0;
const cz=(a,g)=>{const max=1.5*(1-.35*g),c=.1*(a+2)*(1-.12*g),as=max/(.1*(1-.12*g))-2;return a<=as?c:Math.max(.4,max-(a-as)*.09)};
const T=(x,y,s,c,z,e)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||"#cfd8ea")+'" font-size="'+(z||13)+'" '+(e||"")+'>'+s+'</text>';
const draw=()=>{const k=+$("mt-i").value/100,a0=+$("mt-a").value;let a=a0,g=0,vit=1,vent="";
 if(sc==0)g=k;
 if(sc==1){const p=(t/7)%1,rafale=p<.35?1:p<.7?-1:0;vit=1+rafale*.22*k;vent=rafale>0?"Vent de face renforcé":rafale<0?"Le vent passe dans le dos":"Air calme"}
 if(sc==2){a=a0+k*6*(Math.sin(t*3.1)*.6+Math.sin(t*7.3)*.4)}
 const L=cz(a,g)*vit*vit,ref=cz(a0,0),pct=Math.round(L/ref*100),decro=L<cz(Math.max(0,a-1),g)*vit*vit-1e-6,ex=decro?1:0;
 let s='';for(let i=0;i<9;i++){const y=55+i*30,d=Math.max(0,1-Math.abs(y-165)/150),dessus=y<170,h=(dessus?-55:18)*d,agit=sc==2?Math.sin(t*5+i)*14*k:0,detache=ex&&dessus?'q20 -30 40 0t40 0t40 0':'';
  s+='<path d="M20 '+(y+a*1.6*d+agit)+'C140 '+(y+agit)+' 170 '+(y+h)+' 290 '+(y+h)+(detache&&d>.4?detache:'S440 '+(y-a*d)+' 520 '+(y+a*2.2*d-agit))+'" fill="none" stroke="'+(vit<1?"#ff7a7a":"#4aa3ff")+'" stroke-width="2" opacity=".7" stroke-dasharray="16 10" stroke-dashoffset="'+(-t*90*vit)+'"/>'}
 const dy=sc==2?Math.sin(t*3.1)*12*k:sc==1?(1-vit)*90:0;
 s+='<g transform="translate(0 '+dy+') rotate('+a+' 270 168)"><path d="M150 170C152 138 200 122 265 128C340 136 420 160 480 182C390 184 260 190 190 188C165 186 150 182 150 170Z" fill="#25487c" stroke="#cfe8ff" stroke-width="2.5"/><path d="M150 170C230 160 360 170 480 182" fill="none" stroke="#9fd0f5" stroke-dasharray="5 5"/>'+(g?'<path d="M196 130C160 132 '+(150-26*g)+' '+(140-6*g)+' '+(149-20*g)+' 160L'+(152-6*g)+' 165L'+(146-24*g)+' 176C'+(148-18*g)+' '+(194+4*g)+' 170 '+(190+8*g)+' 200 188C165 186 150 182 150 170C152 148 170 136 196 130Z" fill="#eaf7ff" opacity=".95"/>':'')+'</g>';
 const H=Math.min(1.5,pct/100)*150,col=pct<80?"#ff7a7a":pct<95?"#ffb347":"#5fd0a0";
 s+='<rect x="565" y="70" width="38" height="225" rx="5" fill="#0a1a33" stroke="#5a7bb0"/><rect x="565" y="'+(295-H)+'" width="38" height="'+H+'" rx="5" fill="'+col+'"/><path d="M558 145h52" stroke="#fff" stroke-dasharray="4 3"/>'+T(584,40,"Portance",0,13,'text-anchor="middle"')+T(584,60,pct+" %",col,18,'text-anchor="middle" font-weight="700"');
 const X=x=>650+x*6.8,Y=c=>295-c*120,courbe=(gg,c,d)=>'<path d="M'+Array.from({length:19},(_,i)=>X(i)+" "+Y(cz(i,gg))).join("L")+'" fill="none" stroke="'+c+'" stroke-width="2.5" '+(d||"")+'/>';
 s+='<path d="M650 90V295H780" stroke="#5a7bb0" fill="none"/>'+courbe(0,"#4aa3ff")+(g?courbe(g,"#ffb347",'stroke-dasharray="6 4"'):"")+'<circle cx="'+X(Math.max(0,Math.min(18,a)))+'" cy="'+Y(cz(Math.max(0,a),g))+'" r="6" fill="'+col+'"/>'+T(650,40,"Portance selon l’incidence",0,12)+T(650,60,g?"bleu : aile propre":"")+T(650,76,g?"orange : givrée":"")+T(715,315,"incidence",0,11,'text-anchor="middle"');
 $("mt-v").innerHTML=s+T(20,24,vent,"#ffb347",15)+T(20,315,ex?"Décrochage : les filets d’air se détachent":"",'#ff7a7a',15)};
const scen=i=>{sc=i;t=0;$("mt-k").innerHTML='<div><h3>Ce qui se passe</h3><p>'+S[i][1]+'</p></div><div><h3>La parade</h3><p>'+S[i][2]+'</p></div>';[...$("mt-b").children].forEach((b,j)=>b.classList.toggle("on",j==i));draw()};
S.forEach((x,i)=>{const b=document.createElement("button");b.type="button";b.className="ils-b";b.textContent=x[0];b.onclick=()=>scen(i);$("mt-b").append(b)});
$("mt-i").oninput=$("mt-a").oninput=draw;scen(0);
const boucle=n=>{if($("mt-v").getClientRects().length&&n-avant>40){t+=Math.min(.1,(n-avant)/1000);avant=n;draw()}requestAnimationFrame(boucle)};requestAnimationFrame(boucle)});
