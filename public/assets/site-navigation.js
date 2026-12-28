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
if (location.pathname === '/' && /^zh(?:-|$)/i.test(navigator.language)) {
  const language = siteHeader?.querySelector('[data-language-target="zh"]');
  function showLanguageChoice() {
    if (!language) return;
    try {
      const suggest = !localStorage.getItem('site-language');
      language.textContent = suggest ? '用中文阅读' : '中文';
      language.toggleAttribute('data-suggest', suggest);
    } catch { /* Keep the ordinary language switch. */ }
  }
  showLanguageChoice();
  window.addEventListener('pageshow', showLanguageChoice);
  window.addEventListener('storage', event => {
    if (event.key === 'site-language' || event.key === null) showLanguageChoice();
  });
}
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
const sectionToggle = document.getElementById('section-toggle');
const desktop = window.matchMedia('(min-width: 1021px)');
const menuButton = () => desktop.matches ? sectionToggle : navToggle;
function setMenu(open, focusFirst = false) {
  if (!siteHeader || !navToggle || !sectionToggle) return;
  siteHeader.dataset.menuOpen = String(open);
  sectionToggle.setAttribute('aria-expanded', String(desktop.matches && open));
  navToggle.setAttribute('aria-expanded', String(!desktop.matches && open));
  navToggle.setAttribute('aria-label', open ? navToggle.dataset.labelOpen : navToggle.dataset.labelClose);
  if (open && focusFirst) {
    const box = desktop.matches ? document.getElementById('section-list') : siteNav;
    box?.querySelector('a:not([hidden])')?.focus({preventScroll:true});
  }
}
for (const button of [navToggle,sectionToggle]) {
  button?.addEventListener('click',event=>setMenu(siteHeader.dataset.menuOpen !== 'true',event.detail === 0));
}
document.addEventListener('keydown', event=>{
  if (event.key === 'Escape' && siteHeader?.dataset.menuOpen === 'true') {
    setMenu(false);
    menuButton()?.focus();
  }
});
for (const type of ['click','focusin']) {
  document.addEventListener(type, event=>{
    if (siteHeader?.dataset.menuOpen !== 'true' || menuButton()?.contains(event.target)) return;
    const inside = siteNav?.contains(event.target);
    if (!inside || (type === 'click' && event.target.closest('a'))) setMenu(false);
  });
}
desktop.addEventListener('change',()=>setMenu(false));
// First paint can precede the last image. Keep a menu already opened during loading.
window.addEventListener('pageshow',event=>{ if (event.persisted) setMenu(false); });
