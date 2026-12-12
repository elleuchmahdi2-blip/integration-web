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
      const icon = menuButton.querySelector('svg');
      icon.innerHTML = isOpen
        ? '<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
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
    const icon = themeButton.querySelector('svg');
    icon.innerHTML = isLight
      ? '<path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" fill="none" stroke="currentColor" stroke-width="1.8"/>'
      : '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" fill="none" stroke="currentColor" stroke-width="1.8"/>;'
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
