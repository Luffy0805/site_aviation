/* ===== Lille-Lesquin : tracé en pixels de la vue satellite (X = px-800, Z = (400-py)*1.25) ===== */
addEventListener("load",()=>{const cv=document.getElementById("ll-c"),g=cv.getContext("2d"),M=(x,y)=>[x-800,(400-y)*1.25];
let cam=[0,0,1450,0,.75],but=[...cam],suivi=false;
const P=(x,z,h=0)=>{const[tx,tz,d,ya,pi]=cam,a=x-tx,b=z-tz,u=a*Math.cos(ya)-b*Math.sin(ya),w=a*Math.sin(ya)+b*Math.cos(ya),k=d+w*Math.cos(pi)-h*Math.sin(pi);return[500+900*u/k,280-900*(w*Math.sin(pi)+h*Math.cos(pi))/k,k]};
const face=(pts,f,s)=>{const q=pts.map(p=>P(...p));if(q.some(p=>p[2]<20))return;g.beginPath();q.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fillStyle=f;g.fill();if(s){g.strokeStyle=s;g.lineWidth=1;g.stroke()}};
const sol=(a,f,s)=>face(a.map(p=>M(...p)),f,s),voie=(a,l,c,dash)=>{g.setLineDash(dash||[]);for(let i=1;i<a.length;i++){const[x,z]=M(...a[i-1]),[u,v]=M(...a[i]),n=Math.hypot(u-x,v-z),ox=(z-v)/n*l/2,oz=(u-x)/n*l/2;dash?face([[x,z],[u,v]],"transparent",c):face([[x+ox,z+oz],[u+ox,v+oz],[u-ox,v-oz],[x-ox,z-oz]],c)}g.setLineDash([])};
const boite=(px,py,l,p,h0,h1,c)=>{const[x,z]=M(px,py),A=[x-l/2,z-p/2],B=[x+l/2,z-p/2],C=[x+l/2,z+p/2],D=[x-l/2,z+p/2];[[A,B],[B,C],[C,D],[D,A]].map(([a,b])=>({a,b,k:P((a[0]+b[0])/2,(a[1]+b[1])/2)[2]})).sort((i,j)=>j.k-i.k).forEach(({a,b},i)=>face([[...a,h0],[...b,h0],[...b,h1],[...a,h1]],c[i%2],"#7fa6dd"));face([A,B,C,D].map(q=>[...q,h1]),c[2],"#a9c8f5")};
const K=["#1d3a66","#25487c","#31598f"];
const bat=[[915,172,90,42,0,30],[860,188,30,25,0,22],[430,362,40,40,0,18],[490,350,55,30,0,22],[545,343,45,25,0,16],[1260,165,70,50,0,20],[1320,150,55,45,0,24],[1350,145,35,35,0,18],[470,60,75,18,0,12],[510,105,70,16,0,12]];
/* trajet : [px, py, altitude, durée du tronçon en s] */
const T=[[2150,217,190,0],[1330,404,0,9],[900,502,0,6],[560,580,0,5],[528,478,0,4],[900,395,0,9],[1000,355,0,3],[965,262,0,4],[940,245,0,2],[940,245,0,7],[985,262,0,3],[1000,355,0,3],[1300,312,0,6],[1340,395,0,3],[1500,365,0,4],[1500,367,0,3],[1000,480,0,7],[500,594,55,4],[-500,822,260,8]];
const TT=T.reduce((a,p)=>a+p[3],0);
const pos=t=>{t=((t%TT)+TT)%TT;for(let i=1;i<T.length;i++){if(t<=T[i][3]){const a=T[i-1],b=T[i],k=t/b[3],[x,z]=M(a[0],a[1]),[u,v]=M(b[0],b[1]);let j=i,d=[u-x,v-z];while(!d[0]&&!d[1]&&++j<T.length){const[m,n]=M(T[j][0],T[j][1]);d=[m-u,n-v]}return[x+(u-x)*k,z+(v-z)*k,a[2]+(b[2]-a[2])*k,Math.atan2(d[1],d[0])]}t-=T[i][3]}return[0,0,0,0]};
const F=[[22,0],[16,3],[5,3],[-6,22],[-10,22],[-4,3],[-14,2.500],[-19,9],[-22,9],[-20,0]],FORME=[...F,...F.slice(1,-1).reverse().map(([a,b])=>[a,-b])];
const avion=([x,z,h,c],col)=>{const R=(e)=>FORME.map(([a,b])=>[x+1.4*(a*Math.cos(c)-b*Math.sin(c)),z+1.4*(a*Math.sin(c)+b*Math.cos(c)),e]);face(R(0),"#0006");face(R(h+4),col,"#0a1a33")};
const draw=now=>{g.clearRect(0,0,1000,560);
 sol([[0,0],[1585,0],[1585,738],[0,738]],"#102746","#31598f");
 for(let v=100;v<1585;v+=100){voie([[v,0],[v,738]],0,"#1c3a63",[2,4])}
 [[[790,75],[1060,70],[1055,130],[790,125]],[[535,195],[795,150],[800,180],[535,230]],[[412,260],[530,245],[540,315],[420,325]]].forEach(a=>sol(a,"#17325a","#4a6fa5"));
 sol([[757,240],[1045,175],[1052,210],[762,268]],"#3d5c8c","#a9c8f5");sol([[400,370],[610,340],[640,415],[450,445]],"#2c4a77","#7fa6dd");
 [[[205,555],[1300,312]],[[318,535],[330,625]],[[528,478],[560,580]],[[800,290],[825,400]],[[965,262],[1000,355]],[[1290,215],[1300,312],[1340,395]],[[450,440],[528,478]]].forEach(a=>voie(a,14,"#33507d"));
 voie([[30,701],[1545,362]],34,"#46648f");voie([[60,694],[1515,369]],0,"#fff",[12,10]);
 [[45,698,"08"],[1525,366,"26"]].forEach(([x,y,n])=>{const p=P(...M(x,y+30));g.fillStyle="#ffb347";g.font="bold 20px sans-serif";g.fillText(n,p[0]-10,p[1])});
 const s=now/1000,avs=[0,1,2].map(i=>pos(s+i*TT/3));
 const objets=bat.map(b=>({k:P(...M(b[0],b[1]))[2],f:()=>boite(...b,K)}));
 objets.push({k:P(...M(642,290))[2],f:()=>{boite(642,290,14,14,0,75,K);boite(642,290,34,30,75,92,["#6fb4e8","#9fd0f5","#cfe8ff"]);boite(642,290,8,8,92,108,["#ff7a45","#ff9a6a","#ffb347"])}});
 avs.forEach((a,i)=>objets.push({k:P(a[0],a[1],a[2])[2],f:()=>avion(a,["#e8eef8","#ffb347","#7fd0ff"][i])}));
 objets.sort((a,b)=>b.k-a.k).forEach(o=>o.f());
 [["Tour",642,290,125],["Aérogare",915,172,55]].forEach(([n,x,y,h])=>{const p=P(...M(x,y),h);g.fillStyle="#fff";g.font="14px sans-serif";g.textAlign="center";g.fillText(n,p[0],p[1]);g.textAlign="left"});
 return avs};
const boucle=now=>{if(cv.offsetParent){cam=cam.map((c,i)=>c+(but[i]-c)*.07);const a=draw(now);if(suivi){but[0]=a[0][0];but[1]=a[0][1]}}requestAnimationFrame(boucle)};requestAnimationFrame(boucle);
const box=document.getElementById("ll-b");[["Vue d’ensemble",[0,0,1450,0,.75]],["La tour",[-158,138,420,.5,.35]],["L’aérogare",[100,240,600,-.3,.55]],["Approche 26",[650,0,800,-1.35,.25]],["Suivre un avion",null]].forEach(([n,v])=>{const b=document.createElement("button");b.type="button";b.className="ils-b";b.textContent=n;b.onclick=()=>{suivi=!v;but=v?[...v]:[0,0,480,0,.5];[...box.children].forEach(c=>c.classList.toggle("on",c==b))};box.append(b)});
let dr=null;cv.onpointerdown=e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>dr=null;
cv.onpointermove=e=>{if(!dr)return;but[3]+=(e.clientX-dr[0])*.006;but[4]=Math.max(.2,Math.min(1.5,but[4]+(e.clientY-dr[1])*.004));dr=[e.clientX,e.clientY]};
cv.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();but[2]=Math.max(250,Math.min(3500,but[2]*(e.deltaY>0?1.15:.87)))},{passive:false})});
