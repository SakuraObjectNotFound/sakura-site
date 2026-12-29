// Keep the actual board and its listeners when the viewport rotates.
export function enableFocus(panel) {
  const zh = document.documentElement.lang.startsWith('zh');
  const toolbar = panel.querySelector('.game-tools, .mine-toolbar, .game-controls');
  const short = matchMedia('(orientation: landscape) and (max-height: 520px)');
  const button = document.createElement('button');
  const zoom = document.createElement('button');
  button.type = zoom.type = 'button';
  button.className = zoom.className = 'play-option';
  button.id = 'game-focus';
  zoom.id = 'game-zoom';
  toolbar.append(button, zoom);
  let focus = false;
  let manual;
  let frame;
  const outside = [];
  function magnify(on) {
    frame?.classList.toggle('magnified', on);
    zoom.textContent = on ? (zh ? '适应屏幕' : 'Fit board') : (zh ? '放大棋盘' : 'Zoom in');
    zoom.setAttribute('aria-pressed', String(on));
  }
  function update() {
    const next = Boolean(frame && (manual ?? short.matches));
    button.hidden = !frame;
    button.textContent = next ? (zh ? '退出专注' : 'Exit focus') : (zh ? '专注模式' : 'Focus');
    button.setAttribute('aria-pressed', String(next));
    zoom.hidden = !next || !!frame?.querySelector('canvas');
    magnify(false);
    if (focus === next) return;
    focus = next;
    panel.classList.toggle('play-focus', focus);
    document.documentElement.classList.toggle('playing', focus);
    if (focus) {
      for (let node = panel; node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert && sibling instanceof HTMLElement) {
            sibling.inert = true;
            outside.push(sibling);
          }
        }
      }
      panel.scrollTop = 0;
    } else {
      for (const node of outside.splice(0)) node.inert = false;
      if (frame) button.focus();
    }
  }
  function attach() {
    const board = panel.querySelector('.game-grid-board, .game-canvas, .mine-grid, .board-2048');
    if (board && frame?.contains(board)) return;
    frame = undefined;
    if (board) {
      frame = document.createElement('div');
      frame.className = 'play-frame';
      const focused = board.contains(document.activeElement) ? document.activeElement : null;
      board.before(frame);
      frame.append(board);
      focused?.focus({ preventScroll: true });
    }
    update();
  }
  button.onclick = () => { manual = !focus; update(); };
  zoom.onclick = () => magnify(!frame.classList.contains('magnified'));
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && focus) { manual = false; update(); }
  });
  short.addEventListener('change', update);
  const stage = panel.querySelector('#game-stage');
  if (stage) new MutationObserver(attach).observe(stage, { childList: true });
  attach();
}
