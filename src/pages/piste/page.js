/* ===== Page piste : perspective depuis le pilote, PAPI (réglages 2°30, 2°50, 3°10, 3°30) ===== */
(()=>{const svg=document.getElementById("pi-vue"),cur=document.getElementById("pi-a"),D=600,F=1100,H=90;
const draw=()=>{const a=+cur.value,h=D*Math.tan(a*Math.PI/180);
 const P=(x,z)=>[450+F*x/z,H+F*h/z],poly=(x1,x2,z1,z2,f)=>'<polygon fill="'+f+'" points="'+[P(x1,z1),P(x2,z1),P(x2,z2),P(x1,z2)].join(" ")+'"/>',
 feu=(x,z,f,r)=>{const p=P(x,z);return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+f+'"/>'};
 let g='<rect width="900" height="430" fill="#0b1730"/><rect y="'+H+'" width="900" height="'+(430-H)+'" fill="#0f2038"/>'+poly(-22.5,22.5,300,2800,"#26344f");
 for(let k=0;k<6;k++)for(const s of[-1,1]){const x=s*(2+k*3.4);g+=poly(x-.9,x+.9,306,336,"#e8eef8")}
 for(let z=430;z<2750;z+=50)g+=poly(-.45,.45,z,z+30,"#e8eef8");
 for(const s of[-1,1])g+=poly(s*9,s*15,600,645,"#e8eef8")+poly(s*21.6,s*22.5,300,2800,"#cfd8ea");
 const n=P(0,372);g+='<text text-anchor="middle" font-size="100" font-weight="700" fill="#e8eef8" transform="translate('+n+') scale('+(F*9/372/111)+" "+(F*h*22/372/372/72)+')">27</text>';
 for(let z=300;z<=2800;z+=60)for(const s of[-1,1])g+=feu(s*24,z,z>2200?"#ffd36b":"#fff",Math.max(.6,600/z));
 for(let x=-22;x<=22;x+=4)g+=feu(x,300,"#5fd0a0",1.4);
 [2.5,2.833,3.167,3.5].forEach((seuil,i)=>{const t=Math.max(0,Math.min(1,(a-seuil)/.16+.5)),p=P(-52+i*8,D);g+='<linearGradient id="pg'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="'+t+'" stop-color="#fff"/><stop offset="'+t+'" stop-color="#ff3b3b"/></linearGradient><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.8" fill="url(#pg'+i+')"/>'});
 svg.innerHTML=g;
 const w=[2.5,2.833,3.167,3.5].filter(s=>a>s).length;
 document.getElementById("pi-v").textContent=a.toFixed(2).replace(".",",")+"° : "+["beaucoup trop bas","un peu bas","sur la pente","un peu haut","beaucoup trop haut"][w]+" (blancs : "+w+", rouges : "+(4-w)+")"};
cur.oninput=draw;draw()})();
