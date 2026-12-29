// Capture immediate returns before the game or directory module has loaded.
(() => {
  const key = 'arcade:next';
  const directory = location.pathname === '/play/' || location.pathname === '/zh/play/';
  try {
    const next = JSON.parse(sessionStorage.getItem(key) || 'null');
    sessionStorage.removeItem(key);
    if (next?.path === location.pathname && Date.now()-next.time < 60000 &&
        performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
      history.replaceState({...history.state,arcade:next.state},'');
    }
  } catch { /* The current history entry remains available. */ }

  window.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest('a[href]');
    if (!a || a.origin !== location.origin || a.target === '_blank') return;
    if (!a.matches('[data-language-switch]') &&
        !a.matches(directory ? '.tile-link, .spotlight' : 'main .back, main .back-link')) return;
    const state=history.state?.arcade;
    if (!state) return;
    try {
      sessionStorage.setItem(key,JSON.stringify({path:a.pathname,time:Date.now(),state}));
    } catch { /* Never fall back to putting the query in the address. */ }
  });
})();
