const key = 'arcade:round-once';
const zh = document.documentElement.lang.startsWith('zh');

// Only an explicit language change can carry a board to the next page.
export function takeRound() {
  try {
    const packet = JSON.parse(sessionStorage.getItem(key) || 'null');
    sessionStorage.removeItem(key);
    if (packet?.path === location.pathname && Date.now() - packet.time < 60000 &&
        performance.getEntriesByType('navigation')[0]?.type === 'navigate') return packet.board;
  } catch { /* A new round still works without storage. */ }
}

export function guardRound(active, snapshot) {
  window.addEventListener('click', event => {
    if (!active() || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target instanceof Element && event.target.closest('a[data-language-switch]');
    if (!link || link.origin !== location.origin || link.target === '_blank') return;
    const cancel = () => { event.preventDefault(); event.stopImmediatePropagation(); };
    const board = snapshot();
    if (board) {
      const input = document.querySelector('#game-stage input')?.value;
      const note = input ? (zh ? '未提交的输入不会保留。' : 'Unsubmitted input will be cleared. ') : '';
      if (!confirm(note + (zh ? '切换语言并在本标签页继续这一局？' : 'Switch languages and continue this round in this tab?'))) return cancel();
      try {
        sessionStorage.setItem(key, JSON.stringify({ path: link.pathname, time: Date.now(), board }));
        return;
      } catch {
        if (!confirm(zh ? '无法暂存本局。仍要切换并重新开始？' : 'Cannot keep this round. Switch and restart anyway?')) cancel();
        return;
      }
    }
    if (!confirm(zh ? '切换语言将结束本局。切换后需要重新开始，继续吗？' : 'Switch languages? This round will end and you will need to start again.')) cancel();
  }, true);
}
