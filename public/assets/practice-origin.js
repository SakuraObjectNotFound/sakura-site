// Match the same link in either translation. Never copy form values, queries or fragments.
const slot = 'desk:practice-origin';
const article = /^\/blog\/[a-z0-9][a-z0-9-]{0,119}\/$/;
const practice = /^\/(?:ai\/lab\/code|energy\/(?:practice|projects|station|solar)|tool\/(?:energy(?:\/month)?|csv|diff|pdf|qr|lab)|labs\/(?:ai-catalog|ai-onnx|ai-wheel|java-api|java-prob|java-xquery))\/$/;
const plain = path => path.replace(/^\/zh\//, '/');
const here = plain(location.pathname);
const zh = location.pathname.startsWith('/zh/');

function readOrigin(record) {
  if (!record || typeof record.source !== 'string' || !article.test(record.source)
    || typeof record.exercise !== 'string' || !practice.test(record.exercise)
    || !Number.isInteger(record.index) || record.index < 0 || record.index > 99) return;
  return {source:record.source, exercise:record.exercise, index:record.index};
}

function takeOrigin() {
  try {
    const raw = sessionStorage.getItem(slot);
    sessionStorage.removeItem(slot);
    if (!raw || performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
    const next = JSON.parse(raw);
    const elapsed = Date.now() - next.time;
    if (next.path === location.pathname && elapsed >= 0 && elapsed < 30000) return readOrigin(next);
  } catch { /* Browser Back still works without tab storage. */ }
}

function links(exercise) {
  return [...document.querySelectorAll('article.post .post-body-grid a[href]')]
    .filter(a => a.origin === location.origin && plain(a.pathname) === exercise);
}

function restore(origin) {
  const matches = links(origin.exercise);
  const exact = matches[origin.index];
  // The desktop sidebar isn't shown on narrow screens.
  const target = exact?.getClientRects().length ? exact : matches.find(a => a.getClientRects().length);
  if (!target) return;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center', behavior:'instant'});
}

const incoming = takeOrigin();
if (incoming?.source === here) requestAnimationFrame(() => restore(incoming));
const origin = incoming ?? readOrigin(history.state?.practiceOrigin);
let back, resultBack;
if (origin?.exercise === here) {
  back = document.createElement('a');
  back.dataset.practiceReturn = '';
  back.href = (zh ? '/zh' : '') + origin.source;
  back.textContent = zh ? '← 回到刚才的文章' : '← Back to the article you opened';
  document.querySelector('.site-header')?.after(back);
  const state = document.querySelector('#lab-state');
  if (state) {
    resultBack = document.createElement('a');
    resultBack.href = back.href;
    resultBack.textContent = back.textContent;
    resultBack.dataset.resultReturn = '';
    state.after(resultBack);
  }
  // Only this entry gets a return link. A fresh visit has no referring article.
  history.replaceState({...history.state, practiceOrigin:origin}, '');
}

let pending;
document.addEventListener('click', event => {
  const link = event.target instanceof Element && event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
    event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return;
  pending = undefined;
  if (link.origin !== location.origin || link.hasAttribute('download')) return;
  const exercise = plain(link.pathname);
  if (article.test(here) && practice.test(exercise)) {
    const index = links(exercise).indexOf(link);
    if (index !== -1) pending = {source:here, exercise, index, path:link.pathname};
  } else if (back && (link === back || link === resultBack || (link.matches('[data-language-switch]') && exercise === here))) {
    pending = {...origin, path:link.pathname};
  }
});

// Wait for the page to leave so a cancelled draft warning sends nothing.
window.addEventListener('pagehide', () => {
  if (!pending) return;
  try { sessionStorage.setItem(slot, JSON.stringify({...pending, time:Date.now()})); }
  catch { /* The original link still works. */ }
  pending = undefined;
});
