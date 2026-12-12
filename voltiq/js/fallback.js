// Permet au bouton de thème de fonctionner même si le navigateur bloque les modules ES
// lorsque la page est ouverte directement en file://.
(() => {
  const root = document.documentElement;

  // Le menu hamburger fonctionne aussi si le navigateur bloque les modules ES.
  const menuButton = document.querySelector('.menu');
  const navigation = document.querySelector('.nav');
  if (menuButton && navigation) {
    root.classList.add('js');

    function setMenuOpen(isOpen, restoreFocus = false) {
      if (root.classList.contains('module-ready')) return;

      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.querySelector('.sr-only').textContent =
        isOpen ? 'Fermer le menu' : 'Ouvrir le menu';
      menuButton.classList.toggle('is-open', isOpen);
      menuButton.querySelector('use')?.setAttribute(
        'href',
        `assets/icons.svg#icon-${isOpen ? 'close' : 'menu'}`,
      );
      navigation.classList.toggle('is-open', isOpen);
      if (restoreFocus) menuButton.focus();
    }

    menuButton.addEventListener('click', () => {
      const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(willOpen);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        setMenuOpen(false, true);
      }
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('click', (event) => {
      const clickedMenu = navigation.contains(event.target) || menuButton.contains(event.target);
      if (!clickedMenu && navigation.classList.contains('is-open')) setMenuOpen(false);
    });
  }

  const themeButton = document.querySelector('.theme');
  if (!themeButton) return;

  // Le stockage est facultatif : les couleurs changent même si localStorage est interdit.
  function readTheme() {
    try {
      return localStorage.getItem('voltiq-theme');
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('voltiq-theme', theme);
    } catch {
      // Le thème reste appliqué jusqu'à la fermeture de la page.
    }
  }

  root.dataset.theme =
    readTheme() ||
    (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  function updateThemeButton() {
    const isLight = root.dataset.theme === 'light';
    themeButton.setAttribute(
      'aria-label',
      isLight ? 'Activer le thème sombre' : 'Activer le thème clair',
    );
    themeButton.setAttribute('aria-pressed', String(isLight));
    themeButton.querySelector('use')?.setAttribute(
      'href',
      `assets/icons.svg#icon-${isLight ? 'moon' : 'sun'}`,
    );
  }

  updateThemeButton();
  themeButton.addEventListener('click', () => {
    // Si le module principal est prêt, il gère seul le clic pour éviter le double basculement.
    if (root.classList.contains('module-ready')) return;

    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    saveTheme(root.dataset.theme);
    updateThemeButton();
  });
})();
