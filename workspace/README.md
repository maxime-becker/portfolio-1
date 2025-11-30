# Maxime Becker — Portfolio (Mode / Objets)

Site statique en noir et blanc, police **OCRB** (non fournie ici), destiné à présenter un portfolio d'artiste de mode. Navigation minimaliste inspirée de sites WP très dépouillés, avec rendu 3D des modèles `.obj` via **three.js**.

## Structure

- `index.html` — page d'accueil (hero, grid Projects, Galleries, Shop).
- `projects.html` — grille 2x2 de cartes larges listant les 4 projets.
- `galerie.html` — toutes les photos des 4 projets mélangées.
- `shop.html` — boutique capsule avec les visuels `images/boutique/`.
- `project-p1.html` à `project-p4.html` — pages projets individuelles avec galerie + viewer OBJ.
- `about.html` — page profil avec la photo `images/artiste/profile.jpg`.
- `styles.css` — base UI noir & blanc (police OCRB + variantes mono).
- `scripts/main.js` — interactions (menu, dropdown) et viewer OBJ (three.js + OBJLoader + OrbitControls).
- `images/` — assets fournis (`projects/p1..p4` + `artiste/profile.jpg`).

## Rendu OBJ (three.js)

Chaque bloc avec `data-obj-src` instancie un viewer `OBJLoader` + `OrbitControls` (rotation auto + lumière directionnelle). Les modèles sont cherchés dans `images/projects/<pid>/art.obj`.

## Lancer le site

Site statique, aucune dépendance Node.

```bash
# depuis la racine du repo
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Police

La CSS référence `OCRB` via `@font-face local`. Ajouter votre fichier de police si besoin (`fonts/OCRB.woff2` + mise à jour du `src:`) pour un rendu fidèle.

## Navigation rapide

- Brand en haut à gauche, menu en haut à droite (`Projects` dropdown, `Galerie`, `About`, `Shop`).
- Sections ancrées : `#projects`, `#galerie`, `#shop` sur `index.html`.
- Design responsive (menu coulissant sur mobile).

## Ajustements possibles

- Mettre à jour les textes placeholders (FR/EN), les lieux/dates, et la liste des projets dans le dropdown.
- Changer la palette (actuellement fond clair, traits noirs) ou densifier le layout si besoin.
