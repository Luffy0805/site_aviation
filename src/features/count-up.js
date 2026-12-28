/* ===== Chiffres clés : tous les nombres comptent depuis zéro à l'arrivée sur la page =====
   Chaque nombre d'une tuile est animé sur place ; le texte autour (« plus de », « h », « M$ »…) reste fixe.
   Les années (1800-2100) défilent sur 30 ans avant de s'arrêter. */
if(!RM){const NRX=/(\d{1,3}(?:[\u00a0\u202f ]\d{3})+|\d+)(?:,(\d+))?/g,
 grp=(s,sep)=>sep?s.replace(/\B(?=(\d{3})+(?!\d))/g,sep):s,
 draw=(b,k)=>{let o="",l=0;for(const p of b._p){o+=b._raw.slice(l,p.s);if(p.yr)o+=Math.round(p.n-30*(1-k));else{const v=p.n*k;let s=p.d?v.toFixed(p.d.length):String(Math.round(v)),i=s,f="";if(p.d){[i,f]=s.split(".");f=","+f}o+=grp(i,p.sep)+f}l=p.e}b.textContent=o+b._raw.slice(l)},
 count=b=>{const t0=performance.now(),tok=b._k=(b._k||0)+1;(function st(t){if(b._k!==tok)return;const k=Math.min((t-t0)/1500,1);draw(b,1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(st);else b.textContent=b._raw})(t0)};
 document.querySelectorAll(".nums b").forEach(b=>{if(b.dataset.n)return;const raw=b.textContent.trim();const P=[];let m;NRX.lastIndex=0;
  while((m=NRX.exec(raw))){const ip=m[1].replace(/[\u00a0\u202f ]/g,""),n=parseFloat(ip+(m[2]?"."+m[2]:""));P.push({s:m.index,e:m.index+m[0].length,n:n,d:m[2]||"",sep:(m[1].match(/[\u00a0\u202f ]/)||[""])[0],yr:!m[2]&&/^\d{4}$/.test(ip)&&n>=1800&&n<=2100})}
  if(!P.length)return;b._p=P;b._raw=raw;draw(b,0);FX.add(b,count,e=>{e._k=(e._k||0)+1;draw(e,0)})})}
