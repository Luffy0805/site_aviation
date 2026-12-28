#!/usr/bin/env python3
"""Repère les risques de collision entre feuilles de style (tout est global).
Usage : python3 tools/check_css.py
 - classes simples (.nom) définies dans plusieurs fichiers, avec des déclarations différentes
 - classes à nom très court (≤ 3 lettres), qui entrent facilement en conflit
 - règles globales sur input / select / button qui s'imposent à toutes les pages"""
import re, pathlib, collections
SRC = pathlib.Path(__file__).resolve().parent.parent / "src"
files = [l.strip() for l in (SRC / "manifest.txt").read_text(encoding="utf-8").splitlines() if l.strip().endswith(".css")]
defs = collections.defaultdict(lambda: collections.defaultdict(set))
glob = []
for f in files:
    css = re.sub(r"/\*.*?\*/", "", (SRC / f).read_text(encoding="utf-8"), flags=re.S)
    for sel, body in re.findall(r"(?:^|\})\s*([^{}@][^{}]*)\{([^{}]*)\}", css):
        for s in sel.split(","):
            s = s.strip()
            m = re.fullmatch(r"\.([A-Za-z][\w-]*)", s)
            if m:
                defs[m.group(1)][f].add(re.sub(r"\s+", "", body))
            if re.fullmatch(r"(input|select|button|textarea)(\[[^\]]+\])?", s) and ("min-width" in body or "padding" in body or "width" in body):
                glob.append((f, s, body.strip()[:80]))
print("== Classes définies dans plusieurs feuilles avec des déclarations différentes")
n = 0
for c, d in sorted(defs.items()):
    if len(d) > 1 and len({frozenset(v) for v in d.values()}) > 1:
        n += 1; print("  .%s : %s" % (c, ", ".join(sorted(x.split("/")[-1] for x in d))))
print("  (%d)" % n)
print("== Classes très courtes (≤ 3 lettres)")
short = sorted(c for c in defs if len(c) <= 3)
print("  " + " ".join("." + c for c in short) + "  (%d)" % len(short))
print("== Règles globales sur les champs de formulaire")
for f, s, b in glob: print("  %s : %s { %s }" % (f.split("/")[-1], s, b))
