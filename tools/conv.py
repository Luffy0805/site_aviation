import glob,re,numpy as np
from PIL import Image,ImageDraw
V=[];F=[];M=[];names=[];cur=0
for l in open('obj/Aeroport+Lille.obj',encoding='utf-8',errors='ignore'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='usemtl':
        n=l[7:].strip()
        if n not in names: names.append(n)
        cur=names.index(n)
    elif p[0]=='f':
        i=[int(a.split('/')[0]) for a in p[1:]]; i=[k-1 if k>0 else len(V)+k for k in i]
        for j in range(1,len(i)-1): F.append((i[0],i[j],i[j+1])); M.append(cur)
V=np.array(V,np.float32);T=V[np.array(F)];M=np.array(M)
def coul(n):
    n=n.lower()
    for k,c in [('vitre','#7fe0ff'),('porte','#bfe6ff'),('herbe','#10294a'),('champ','#0d2240'),('goudron_blanc','#e8eef8'),('blanc','#cfdcf2'),('jaune','#ffb347'),('rouge','#ff7a7a'),('goudron','#3a5a8c'),('béton','#55769f'),('parking','#2f4d7a'),('toit','#5b86c4'),('bardage','#6f93c4'),('mur','#8fb0dd'),('noir','#14223c'),('ombre','#14223c'),('eau','#1b4f86'),('bassin','#1b4f86'),('bark','#1c3a5e')]:
        if k in n: return c
    return '#6a8cbc'
C=[coul(n) for n in names]
