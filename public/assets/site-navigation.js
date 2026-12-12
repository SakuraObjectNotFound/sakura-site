const toggle = document.getElementById('theme-toggle');
toggle?.addEventListener('click', () => {
  const root = document.documentElement;
  const current =
    root.dataset.theme ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {}
});

const siteHeader = document.querySelector('.site-header');
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
if (siteHeader?.hasAttribute('data-shared-section')) {
  let lang;
  try { lang = localStorage.getItem('site-language') || sessionStorage.getItem('site-nav-language'); } catch {}
  if (lang === 'en') {
    siteHeader.lang = 'en';
    siteHeader.querySelectorAll('[data-en-href]').forEach(link => {
      link.href = link.dataset.enHref;
      if (link.dataset.enLabel) link.textContent = link.dataset.enLabel;
      if (link.dataset.enAria) link.setAttribute('aria-label', link.dataset.enAria);
    });
    siteNav.setAttribute('aria-label', 'Main');
    toggle.setAttribute('aria-label', 'Toggle color theme');
    navToggle.dataset.labelOpen = 'Close menu';
    navToggle.dataset.labelClose = 'Open menu';
    navToggle.setAttribute('aria-label', 'Open menu');
  }
}
const setMenu = (open) => {
  if (!siteHeader || !navToggle) return;
  siteHeader.dataset.menuOpen = String(open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute(
    'aria-label',
    open ? navToggle.dataset.labelOpen : navToggle.dataset.labelClose
  );
};

navToggle?.addEventListener('click', () => {
  setMenu(siteHeader?.dataset.menuOpen !== 'true');
});
siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteHeader?.dataset.menuOpen === 'true') {
    setMenu(false);
    navToggle?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (siteHeader && !siteHeader.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width: 1081px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});
