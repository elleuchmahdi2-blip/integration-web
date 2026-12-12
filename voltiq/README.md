# VOLTIQ — boutique tech fictive

Site e-commerce de démonstration pour ordinateurs et accessoires, réalisé en HTML5, CSS3 et JavaScript natif (modules ES), sans framework ni backend.

## Lancer

Sur Windows, double-cliquer **`Lancer VOLTIQ.bat`** (Node.js doit être installé). Le script démarre un serveur statique local puis ouvre `http://127.0.0.1:4173`; fermer sa fenêtre pour arrêter le serveur. Cette méthode active toutes les interactions ES modules (panier, filtres, menu et thème). Le thème possède aussi un secours si `index.html` est ouvert directement, mais les autres modules ES nécessitent le serveur local.

## Pages

- `index.html` — accueil éditorial, catégories et sélection
- `produits.html` — catalogue de six articles, filtres et tri par prix
- `produit.html` — détail du Voltiq Pro 16
- `produit-clavier.html`, `produit-casque.html`, `produit-souris.html`, `produit-tour.html`, `produit-ecran.html` — fiches distinctes pour les cinq autres articles
- `a-propos.html` — vision de la boutique
- `contact.html` — formulaire de démonstration sans envoi
- `mentions.html` — informations et limites du prototype

Panier stocké localement, thème clair/sombre, menu mobile/tablette, annonce de confirmation. Les liens de navigation passent en ligne sur desktop; le panneau mobile s’ouvre au clic et se ferme avec Échap, un clic extérieur ou l’activation d’un lien. Aucun paiement, commande, transmission de formulaire ou stock réel n’existe. Tous prix, marques, caractéristiques, évaluations et conditions affichés sont fictifs. Les photos catalogue sont responsives et optimisées. La photo du clavier fournie pour le projet est recadrée et stockée en WebP/JPEG local avec `srcset`; les autres produits utilisent des images Unsplash redimensionnées par leur CDN et nécessitent une connexion Internet. Les SVG originaux restent disponibles dans `assets/images` comme ressources locales de secours/documentation.

## Arborescence

```text
voltix/
├── index.html, produits.html, produit*.html
├── a-propos.html, contact.html, mentions.html
├── css/main.css, reset.css, tokens.css, base.css, layout.css
│   ├── components/{navigation,bouton,carte-produit,filtres,panier,formulaire,pied-de-page}.css
│   └── utilities.css
├── js/app.js, js/fallback.js · data/produits.json · serve.mjs
├── assets/images/*.svg · assets/voltiq.svg
└── docs/*.md
```

Lire le cahier des charges et les rapports dans `docs/`. Le CSS suit le découpage illustré : `main.css` déclare les couches et importe chaque partie dans son layer dédié. Les captures et audits W3C/Axe restent à effectuer. Le travail est individuel; ne simulez pas les membres du groupe ou un historique de commits partagé. Demandez à l’enseignant de valider la modalité solo, puis initialisez et publiez le dépôt sous votre propre identité.

Les versions Word mises en page sont les fichiers `*-style-photo.docx` dans `docs/`.

Photo du clavier : image fournie par l’utilisateur, recadrée et optimisée en WebP et JPEG, avec variantes responsives dans `assets/images`. Les autres photos utilisent des URL Unsplash avec `srcset` et des variantes AVIF/JPEG. Les images hors écran sont chargées avec `loading="lazy"`; les dimensions sont indiquées pour limiter les déplacements de mise en page. Le fichier `assets/icons.svg` regroupe les icônes SVG locales de l’interface. La feuille de tokens définit une seule famille de police, avec une police générique de secours. Crédits photo : [Mahavir Shah](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-desk-gtZxq2Rpa_Y), [C D-X](https://unsplash.com/photos/black-level-wireless-headphones-on-yellow-surface-PvIz8BmuwDw), [Oscar Ivan Esquivel Arteaga](https://unsplash.com/fr/photos/photo-en-gros-plan-dune-souris-sans-fil-grise-et-noire-ZtxED1cpB1E). Les images sont présentées comme illustrations génériques des catégories de produits fictifs.
