<div align="center">

<img src="docs/banner.svg" alt="VOLTIQ : la tech, sans compromis. Boutique de démonstration en HTML, CSS et JavaScript natifs" width="100%" />

# VOLTIQ

**Accueil · Catalogue · Fiches produit · Panier · Thème clair/sombre · Contact**

<br />

![HTML5](https://img.shields.io/badge/HTML5-sémantique-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-@layer_·_@container-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-modules_ES-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Sans framework](https://img.shields.io/badge/framework-aucun-101113?style=for-the-badge)
![WCAG](https://img.shields.io/badge/WCAG-2.2_AA-C9F31D?style=for-the-badge&logoColor=black)

![pages](https://img.shields.io/badge/pages-10-6745D5?style=flat-square)
![produits](https://img.shields.io/badge/produits-6-6745D5?style=flat-square)
![composants](https://img.shields.io/badge/composants_CSS-7-6745D5?style=flat-square)
![backend](https://img.shields.io/badge/backend-0-577500?style=flat-square)

**Projet du module Intégration Web · ESC Sfax · 2026–2027**
<br />
Réalisé ensemble par **Mahdi Elleuch** et **Mohamed Trigui**

[Captures](#-captures-décran) · [Fonctionnalités](#-fonctionnalités) · [Design system](#-design-system) · [Architecture](#-architecture) · [Démarrer](#-démarrer-en-1-minute) · [Livrables](#-livrables) · [Feuille de route](#-feuille-de-route)

</div>

<br />

<div align="center">

| 📄 **10 pages** | 🛒 **6 produits** | 🎨 **2 thèmes** | 🧩 **7 composants** | ⚙️ **0 framework** |
|:---:|:---:|:---:|:---:|:---:|
| accueil, catalogue, 6 fiches, contact… | catalogue JSON + HTML de secours | clair et sombre, choix mémorisé | bouton, carte, nav, filtres, panier… | HTML, CSS, JS natifs |

</div>

---

## 💡 Le concept

**VOLTIQ** est une boutique tech **fictive** (ordinateurs, périphériques, audio) qui montre ce qu'on peut construire **sans aucun framework** : un site rapide, responsive, accessible au clavier et au lecteur d'écran, avec un vrai design system.

| 🧭 Le visiteur | 🛠️ Sous le capot |
|---|---|
| Parcourt la sélection, **filtre** le catalogue par catégorie et le **trie** par prix | Le contenu est en **HTML statique**, puis enrichi en JavaScript à partir de `data/produits.json` |
| Ouvre une **fiche produit**, l'ajoute au **panier** et retrouve son panier sur toutes les pages | Panier et thème gardés en `localStorage`, panier dans un `<dialog>` natif |
| Bascule en **thème clair ou sombre**, écrit via le **formulaire de contact** | Thème piloté par des **tokens CSS** à deux niveaux ; formulaire validé sans envoi |

> ⚠️ **Démonstration.** Aucun paiement, aucune commande, aucun envoi de formulaire, aucun stock réel. Prix, notes et conditions sont fictifs.

---

## 📸 Captures d'écran

> 📷 Captures à venir : déposer les PNG dans `docs/screenshots/` puis retirer le commentaire ci-dessous.

<!--
<div align="center">

| Accueil | Catalogue | Fiche produit | Contact |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/accueil-mobile-dark.png" width="190" alt="Accueil, mobile, thème sombre" /> | <img src="docs/screenshots/catalogue-mobile-dark.png" width="190" alt="Catalogue, mobile, thème sombre" /> | <img src="docs/screenshots/fiche-produit-mobile-dark.png" width="190" alt="Fiche produit, mobile, thème sombre" /> | <img src="docs/screenshots/contact-mobile-dark.png" width="190" alt="Contact, mobile, thème sombre" /> |
| **Thème clair** | **Menu mobile** | **Panier** | **À propos** |
| <img src="docs/screenshots/accueil-mobile-light.png" width="190" alt="Accueil, mobile, thème clair" /> | <img src="docs/screenshots/menu-mobile-dark.png" width="190" alt="Menu mobile ouvert" /> | <img src="docs/screenshots/panier-mobile-dark.png" width="190" alt="Panier ouvert" /> | <img src="docs/screenshots/a-propos-mobile-dark.png" width="190" alt="À propos, mobile, thème sombre" /> |

**Desktop**

| Accueil (sombre) | Catalogue (clair) |
|:---:|:---:|
| <img src="docs/screenshots/accueil-desktop-dark.png" width="420" alt="Accueil, desktop, thème sombre" /> | <img src="docs/screenshots/catalogue-desktop-light.png" width="420" alt="Catalogue, desktop, thème clair" /> |

</div>
-->

---

## ✨ Fonctionnalités

<table>
<tr>
<td width="50%" valign="top">

### 🛍️ Côté boutique
- 🏠 **Accueil éditorial** : hero, catégories, sélection du moment, newsletter
- 🔎 **Catalogue** : 6 cartes, **filtres** par catégorie, **tri** par prix, résultat annoncé au lecteur d'écran
- 📄 **Fiche produit** : `produit.html?id=…` remplie depuis le JSON, caractéristiques, badge, note
- 🛒 **Panier** : ajout depuis les cartes et les fiches, quantités, retrait, total, compteur sur toutes les pages
- ✉️ **Contact** : validation native, message de statut, aucune donnée transmise

</td>
<td width="50%" valign="top">

### ♿ Côté qualité
- 🌗 **Thème clair/sombre** : suit le système, choix mémorisé
- 📱 **Menu mobile** : `aria-expanded`, fermeture par Échap, clic extérieur, retour du focus
- ⌨️ **Clavier** : lien d'évitement, `:focus-visible` partout, `<dialog>` natif sans piège
- 🖼️ **Images** : `<picture>` AVIF/WebP + JPEG, `srcset`/`sizes`, `loading="lazy"`, image LCP en `fetchpriority="high"`
- 🐢 **`prefers-reduced-motion`** respecté
- 🧯 **Secours** : HTML complet sans JS ; `fallback.js` garde menu et thème en `file://`

</td>
</tr>
</table>

---

## 🎨 Design system

| Niveau | Exemple | Fichier |
|---|---|---|
| **Primitives** | `--palette-night`, `--palette-lime`, `--space-2`, `--radius-card` | `voltiq/css/tokens.css` |
| **Sémantiques** | `--color-background`, `--color-text`, `--color-accent`, `--color-surface` | `voltiq/css/tokens.css` |
| **Thème clair** | remappage sémantique sous `[data-theme="light"]` | `voltiq/css/tokens.css` |

<div align="center">

| Sombre (défaut) | | Clair | |
|:---:|:---:|:---:|:---:|
| ![#101113](https://img.shields.io/badge/fond-101113-101113?style=flat-square) | ![#c9f31d](https://img.shields.io/badge/accent-c9f31d-c9f31d?style=flat-square) | ![#f5f5f2](https://img.shields.io/badge/fond-f5f5f2-f5f5f2?style=flat-square) | ![#577500](https://img.shields.io/badge/accent-577500-577500?style=flat-square) |
| ![#f6f6f4](https://img.shields.io/badge/texte-f6f6f4-f6f6f4?style=flat-square) | ![#6745d5](https://img.shields.io/badge/secondaire-6745d5-6745d5?style=flat-square) | ![#17181b](https://img.shields.io/badge/texte-17181b-17181b?style=flat-square) | ![#795000](https://img.shields.io/badge/note-795000-795000?style=flat-square) |

</div>

Contrastes mesurés (WCAG 2.2) : texte secondaire **6,8:1** (sombre) et **6,0:1** (clair), accent **14,7:1** (sombre) et **4,9:1** (clair), texte blanc sur accent clair **5,3:1**.

**Couches CSS** (déclarées dans `voltiq/css/main.css`, l'ordre fait foi) :

```css
@layer reset, tokens, base, layout, components, utilities;
```

---

## 🧱 Architecture

```mermaid
graph TD
  Index["index.html<br/>accueil"] --> Cat["produits.html<br/>catalogue"]
  Index --> Fiche
  Cat -->|"?id=…"| Fiche["produit.html<br/>fiche dynamique"]
  Cat --> Fiches["produit-clavier / casque /<br/>souris / tour / ecran.html"]
  Index --> About[a-propos.html]
  Index --> Contact[contact.html]
  Index --> Legal[mentions.html]
  JSON[("data/produits.json")] -.fetch.-> App
  App["js/app.js<br/>module ES"] -.enrichit.-> Cat
  App -.remplit.-> Fiche
  App -.panier + thème.-> Store[("localStorage")]
  classDef data fill:#6745d5,stroke:#46308f,color:#fff
  classDef js fill:#c9f31d,stroke:#577500,color:#000
  classDef page fill:#18191c,stroke:#303136,color:#f6f6f4
  class JSON,Store data
  class App js
  class Index,Cat,Fiche,Fiches,About,Contact,Legal page
```

<details>
<summary><b>📁 Structure du dépôt</b></summary>

```text
integration-web/
├── README.md                        # cette page
├── Cahier des charges - VOLTIQ.docx
├── Rapport d'intégration de l'IA - VOLTIQ.docx
├── Rapport de présentation - VOLTIQ.docx
├── docs/
│   └── banner.svg
└── voltiq/                          # le site
    ├── index.html, produits.html, produit*.html
    ├── a-propos.html, contact.html, mentions.html
    ├── css/
    │   ├── main.css                 # @layer + @import
    │   ├── reset, tokens, base, layout, utilities.css
    │   └── components/              # navigation, bouton, carte-produit, filtres,
    │                                # panier, formulaire, pied-de-page
    ├── js/
    │   ├── app.js                   # module principal
    │   └── fallback.js              # menu + thème sans modules (file://)
    ├── data/produits.json
    ├── assets/                      # icons.svg, voltiq.svg, images/
    └── serve.mjs                    # serveur statique local (Node)
```
</details>

<details>
<summary><b>✅ Exigences du module → fichiers</b></summary>

| Exigence | Où la voir |
|---|---|
| ≥ 5 pages sémantiques, en-tête / nav / pied communs | `voltiq/*.html` (10 pages) |
| Page liste ≥ 6 cartes | `produits.html` (`#catalog-grid`) |
| Page détail par identifiant | `produit.html?id=…` → `renderProductDetail()` dans `js/app.js` |
| Page formulaire | `contact.html` (`#contact-form`) |
| 3 mises en page distinctes | hero (`index.html`), grille (`produits.html`), 2 colonnes (`.detail-grid`, `.contact-grid` dans `layout.css`) |
| Tokens à 2 niveaux + thème sombre | `css/tokens.css` |
| `@layer` | `css/main.css` |
| BEM | `.product-card__image`, `.hero__text`, `.logo__icon`… |
| Nesting CSS natif | `css/components/carte-produit.css` |
| `@container` | `css/components/carte-produit.css` (`container-type: inline-size`) |
| Unités fluides `clamp()` | `css/base.css`, `css/layout.css` |
| `prefers-reduced-motion` | `css/utilities.css` |
| `<picture>`, `srcset`, `sizes`, `lazy` | cartes de `index.html` / `produits.html` |
| Icônes SVG | inline dans l'en-tête de chaque page, sprite `assets/icons.svg` pour les catégories |
| Menu mobile accessible | `setMenuOpen()` dans `js/app.js` |
| Thème mémorisé | `localStorage` `voltiq-theme` dans `js/app.js` |
| Rendu depuis JSON (`fetch`) | `productsReady` dans `js/app.js` |
| Validation de formulaire + `aria-live` | `js/app.js`, `.form-status` dans `contact.html` |
| Lien d'évitement, `:focus-visible` | `.skip` dans chaque page, `css/base.css` |
| Fonctionne sans JS | contenu entièrement en HTML ; `js/fallback.js` |
</details>

---

## 🚀 Démarrer en 1 minute

```bash
git clone https://github.com/elleuchmahdi2-blip/integration-web.git
cd integration-web/voltiq
node serve.mjs
# → http://127.0.0.1:4173
```

> Les modules ES ne se chargent pas en `file://` : passer par `serve.mjs` (Node 18+) ou l'extension **Live Server** de VS Code.

**Captures du README** : les déposer dans `docs/screenshots/` avec les noms prévus dans la section Captures (`accueil-mobile-dark.png`, `catalogue-desktop-light.png`…).

---

## 📦 Livrables

| Document | Contenu |
|---|---|
| 📘 [Cahier des charges](Cahier%20des%20charges%20-%20VOLTIQ.docx) | idée, cible, arborescence, périmètre, maquettes |
| 🤖 [Rapport d'intégration de l'IA](Rapport%20d'int%C3%A9gration%20de%20l'IA%20-%20VOLTIQ.docx) | outils, prompts, validation par l'équipe |
| 🎤 [Rapport de présentation](Rapport%20de%20pr%C3%A9sentation%20-%20VOLTIQ.docx) | une section par page, captures |

---

## 🗺️ Feuille de route

- [ ] Captures d'écran générées et ajoutées dans `docs/screenshots/`
- [ ] Filtre du catalogue pré-sélectionné depuis les catégories de l'accueil (`produits.html?categorie=…`)
- [ ] Photos produit hébergées localement (site 100 % hors ligne)
- [ ] Audit Axe + W3C documenté dans le rapport IA
- [ ] Panier accessible sans ouvrir le menu sur mobile

---

## 🙏 Crédits

Photos : [Mahavir Shah](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-desk-gtZxq2Rpa_Y), [C D-X](https://unsplash.com/photos/black-level-wireless-headphones-on-yellow-surface-PvIz8BmuwDw), [Oscar Ivan Esquivel Arteaga](https://unsplash.com/fr/photos/photo-en-gros-plan-dune-souris-sans-fil-grise-et-noire-ZtxED1cpB1E) sur Unsplash. Badges : [shields.io](https://shields.io).
