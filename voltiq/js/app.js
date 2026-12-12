// Script principal en module : il ajoute les interactions sans remplacer le contenu HTML.
const root = document.documentElement;
root.classList.add('js', 'module-ready');

// Accès protégé au stockage : le navigateur peut le bloquer en ouverture locale ou privée.
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
};

// Le contenu de la boutique est un fichier JSON statique, sans API ni backend.
let products = {};
const productsReady = fetch(new URL('../data/produits.json', import.meta.url))
  .then((response) => {
    if (!response.ok) throw new Error('Le catalogue JSON n’a pas pu être chargé.');
    return response.json();
  })
  .then((catalog) => {
    products = Object.fromEntries(catalog.map((product) => [product.id, product]));
    return true;
  })
  .catch((error) => {
    console.warn(error.message);
    return false;
  });

// Formate les montants selon la convention française.
const money = (amount) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);

// La page detaillee lit l'identifiant de la carte et remplit la fiche depuis le JSON.
function renderProductDetail() {
  const detail = document.querySelector('[data-product-detail]');
  if (!detail) return;

  const requestedId =
    new URLSearchParams(window.location.search).get('id') || detail.dataset.productId;
  const product = products[requestedId] || products.pro16;
  if (!product) return;

  detail.querySelector('[data-detail-category]').textContent = product.category;
  detail.querySelector('[data-detail-name]').textContent = product.name;
  detail.querySelector('[data-detail-rating]').textContent = product.rating;
  detail.querySelector('[data-detail-description]').textContent = product.description;
  detail.querySelector('[data-detail-summary]').textContent = product.summary;
  detail.querySelector('[data-detail-price]').textContent = money(product.price);

  const badge = detail.querySelector('[data-detail-badge]');
  badge.textContent = product.badge;
  badge.hidden = !product.badge;

  const image = detail.querySelector('[data-detail-image]');
  const avifSource = detail.querySelector('[data-detail-avif]');
  const sizes = '(max-width: 600px) 88vw, (max-width: 1000px) 42vw, 28vw';
  const imageUrl = (width, format) =>
    `https://images.unsplash.com/${product.image}?fit=crop&w=${width}&q=78&fm=${format}`;
  const responsiveSources = (format) =>
    [480, 800, 1200].map((width) => `${imageUrl(width, format)} ${width}w`).join(', ');

  image.alt = product.imageAlt;
  image.sizes = sizes;
  avifSource.sizes = sizes;

  if (product.image.startsWith('assets/')) {
    const localStem = product.image.replace(/-531\.webp$/, '');
    avifSource.type = 'image/webp';
    avifSource.srcset = `${localStem}-480.webp 480w, ${product.image} 531w`;
    image.src = `${localStem}-531.jpg`;
    image.srcset = `${localStem}-480.jpg 480w, ${localStem}-531.jpg 531w`;
  } else {
    image.src = imageUrl(800, 'jpg');
    image.srcset = responsiveSources('jpg');
    avifSource.type = 'image/avif';
    avifSource.srcset = responsiveSources('avif');
  }

  const specs = detail.querySelector('[data-detail-specs]');
  specs.replaceChildren();
  product.specs.forEach(([label, value]) => {
    const row = document.createElement('li');
    const term = document.createElement('span');
    const description = document.createElement('b');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    specs.append(row);
  });

  const addButton = detail.querySelector('.add-cart');
  addButton.dataset.id = product.id;
  addButton.setAttribute('aria-label', `Ajouter ${product.name} au panier`);
  document.title = `${product.name} — VOLTIQ`;
  document.querySelector('meta[name="description"]')?.setAttribute(
    'content',
    product.description,
  );
}

// Le panier garde uniquement des quantités locales; aucune commande n'est créée.
function readCart() {
  try {
    return JSON.parse(storage.get('voltiq-cart') || '{}');
  } catch {
    return {};
  }
}

let cart = readCart();

// Reconstruit le contenu du dialogue et synchronise les compteurs de toutes les pages.
function renderCart() {
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  document.querySelectorAll('.cart-count').forEach((counter) => {
    counter.textContent = itemCount;
  });

  const cartItems = document.querySelector('.cart-items');
  if (!cartItems) return;

  cartItems.replaceChildren();
  let total = 0;
  let validItemCount = 0;

  for (const [id, quantity] of Object.entries(cart)) {
    const product = products[id];
    if (!product) continue;

    validItemCount += quantity;
    total += product.price * quantity;

    // Les nœuds texte sont créés avec textContent pour éviter d'injecter du HTML.
    const row = document.createElement('div');
    row.className = 'cart-row';

    const name = document.createElement('strong');
    name.textContent = product.name;

    const price = document.createElement('b');
    price.textContent = money(product.price * quantity);

    const count = document.createElement('span');
    count.textContent = `Quantité : ${quantity}`;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-item';
    remove.dataset.id = id;
    remove.textContent = 'Retirer';
    remove.setAttribute('aria-label', `Retirer ${product.name} du panier`);

    row.append(name, price, count, remove);
    cartItems.append(row);
  }

  document.querySelectorAll('.cart-total strong').forEach((amount) => {
    amount.textContent = money(total);
  });
  document.querySelectorAll('.cart-empty').forEach((message) => {
    message.hidden = validItemCount > 0;
  });
  document.querySelectorAll('.checkout').forEach((button) => {
    button.disabled = validItemCount === 0;
  });
}

