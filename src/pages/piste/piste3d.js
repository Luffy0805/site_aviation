/* ===== Lille-Lesquin en 3D (WebGL, sans bibliothèque) : modèle, marquages de la piste 26, trafic ===== */
addEventListener("load",()=>{const cv=document.getElementById("p3-c"),gl=cv.getContext("webgl"),info=document.getElementById("p3-i"),list=document.getElementById("p3-l");
if(!gl){info.textContent="La 3D (WebGL) n’est pas disponible dans ce navigateur.";return}
const M=(x,y)=>[x-800,(400-y)*1.25],A=M(1515,369),Bo=M(60,694),LG=Math.hypot(Bo[0]-A[0],Bo[1]-A[1]),d0=[(Bo[0]-A[0])/LG,(Bo[1]-A[1])/LG],ya0=Math.atan2(d0[0],d0[1]),k=LG/3000;
/* local (travers, le long depuis le seuil 26) vers le plan de l’aéroport */
const L=(x,z)=>[A[0]+d0[0]*z*k+d0[1]*x*.75,A[1]+d0[1]*z*k-d0[0]*x*.75];
const Q=(x1,x2,z1,z2)=>[[x1,z1],[x2,z1],[x2,z2],[x1,z2]],R=(a,b,s)=>{const r=[];for(let v=a;v<=b;v+=s)r.push(v);return r},W="#f2f6ff",V="#3dff9a",RO="#ff4545",J="#ffd23f",B="#4a7dff";
const pair=(x1,x2,z1,z2)=>[Q(x1,x2,z1,z2),Q(-x2,-x1,z1,z2)];
const E=[
["Vue d’ensemble","Lille-Lesquin, piste 08/26, son aérogare, sa tour et un trafic fictif.",[0,700,1700,1.2,.6],[],[]],
["Seuil de piste","Début de la partie utilisable à l’atterrissage. Le nombre de bandes indique la largeur : 4 pour 18 m, 8 pour 30 m, 12 pour 45 m, 16 pour 60 m.",[0,30,150,0,.7],R(0,5,1).flatMap(k=>pair(2+k*3.4,3.8+k*3.4,6,36)),[]],
["Numéro de piste","Orientation magnétique divisée par dix : 26 à Lille pour un cap proche de 260°. L’autre sens porte 08. Pistes parallèles : L, C, R.",[0,65,110,0,1.1],[[-8,48,-2,51],[-8,48,-6,57],[-8,55.5,-2,58.5],[-4,57,-2,66],[-8,63,-2,66],[2,63,8,66],[2,48,4,66],[2,48,8,51],[6,48,8,58],[2,55.5,8,58]].map(a=>Q(a[0],a[2],a[1],a[3])),[]],
["Axe de piste","Bandes et espaces réguliers : un cycle mesure de 50 à 75 m. Largeur d’au moins 0,90 m en catégories II et III.",[0,1200,260,.25,.5],R(90,2850,60).map(z=>Q(-.45,.45,z,z+30)),[]],
["Bandes latérales","Deux lignes continues qui marquent la largeur. Obligatoires sur une piste d’approche de précision.",[22,700,220,-.5,.55],pair(21.4,22.3,0,3000),[]],
["Point cible","Deux grands rectangles de 45 m, à 400 m du seuil sur une piste de plus de 2 400 m (300 m sinon). Le PAPI s’aligne dessus.",[0,420,210,0,.65],pair(9,18,400,445),[]],
["Zone de toucher","Paires de bandes qui jalonnent la distance après le seuil, de moins en moins nombreuses.",[0,450,520,.3,.7],[[150,3],[300,3],[550,2],[700,2],[850,1]].flatMap(([z,n])=>R(0,n-1,1).flatMap(k=>pair(9+k*3,10.8+k*3,z,z+22))),[]],
["Feux de bord","Blancs, espacés régulièrement. Jaunes sur les 600 derniers mètres pour annoncer la fin.",[20,2500,650,.5,.35],[],R(0,3000,60).flatMap(z=>[-24,24].map(x=>[x,z,z>=2400?J:W]))],
["Feux de seuil et de fin","Verts au seuil, vus de l’approche ; rouges à l’extrémité. Souvent le même feu, bicolore.",[0,0,170,0,.35],[],R(-22,22,3.7).flatMap(x=>[[x,0,V],[x,3000,RO]])],
["Feux d’axe","Encastrés. Blancs, puis alternés blanc et rouge à partir de 900 m de la fin, rouges sur les 300 derniers mètres.",[0,2450,600,.15,.4],[],R(15,2985,30).map((z,i)=>[1.5,z,z>2700||z>2100&&i%2?RO:W])],
["Feux de la zone de toucher","Barrettes blanches encastrées sur les premières centaines de mètres, utiles par faible visibilité.",[0,400,380,0,.6],[],R(30,900,60).flatMap(z=>[-12,-10.5,-9,9,10.5,12].map(x=>[x,z,W]))],
["Rampe d’approche","Avant le seuil : une ligne de feux sur 900 m, une barre transversale à 300 m et, en catégories II et III, des barrettes rouges près du seuil.",[0,-380,800,.4,.45],[],[...R(-900,-30,30).flatMap(z=>[-2,0,2].map(x=>[x,z,W])),...R(-21,21,3).map(x=>[x,-300,W]),...R(-270,-30,30).flatMap(z=>[-13,-11,11,13].map(x=>[x,z,RO]))]],
["PAPI","Quatre feux à côté de la piste. Deux blancs et deux rouges : bonne pente. Plus de blancs : trop haut. Plus de rouges : trop bas.",[-45,400,120,-.2,.3],[],[-57,-48,-39,-30].map((x,i)=>[x,400,i<2?W:RO])],
["Voie de circulation","Bords bleus, axe vert. Au point d’arrêt, une barre de feux rouges interdit d’entrer sans autorisation.",[80,1500,260,-.7,.65],[Q(22,200,1499.5,1500.5),...[95,98].map(x=>Q(x,x+1.2,1488,1512))],[...R(30,190,12).flatMap(x=>[[x,1486,B],[x,1514,B],[x,1500,V]]),...R(1488,1512,3).map(z=>[91,z,RO])]],
["Antennes ILS","Localizer (gauche et droite) dans l’axe, au-delà du bout de piste ; Glide (haut et bas) sur le côté, près du point cible.",[-40,1700,2600,.9,.5],[Q(-18,18,3300,3308),Q(-124,-116,300,308)],R(-18,18,4).map(x=>[x,3300,J]).concat([[-120,304,J]])]];
const bat=[[430,362,40,40,0,18],[490,350,55,30,0,22],[545,343,45,25,0,16],[1260,165,70,50,0,20],[1320,150,55,45,0,24],[1350,145,35,35,0,18],[470,60,75,18,0,12],[510,105,70,16,0,12]];
/* trajet : [px, py, altitude, durée du tronçon en s] */
const T=[[2150,217,190,0],[1330,404,0,9],[900,502,0,6],[560,580,0,5],[528,478,0,4],[900,395,0,9],[1000,355,0,3],[965,262,0,4],[940,245,0,2],[940,245,0,7],[985,262,0,3],[1000,355,0,3],[1300,312,0,6],[1340,395,0,3],[1500,365,0,4],[1500,367,0,3],[1000,480,0,7],[500,594,55,4],[-500,822,260,8]];
const TT=T.reduce((a,p)=>a+p[3],0);
const pos=t=>{t=((t%TT)+TT)%TT;for(let i=1;i<T.length;i++){if(t<=T[i][3]){const a=T[i-1],b=T[i],k=t/b[3],[x,z]=M(a[0],a[1]),[u,v]=M(b[0],b[1]);let j=i,d=[u-x,v-z];while(!d[0]&&!d[1]&&++j<T.length){const[m,n]=M(T[j][0],T[j][1]);d=[m-u,n-v]}return[x+(u-x)*k,z+(v-z)*k,a[2]+(b[2]-a[2])*k,Math.atan2(d[1],d[0])]}t-=T[i][3]}return[0,0,0,0]};
const F=[[22,0],[16,3],[5,3],[-6,22],[-10,22],[-4,3],[-14,2.500],[-19,9],[-22,9],[-20,0]],FORME=[...F,...F.slice(1,-1).reverse().map(([a,b])=>[a,-b])];
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255);
const prog=gl.createProgram();[[gl.VERTEX_SHADER,"attribute vec3 p,c;uniform vec4 t;uniform vec2 y;uniform float s,r,n;varying vec3 v;void main(){vec3 q=p*s;float a=q.x-t.x,b=q.z-t.y,u=a*cos(y.x)-b*sin(y.x),w=a*sin(y.x)+b*cos(y.x),k=t.z+w*cos(y.y)-q.y*sin(y.y);gl_Position=vec4(1.8*u,3.214*(w*sin(y.y)+q.y*cos(y.y)),1.0025*k-20.,k);gl_PointSize=clamp(900.*r/k,2.5,22.);v=c*n;}"],[gl.FRAGMENT_SHADER,"precision mediump float;varying vec3 v;uniform float o;void main(){float a=1.;if(o>.5){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;a=d<.4?1.:(1.-d)*.7;}gl_FragColor=vec4(v,a);}"]].forEach(([t,src])=>{const h=gl.createShader(t);gl.shaderSource(h,src);gl.compileShader(h);gl.attachShader(prog,h)});gl.linkProgram(prog);gl.useProgram(prog);
const U=n=>gl.getUniformLocation(prog,n),ap=gl.getAttribLocation(prog,"p"),ac=gl.getAttribLocation(prog,"c");gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(ac);gl.enable(gl.DEPTH_TEST);
const buf=(data)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return b};
const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const mp=bin(LILLE[0]),mc=bin(LILLE[1]),mesh=[buf(new Int16Array(mp.buffer)),buf(mc),mp.length/6];
/* géométrie ajoutée : [x,y,z,r,v,b] */
const tri=(o,a,c)=>{const C=rgb(c);for(let i=1;i<a.length-1;i++)for(const p of[a[0],a[i],a[i+1]])o.push(...p,...C)};
const plat=(o,pts,h,c)=>tri(o,pts.map(([x,z])=>[x,h,z]),c),sol=(o,a,h,c)=>plat(o,a.map(p=>M(...p)),h,c);
const voie=(o,a,l,h,c)=>{for(let i=1;i<a.length;i++){const[x,z]=M(...a[i-1]),[u,v]=M(...a[i]),n=Math.hypot(u-x,v-z),ox=(z-v)/n*l/2,oz=(u-x)/n*l/2;plat(o,[[x+ox,z+oz],[u+ox,v+oz],[u-ox,v-oz],[x-ox,z-oz]],h,c)}};
const boite=(o,px,py,l,p,h0,h1,c)=>{const[x,z]=M(px,py),P4=[[x-l/2,z-p/2],[x+l/2,z-p/2],[x+l/2,z+p/2],[x-l/2,z+p/2]];P4.forEach((a,i)=>{const b=P4[(i+1)%4];tri(o,[[a[0],h0,a[1]],[b[0],h0,b[1]],[b[0],h1,b[1]],[a[0],h1,a[1]]],c[i%2])});plat(o,P4,h1,c[2])};
const K=["#3a5f9a","#4d79b8","#6f9fd8"],G=[];
sol(G,[[-400,-300],[2000,-300],[2000,1000],[-400,1000]],-2,"#0d2341");
[[[205,555],[1300,312]],[[318,535],[330,625]],[[528,478],[560,580]],[[800,290],[825,400]],[[965,262],[1000,355]],[[1290,215],[1300,312],[1340,395]],[[450,440],[528,478]]].forEach(a=>voie(G,a,14,.4,"#33507d"));
sol(G,[[400,370],[610,340],[640,415],[450,445]],.5,"#2c4a77");
voie(G,[[30,701],[1545,362]],34,.6,"#2a3b5c");
bat.filter(b=>b[0]<800||b[0]>1200).forEach(b=>boite(G,...b,K));
boite(G,642,290,14,14,0,75,K);boite(G,642,290,34,30,75,92,["#7fe0ff","#a9ecff","#cfe8ff"]);boite(G,642,290,8,8,92,108,["#ff7a45","#ff9a6a","#ffb347"]);
let cam,but,sel=0,nuit=true;
const vue=c=>{const[x,z]=L(c[0],c[1]);return[x,z,Math.max(90,c[2]*k*1.15),ya0+c[3],c[4]]};
E[0][2]=null;const V0=[-60,40,1500,0,.75];
const taxi=E.findIndex(e=>e[0]=="Voie de circulation"),num=E.findIndex(e=>e[0]=="Numéro de piste");E[taxi][3]=[];E[taxi][4]=[];
const marks=i=>{const o=[];E.forEach((e,j)=>e[3].forEach(q=>plat(o,q.map(p=>L(...p)),.9,j==i?"#ffb347":W)));
 const huit=[[-8,48,-2,51],[-8,48,-6,66],[-4,48,-2,66],[-8,63,-2,66],[-8,55.5,-2,58.5],[2,48,8,51],[2,48,4,66],[6,48,8,66],[2,63,8,66]];huit.forEach(a=>plat(o,Q(a[0],a[2],a[1],a[3]).map(([x,z])=>L(-x,3000-z)),.9,W));return o};
