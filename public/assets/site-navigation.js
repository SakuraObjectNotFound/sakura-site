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
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
  } catch {}
  const link = siteHeader.querySelector('[data-language-switch]');
  link?.addEventListener('click', () => {
    const url = new URL(link.href);
    url.search = location.search;
    url.hash = location.hash;
    link.href = url.href;
    try { localStorage.setItem('site-language', link.dataset.languageTarget); } catch {}
  });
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
window.matchMedia('(min-width: 1021px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

// A collapsed rail must never prevent mobile navigation.
const rail = document.getElementById('rail-toggle');
function compact(value) {
  document.documentElement.classList.toggle('compact-rail',value);
  rail?.setAttribute('aria-expanded', String(!value));
}
const labView = !!document.querySelector('[data-code-lab]');
const railKey = labView ? 'desk-lab-rail' : 'desk-rail';
try { compact((localStorage.getItem(railKey) ?? (labView ? 'compact' : 'full')) === 'compact'); }
catch { compact(labView); }
rail?.addEventListener('click',()=>{
  const next=!document.documentElement.classList.contains('compact-rail');
  compact(next);
  try { localStorage.setItem(railKey,next?'compact':'full'); } catch {}
});
document.addEventListener('focusin',e=>{
  if (!siteHeader?.contains(e.target)) setMenu(false);
});