// Enregistre puis redessine le panier après chaque modification.
function saveCart() {
  storage.set('voltiq-cart', JSON.stringify(cart));
  renderCart();
}

// Affiche un message temporaire également annoncé par le lecteur d'écran.
let toastTimer;
function showToast(message) {
  const toast = document.querySelector('.toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
}

// Ajout au panier depuis les cartes et depuis la fiche produit.
document.querySelectorAll('.add-cart').forEach((button) => {
  button.addEventListener('click', async () => {
    const catalogLoaded = await productsReady;
    const id = button.dataset.id;
    if (!catalogLoaded || !products[id]) {
      showToast('Catalogue momentanément indisponible.');
      return;
    }

    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    showToast(`${products[id].name} ajouté au panier`);
  });
});

// Ouvre et ferme le dialogue natif; Échap et le clic sur le voile restent disponibles.
document.querySelectorAll('.cart-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.cart-dialog')?.showModal();
  });
});

document.querySelectorAll('.close-cart').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog')?.close());
});

document.querySelectorAll('.cart-dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// La délégation permet de gérer les boutons « Retirer » recréés à chaque affichage.
document.querySelectorAll('.cart-items').forEach((items) => {
  items.addEventListener('click', (event) => {
    if (!event.target.matches('.remove-item')) return;
    delete cart[event.target.dataset.id];
    saveCart();
  });
});

// Attend le JSON pour pouvoir réafficher les noms et prix des articles déjà ajoutés.
productsReady.then(renderCart);
productsReady.then(renderProductDetail);

// Le thème suit la préférence système au premier chargement et mémorise le choix manuel.
const themeButton = document.querySelector('.theme');
if (themeButton) {
  const savedTheme = storage.get('voltiq-theme');
  root.dataset.theme =
    savedTheme ||
    (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  function updateThemeButton() {
    const isLight = root.dataset.theme === 'light';
    themeButton.setAttribute(
      'aria-label',
      isLight ? 'Activer le thème sombre' : 'Activer le thème clair',
    );
    themeButton.setAttribute('aria-pressed', String(isLight));
    const icon = themeButton.querySelector('svg');
    icon.innerHTML = isLight
      ? '<path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" fill="none" stroke="currentColor" stroke-width="1.8"/>'
      : '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" fill="none" stroke="currentColor" stroke-width="1.8"/>;'
  }

  updateThemeButton();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    storage.set('voltiq-theme', root.dataset.theme);
    updateThemeButton();
  });
}

// Le menu mobile expose son état à la technologie d'assistance avec aria-expanded.
const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('.nav');
if (menuButton && navigation) {
  function setMenuOpen(isOpen, restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.querySelector('.sr-only').textContent =
      isOpen ? 'Fermer le menu' : 'Ouvrir le menu';
    menuButton.classList.toggle('is-open', isOpen);
    const icon = menuButton.querySelector('svg');
      icon.innerHTML = isOpen
        ? '<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
    navigation.classList.toggle('is-open', isOpen);

    if (restoreFocus) menuButton.focus();
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(isOpen);
  });

  // Échap referme le menu mobile et rend le focus au bouton qui l'a ouvert.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !navigation.classList.contains('is-open')) return;
    setMenuOpen(false, true);
  });

  // Referme le panneau quand l’utilisateur choisit une page ou clique à l’extérieur.
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('click', (event) => {
    const clickedMenu = navigation.contains(event.target) || menuButton.contains(event.target);
    if (!clickedMenu && navigation.classList.contains('is-open')) setMenuOpen(false);
  });
}

// Filtre les produits sans retirer les autres du DOM, et annonce le nombre de résultats.
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('#catalog-grid [data-category]')];
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('is-active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });

    let visibleCount = 0;
    cards.forEach((card) => {
      card.hidden =
        button.dataset.filter !== 'all' &&
        button.dataset.filter !== card.dataset.category;
      if (!card.hidden) visibleCount++;
    });

    const status = document.querySelector('#filter-status');
    if (status) {
      status.textContent = `${visibleCount} produit${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}`;
    }
  });
});

// Pré-sélectionne le filtre demandé depuis l'accueil (?categorie=ordinateurs → « ordinateur »).
const requestedCategory = new URLSearchParams(window.location.search).get('categorie');
if (requestedCategory) {
  const singular = requestedCategory.toLowerCase().replace(/s$/, '');
  filters.find((filter) => filter.dataset.filter === singular)?.click();
}

// Trie les cartes par prix tout en conservant la structure de grille CSS.
const sortSelect = document.querySelector('#sort');
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    const grid = document.querySelector('#catalog-grid');
    const sortedCards = [...grid.children].sort((first, second) => {
      if (sortSelect.value === 'low') return +first.dataset.price - +second.dataset.price;
      if (sortSelect.value === 'high') return +second.dataset.price - +first.dataset.price;
      return 0;
    });
    sortedCards.forEach((card) => grid.append(card));
  });
}

// Le formulaire valide les champs localement et indique clairement qu'il n'envoie rien.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    document.querySelector('.form-status').textContent =
      'Merci ! Votre message est prêt. Cette démonstration ne l’envoie pas.';
    contactForm.reset();
  });
}

// La newsletter est aussi simulée; l'adresse saisie n'est pas conservée ni transmise.
document.querySelectorAll('.newsletter').forEach((newsletterForm) => {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Inscription simulée — aucune adresse n’est enregistrée');
    newsletterForm.reset();
  });
});