const pts=[];E.forEach((e,i)=>e[4].forEach(([x,z,c])=>{const[X,Z]=L(x,z);pts.push([X,2,Z,...rgb(c),i])}));
for(let x=205;x<1300;x+=22){const[a,b]=M(x,555-(x-205)*.222);pts.push([a,2,b+8,...rgb(B),taxi],[a,2,b-8,...rgb(B),taxi])}
const stat=buf(new Float32Array(G));let mk=buf(new Float32Array(marks(0))),mkn=marks(0).length/6;const lum=buf(new Float32Array(pts.flatMap(p=>p.slice(0,6)))),dyn=gl.createBuffer();
const attr=(b,type,stride,offC,cb)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(ap,3,type,false,stride,0);if(cb){gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.vertexAttribPointer(ac,3,gl.UNSIGNED_BYTE,true,3,0)}else gl.vertexAttribPointer(ac,3,type,false,stride,offC)};
const avion=(o,[x,z,h,c],col)=>{const at=(a,b,e)=>[x+(a*Math.cos(c)-b*Math.sin(c)),h+e,z+(a*Math.sin(c)+b*Math.cos(c))];const q=(l,col)=>tri(o,l.map(p=>at(...p)),col);
 q([[24,0,6],[18,3,6],[-18,3,6],[-22,0,6],[-18,-3,6],[18,-3,6]],col);q([[7,2,6],[-7,24,6],[-12,24,6],[-5,2,6]],col);q([[7,-2,6],[-7,-24,6],[-12,-24,6],[-5,-2,6]],col);q([[-14,2,6],[-21,10,6],[-23,10,6],[-20,1,6]],col);q([[-14,-2,6],[-21,-10,6],[-23,-10,6],[-20,-1,6]],col);q([[-13,0,6],[-21,0,18],[-23,0,18],[-21,0,6]],"#ffb347")};
