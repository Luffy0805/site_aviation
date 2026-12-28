#!/usr/bin/env python3
"""Compacte les attributs d="…" des SVG sans modifier une seule coordonnée :
retire les espaces inutiles et les lettres de commande répétées (répétition implicite).
Vérifie l'équivalence (mêmes commandes, mêmes nombres, même texte de chaque nombre) avant d'écrire.
Usage : python3 tools/compact_svg.py fichier.svg [...]"""
import re,sys
TOK=re.compile(r'([A-Za-z])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)')
ARGS=dict(M=2,L=2,H=1,V=1,C=6,S=4,Q=4,T=2,A=7,Z=0)
def parse(d):
    out=[];cmd=None
    for m in TOK.finditer(d):
        if m.group(1): cmd=m.group(1);out.append([cmd,[]]);continue
        if not out: raise ValueError
        out[-1][1].append(m.group(2))
    return out
def expand(items):
    r=[]
    for c,nums in items:
        n=ARGS[c.upper()]
        if n==0: r.append((c,()));continue
        for i in range(0,len(nums),n):
            cc=c
            if i>0: cc={'M':'L','m':'l'}.get(c,c)   # M suivi de paires = L implicites
            r.append((cc,tuple(nums[i:i+n])))
    return r
def ser(items):
    s='';prevc=None;last=None
    for c,nums in items:
        n=ARGS[c.upper()]
        if n==0: s+=c;prevc=c;last=None;continue
        first=True
        for i in range(0,len(nums),n):
            grp=nums[i:i+n]
            if i==0:
                if c==prevc and c not in 'Mm' : pass   # commande identique : lettre omise
                else: s+=c;last=None
            for g in grp:
                if last is not None and not (g.startswith('-') or (g.startswith('.') and '.' in last)): s+=' '
                s+=g;last=g
        prevc=c
    return s
def compact_d(d):
    items=parse(d);new=ser(items)
    assert expand(parse(new))==expand(items),'équivalence rompue'
    return new
def run(f):
    s=open(f,encoding='utf-8').read();n0=len(s)
    s=re.sub(r'(\sd=")([^"]*)(")',lambda m:m.group(1)+compact_d(m.group(2))+m.group(3) if re.fullmatch(r'[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]*',m.group(2)) and ',' not in m.group(2) else m.group(0),s)
    open(f,'w',encoding='utf-8').write(s);return n0,len(s)
if __name__=='__main__':
    for f in sys.argv[1:]:
        a,b=run(f);print(f,a,'->',b,'(%.1f %%)'%(100*(1-b/a)))
