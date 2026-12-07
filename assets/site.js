(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('jef360-site-theme');
  const prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initialTheme);

  function updateThemeButton(btn) {
    if (!btn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    btn.setAttribute('aria-pressed', String(isDark));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    updateThemeButton(themeBtn);
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('jef360-site-theme', next);
        updateThemeButton(themeBtn);
      });
    }

    const menuBtn = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    const cfg = window.JEF360_SITE_CONFIG || {};
    document.querySelectorAll('[data-config]').forEach((el) => {
      const key = el.getAttribute('data-config');
      if (!key || !(key in cfg)) return;
      const val = cfg[key];
      if (el.tagName === 'A' && el.hasAttribute('data-config-href')) {
        if (typeof val === 'string' && !val.startsWith('[PREENCHER')) {
          el.setAttribute('href', val);
        } else {
          el.setAttribute('href', 'suporte.html#instalacao');
          el.setAttribute('title', String(val));
        }
      } else {
        el.textContent = String(val);
      }
    });
  });
})();
