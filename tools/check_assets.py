#!/usr/bin/env python3
"""Contrôle des images : python3 tools/check_assets.py chemin/vers/images
Signale : photos déclarées dans src/data/photos.js mais absentes ; images du dossier jamais déclarées ;
faux formats (extension .jpg mais contenu AVIF/WebP) ; ratios déclarés ≠ ratios réels (balise EXIF comprise)."""
import os,re,sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(here);img=sys.argv[1]
src=open(os.path.join(root,'src/data/photos.js'),encoding='utf-8').read()
allsrc=''.join(open(os.path.join(dp,f),encoding='utf-8',errors='ignore').read() for dp,_,fs in os.walk(os.path.join(root,'src')) for f in fs if f.endswith(('.js','.html')))
decl=re.findall(r'\["([^"]+\.(?:jpg|jpeg|png|webp|avif))","[^"]*",([0-9.]+)',src)
miss=[];badr=[];fake=[]
for f,r in decl:
    p=os.path.join(img,f)
    if not os.path.exists(p): miss.append(f);continue
    im=Image.open(p);w,h=im.size
    if im.getexif().get(274) in (5,6,7,8): w,h=h,w
    if abs(w/h-float(r))>0.01: badr.append((f,r,round(w/h,3)))
used=set(f for f,_ in decl)|set(re.findall(r'images/([^"\'`)]+?\.(?:jpg|jpeg|png|webp|avif))',allsrc))|set(re.findall(r'"((?:[a-z0-9-]+/)[^"]+?\.(?:jpg|jpeg|png|webp|avif))"',allsrc))
unused=[];
for dp,_,fs in os.walk(img):
    for x in fs:
        rel=os.path.relpath(os.path.join(dp,x),img).replace(os.sep,'/')
        if rel.startswith(('aeroports','hd','accueil')):continue
        if rel not in used: unused.append(rel)
        h=open(os.path.join(dp,x),'rb').read(12)
        ext=x.rsplit('.',1)[-1].lower()
        real='jpg' if h[:2]==b'\xff\xd8' else 'png' if h[:4]==b'\x89PNG' else 'webp' if b'WEBP' in h else 'avif' if b'ftypavif' in h else '?'
        if real!='?' and real!=('jpg' if ext=='jpeg' else ext): fake.append((rel,'contenu '+real))
for t,l in (('Photos déclarées mais absentes',miss),('Ratios déclarés ≠ réels',badr),('Images jamais déclarées',unused),('Extension ≠ contenu réel',fake)):
    print('==',t,'(%d)'%len(l));[print('  ',x) for x in l]
