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
| Atmosphère | Faire glisser le rond orange de l’ascenseur ; température, pression, densité et Mach suivent |
| Rotation d’un avion | Choisir un avion, lancer la lecture : les véhicules se placent autour de l’avion, la frise donne les temps |
| Lutte contre les incendies | Choisir l’avion et la distance au feu pour animer la noria ; le détail vol + temps au sol s’affiche |
| Les G et l’éjection | Curseur du g-mètre ; bouton « Voir au ralenti » pour l’éjection |
| Rayon d’action | Choisir un départ, puis des avions dans la liste (Civil / Militaire, recherche) ; les aéroports atteints s’allument |
| Ordres de grandeur | Choisir des avions à dessiner à l’échelle ; onglets Vitesse, Altitude, Masse (cliquer un avion pour le peser), Envergure ; sur le cadran, pointer une aiguille ou un nom affiche le mobile et sa vitesse |
| Aéroports | Podium, pistes à l’échelle, cadence des mouvements, passagers par avion et poids des aéroports français |
| Cet avion peut-il décoller ici ? | Avion à gauche, piste et conditions en dessous ; la piste bleue sert de référence |
| Aérodynamique | Curseur d’altitude pour le vol plané |
| Frise Histoire | Cliquer sur une date pour sa photo et son détail |
| Accidents | Cliquer sur un point ; les flèches ‹ › passent d’un accident à l’autre au même endroit |

## Lire les chiffres
Une astérisque (*) signale une valeur non recoupée. La page **Sources** donne le détail. Dernier recoupement (29 décembre 2026) : ravitaillement, MQ-9, masses du Typhoon, plafonds du SR-71 et du U-2, flotte française contre les feux, An-225, finesse du Concorde, masses du Gripen E, record de Stapp, plusieurs dates de la frise, patrouilles, 777X, principaux accidents, convoyage du Mirage 2000, dix bilans de plus sur la carte et temps de rotation. Puis 24 autres bilans d’accidents.

## Modifier le site
Voir `DEVELOPPEUR.md`. Après une modification dans `src/` : `python3 build.py --check`.

## Le ciel selon l’heure
En thème « Plan bleu », le fond suit l’horloge de l’ordinateur (aube, jour, crépuscule, nuit étoilée), en fondu continu. Le thème « Papier » ne change pas.

## Airbus A350
Menu Civil › Avions › A350. L’A350-900 figure aussi dans le comparateur et les ordres de grandeur.

## Parler à la radio
Menu Comprendre : épeler un texte, codes 7700/7600/7500, échange tour–pilote.

## Marquages d’une piste
Menu Comprendre : le curseur de pente change les feux PAPI.

## ILS
Menu Comprendre : faisceaux à manipuler, catégories, étapes d’une approche.

## Piste en 3D
Cliquer un élément (liste ou dessin) pour zoomer, glisser pour tourner, molette pour le zoom, bouton Jour ou nuit.

## Que se passe-t-il si… ?
Menu Comprendre : quatre scénarios animés ; les étapes défilent seules ou se choisissent d’un clic.

## Météo et aile
Menu Comprendre : trois phénomènes, curseurs d’intensité et d’incidence.
