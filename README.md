# Mon aviation : projet

Encyclopédie personnelle sur l'aviation. **`index.html` est généré** : on édite `src/`, puis on lance `python3 build.py`.
Le site s'ouvre en local (double-clic), sans serveur, à côté du dossier `images/`.

```
build.py             assemble src/ en index.html (Python 3, rien à installer)  ·  --check vérifie le JS avec node
index.html           livrable (généré)
images/              tes photos, rangées par page : images/<page>/<nom-en-kebab-case>.<ext> (octets identiques à tes originaux)
src/
  index.template.html  squelette : repère <!--@include fichier--> , <!--@css--> , <!--@js-->
  manifest.txt         ORDRE de chargement des feuilles de style et des scripts (il compte, voir plus bas)
  partials/            morceaux de page communs : barre, héros, accueil, pied de page, pop-ups
  pages/<id>/          une page statique = page.html + page.js (+ gros plans SVG à part)
  fiches/<id>.js       une fiche (avion, constructeur…) : contenu ET graphiques au même endroit
  components/          briques réutilisables : frise HT, plan zoomable BLUEPRINT, graphiques (BARS, DONUT, LINE, SCAT…)
  core/                socle : $, liens {id|texte}, routeur, loupe, menus, création des fiches
  features/            effets et comportements : curseur, photos, visionneuse, transitions, bento, animations des plans
  data/                données volumineuses ou partagées : rubriques, aéroports, photos, séries communes
  css/                 17 feuilles, de 01-base à 17-effects (les plus tardives surchargent les premières)
tools/regression/    test automatique avant/après (voir son README)
```

## Recettes
- **Changer le nom du site** : `src/site.txt` (une ligne), puis `python3 build.py`.
- **Mettre à jour une date de valeurs** : `src/data/maj.js` (un seul fichier, une ligne par page : `d` date, `h` historique, `c` constantes, `t` à renseigner).
- **Ajouter une fiche** (page générée) : crée `src/fiches/mon-avion.js` avec `FI.push({id, c:"militaire", t, d, sub, pres, spec, tl, see, charts(){ ADDTOP(...); ADD(...) }})`, ajoute la ligne dans `manifest.txt` **avant** `core/fiches-boot.js`, puis ajoute `["mon-avion"]` dans `CAT` (`core/menus.js`). La carte d'accueil et la loupe se créent toutes seules (`hide:1` = pas de carte d'accueil).
- **Ajouter une page statique** : `src/pages/<id>/page.html` (une `<section id="<id>">`), un `page.js`, une ligne `<!--@include pages/<id>/page.html-->` dans `index.template.html`, les lignes du manifest, une entrée dans `data/rubriques.js`.
- **Ajouter des photos à une page** : `data/photos.js`.
- **Modifier un gros plan** : `src/pages/rafale/plan-trois-vues.svg`, etc. (plus besoin d'ouvrir un fichier de 1,6 Mo).

## Pourquoi pas de modules ES ?
Chrome bloque `import` et `fetch` entre fichiers ouverts en `file://`. Les scripts sont donc concaténés dans une seule balise, en **variables globales**, dans l'ordre du manifest : un `const` doit être défini avant d'être lu (les `function` sont remontées, pas les `const`).

## Ordre des écouteurs « hashchange » (important)
Dans le manifest : `photos` → `history` → `focus` → `page-transition`. Le décodage des titres et le focus sur une fiche sont maintenant appelés par `go()` après le changement de page (`features/page-transition.js`).

## Images
- Une photo vit dans `images/<id de la page>/` (ex. `images/porte-avions/rafale-m-catapultage.jpg`). Les aéroports sont dans `images/aeroports/<iata>.jpg` (originaux 8192 px facultatifs dans `images/aeroports/hd/`). Photo d'accueil facultative : `images/accueil/hero.jpg`.
- Pour ranger un ancien dossier à plat : `python3 tools/ranger_images.py images` (déplace et renomme seulement, ne touche jamais aux octets).
- Une photo s'ajoute à une page dans `src/data/photos.js` : `[fichier, légende, ratio, position, largeur]`.

## Photos attendues (se placent toutes seules dès que le fichier existe, sinon rien ne s'affiche)
`patrouilles/frecce-tricolori.jpg`, `patrouilles/snowbirds.jpg`, `patrouilles/f-16-viper-demo-team.jpg`, `patrouilles/f-35a-demo-team.jpg`, `dash8/dash-8-q400-mr.jpg`.
Autres idées (à enregistrer dans `src/data/photos.js` à l'arrivée) : `incendie/dc-10-air-tanker.jpg`, `incendie/boeing-747-supertanker.jpg`, `incendie/a400m-largage.jpg`, `incendie/helicoptere-bambi-bucket.jpg`, `incendie/pelicandrome.jpg`, `northrop/b-21-raider.jpg`, `b777/boeing-777-300er.jpg`.

## Ajouts récents

- Pages `an225`, `aero` (aérodynamique), `compar` (comparateur) et `sources` (fiabilité) ; la frise est dans `records`.
- Glossaire en infobulle : termes dans `src/data/glossaire.js`.
- Calque papier : bouton dans l’en-tête (`src/features/theme.js`) ; couleurs générées par `tools/paper.py`, retouches dans `src/css/19-paper.css`.
- Carte des accidents : données dans `src/data/accidents.js`.
- `python3 tools/check_css.py` signale les classes CSS qui risquent d’entrer en conflit.
