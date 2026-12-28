# Aérothèque — guide d’utilisation

Encyclopédie de l’aviation qui fonctionne en local, sans connexion ni installation.

## Démarrer
1. Décompresser `aviation-site.zip`.
2. Décompresser `images.zip` et placer le dossier `images/` **à côté de `index.html`** (il remplace l’ancien).
3. Double-cliquer sur `index.html` (testé avec Chrome).

## Se repérer
- **Militaire** : avions de combat ; armement, opérations et patrouilles ; transport, ravitaillement et drones ; bases et porte-avions ; constructeurs.
- **Civil** : constructeurs, compagnies et aéroports ; fiches d’avions ; avions spécialisés.
- **Comprendre** : comprendre le vol ; les chiffres ; histoire et sécurité ; quiz et sources.
- **Rechercher** (Ctrl K) pour aller directement à un sujet.
- Le bouton **Papier** passe en thème clair.

## Utiliser les pages interactives
| Page | Geste |
|---|---|
| Atmosphère | Faire glisser le rond orange de l’ascenseur vers le haut ou le bas |
| Rayon d’action | Choisir un départ, puis des avions dans la liste (Civil / Militaire, recherche) ; les aéroports atteints s’allument |
| Ordres de grandeur | Choisir des avions à dessiner à l’échelle ; onglets Vitesse, Altitude, Masse, Envergure |
| Cet avion peut-il décoller ici ? | Avion à gauche, piste et conditions en dessous ; la piste bleue sert de référence |
| Aérodynamique | Curseur d’altitude pour le vol plané |
| Frise Histoire | Cliquer sur une date pour sa photo et son détail |
| Accidents | Cliquer sur un point ; les flèches ‹ › passent d’un accident à l’autre au même endroit |

## Lire les chiffres
Une astérisque (*) signale une valeur non recoupée. La page **Sources** donne le détail.

## Modifier le site
Voir `DEVELOPPEUR.md`. Après une modification dans `src/` : `python3 build.py --check`.