const draw=s=>{const n=nuit?1.15:1.45;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...(nuit?[.015,.04,.1]:[.16,.28,.45]),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform4f(U("t"),cam[0],cam[1],cam[2],0);gl.uniform2f(U("y"),cam[3],cam[4]);gl.uniform1f(U("o"),0);gl.uniform1f(U("n"),n);gl.uniform1f(U("r"),1);
 gl.uniform1f(U("s"),.05);attr(mesh[0],gl.SHORT,6,0,mesh[1]);gl.drawArrays(gl.TRIANGLES,0,mesh[2]);gl.uniform1f(U("s"),1);
 attr(stat,gl.FLOAT,24,12);gl.drawArrays(gl.TRIANGLES,0,G.length/6);attr(mk,gl.FLOAT,24,12);gl.drawArrays(gl.TRIANGLES,0,mkn);
 const o=[];[0,1,2].forEach(i=>avion(o,pos(s+i*TT/3),["#e8eef8","#9fe3ff","#cfd8ff"][i]));gl.bindBuffer(gl.ARRAY_BUFFER,dyn);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW);attr(dyn,gl.FLOAT,24,12);gl.drawArrays(gl.TRIANGLES,0,o.length/6);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U("o"),1);gl.uniform1f(U("n"),1);gl.uniform1f(U("r"),nuit?5:2.5);attr(lum,gl.FLOAT,24,12);gl.drawArrays(gl.POINTS,0,pts.length);gl.disable(gl.BLEND)};
