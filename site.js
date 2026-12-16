// Light/dark switch: remembers the choice; otherwise follows the system.
(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-set-theme]');
  if (!buttons.length) return;
  const current = () =>
    root.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const sync = () => {
    const theme = current();
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme)));
  };
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      root.dataset.theme = b.dataset.setTheme;
      try {
        localStorage.setItem('theme', b.dataset.setTheme);
      } catch {}
      sync();
    }),
  );
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', sync);
  sync();
})();

// Phone header: the hamburger button opens and closes the menu with the section links.
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-links')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Fades sections in as they reach the viewport; skipped for reduced motion.
(() => {
  const items = document.querySelectorAll('.reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.15 },
  );
  items.forEach((el) => io.observe(el));
})();
