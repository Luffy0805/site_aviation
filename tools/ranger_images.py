#!/usr/bin/env python3
"""Range ton ancien dossier images/ (à plat) dans l'arborescence propre : images/<page>/<nom-propre>.<ext>.
Ne fait que DÉPLACER et RENOMMER : les fichiers ne sont jamais ouverts, recompressés ni modifiés.
Usage :  python3 tools/ranger_images.py chemin/vers/images
Idempotent : un fichier déjà rangé est ignoré. Les accents « #U00e9 » des zips sont décodés.
Pour une nouvelle photo, ajoute-la directement dans images/<page>/ en kebab-case (ex. images/canadair/cl-415-ecopage.jpg).
"""
import json, os, re, shutil, sys
dossier = sys.argv[1] if len(sys.argv) > 1 else "images"
carte = json.load(open(os.path.join(os.path.dirname(__file__), "images_mapping.json"), encoding="utf-8"))
dec = lambda n: re.sub(r"#U([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), n)
fait = reste = 0
for nom in sorted(os.listdir(dossier)):
    p = os.path.join(dossier, nom)
    if os.path.isfile(p) and dec(nom) in carte:
        cible = os.path.join(dossier, carte[dec(nom)])
        os.makedirs(os.path.dirname(cible), exist_ok=True)
        if not os.path.exists(cible): shutil.move(p, cible); fait += 1
    elif os.path.isfile(p): reste += 1; print("non reconnue, laissée en place :", nom)
aero = os.path.join(dossier, "airport")
if os.path.isdir(aero) and not os.path.exists(os.path.join(dossier, "aeroports")):
    os.rename(aero, os.path.join(dossier, "aeroports")); print("airport/ renommé en aeroports/")
print(fait, "fichiers rangés,", reste, "non reconnus")