let suivi=false;
const choisir=i=>{sel=i;suivi=false;but=i==0?[...V0]:i==taxi?[...M(1240,330),330,ya0-.6,.7]:vue(E[i][2]);const m=marks(i);gl.deleteBuffer(mk);mk=buf(new Float32Array(m));mkn=m.length/6;info.innerHTML="<h3>"+E[i][0]+"</h3><p>"+E[i][1]+"</p>";[...list.children].forEach((b,j)=>b.classList.toggle("on",j==i))};
const bouton=(t,f)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=f;list.append(b)};
E.forEach((e,i)=>bouton(e[0],()=>choisir(i)));
[["Tour de contrôle",[...M(642,290),380,.5,.35],"La tour surveille la piste et les voies de circulation."],["Aérogare",[150,260,430,-.25,.65],"L’aérogare, ses accès et ses parkings."]].forEach(([t,v,txt])=>bouton(t,()=>{suivi=false;but=[...v];info.innerHTML="<h3>"+t+"</h3><p>"+txt+"</p>"}));
bouton("✈ Suivre un avion",()=>{suivi=true;but=[0,0,420,ya0,.4];info.innerHTML="<h3>Trafic</h3><p>Approche, roulage, stationnement puis décollage.</p>"});
bouton("☀ / ☾ Jour ou nuit",()=>nuit=!nuit);
cam=[...V0];but=[...V0];choisir(0);
const boucle=now=>{if(cv.offsetParent){const s=now/1000;if(suivi){const a=pos(s);but[0]=a[0];but[1]=a[1]}cam=cam.map((c,i)=>c+(but[i]-c)*.07);draw(s)}requestAnimationFrame(boucle)};requestAnimationFrame(boucle);
let dr=null;cv.onpointerdown=e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>dr=null;
cv.onpointermove=e=>{if(!dr)return;but[3]+=(e.clientX-dr[0])*.006;but[4]=Math.max(.15,Math.min(1.5,but[4]+(e.clientY-dr[1])*.004));dr=[e.clientX,e.clientY]};
cv.addEventListener("wheel",e=>{e.preventDefault();but[2]=Math.max(90,Math.min(3500,but[2]*(e.deltaY>0?1.15:.87)))},{passive:false})});
