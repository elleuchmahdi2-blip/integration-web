# VOLTIQ — boutique tech fictive

Site e-commerce de démonstration pour ordinateurs et accessoires, réalisé en HTML5, CSS3 et JavaScript natif (modules ES), sans framework ni backend.

## Lancer

Depuis ce dossier, lancer **`node serve.mjs`** (Node.js 18+ requis), puis ouvrir `http://127.0.0.1:4173`; `Ctrl+C` arrête le serveur. L’extension Live Server de VS Code fonctionne aussi. Cette méthode active toutes les interactions ES modules (panier, filtres, menu et thème). Le thème possède aussi un secours si `index.html` est ouvert directement, mais les autres modules ES nécessitent le serveur local.

## Pages

- `index.html` — accueil éditorial, catégories et sélection
- `produits.html` — catalogue de six articles, filtres et tri par prix
- `produit.html` — détail du Voltiq Pro 16
- `produit-clavier.html`, `produit-casque.html`, `produit-souris.html`, `produit-tour.html`, `produit-ecran.html` — fiches distinctes pour les cinq autres articles
- `a-propos.html` — vision de la boutique
- `contact.html` — formulaire de démonstration sans envoi
- `mentions.html` — informations et limites du prototype

Panier stocké localement, thème clair/sombre, menu mobile/tablette, annonce de confirmation. Les liens de navigation passent en ligne sur desktop; le panneau mobile s’ouvre au clic et se ferme avec Échap, un clic extérieur ou l’activation d’un lien. Aucun paiement, commande, transmission de formulaire ou stock réel n’existe. Les prix, caractéristiques, évaluations et conditions affichés sont fictifs; les noms de marques réelles ne servent que d’exemples de catalogue, sans lien avec ces marques. Les photos catalogue sont responsives et optimisées. La photo du clavier fournie pour le projet est recadrée et stockée en WebP/JPEG local avec `srcset`; les autres produits utilisent des images Unsplash redimensionnées par leur CDN et nécessitent une connexion Internet. Les SVG originaux restent disponibles dans `assets/images` comme ressources locales de secours/documentation.

## Arborescence

```text
voltiq/
├── index.html, produits.html, produit*.html
├── a-propos.html, contact.html, mentions.html
├── css/main.css, reset.css, tokens.css, base.css, layout.css
│   ├── components/{navigation,bouton,carte-produit,filtres,panier,formulaire,pied-de-page}.css
│   └── utilities.css
├── js/app.js, js/fallback.js · data/produits.json · serve.mjs
├── assets/images/*.svg · assets/voltiq.svg
└── README.md
```

Le cahier des charges et les rapports (`.docx`) sont à la racine du dépôt, avec le README de présentation. Le CSS suit le découpage illustré : `main.css` déclare les couches et importe chaque partie dans son layer dédié. Les captures et audits W3C/Axe restent à effectuer. Projet réalisé en binôme par Mahdi Elleuch et Mohamed Trigui.

Photo du clavier : image fournie par l’utilisateur, recadrée et optimisée en WebP et JPEG, avec variantes responsives dans `assets/images`. Les autres photos utilisent des URL Unsplash avec `srcset` et des variantes AVIF/JPEG. Les images hors écran sont chargées avec `loading="lazy"`; les dimensions sont indiquées pour limiter les déplacements de mise en page. Les icônes de l’en-tête (menu, thème, panier) sont en SVG inline; `assets/icons.svg` regroupe celles des catégories. La feuille de tokens définit une seule famille de police, avec une police générique de secours. Crédits photo : [Mahavir Shah](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-desk-gtZxq2Rpa_Y), [C D-X](https://unsplash.com/photos/black-level-wireless-headphones-on-yellow-surface-PvIz8BmuwDw), [Oscar Ivan Esquivel Arteaga](https://unsplash.com/fr/photos/photo-en-gros-plan-dune-souris-sans-fil-grise-et-noire-ZtxED1cpB1E). Les images sont présentées comme illustrations génériques des catégories de produits fictifs.
