const zh = document.documentElement.lang.startsWith('zh');
export const random = (max) => Math.floor(Math.random() * max);
export const range = (length) => Array.from({ length }, (_, index) => index);
export const pick = (items) => items[random(items.length)];
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = random(index + 1);
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
export const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export function neighbor(index, dx, dy, cols, rows = cols) {
  const x = index % cols + dx;
  const y = Math.floor(index / cols) + dy;
  return x >= 0 && y >= 0 && x < cols && y < rows ? y * cols + x : -1;
}

export function adjacent(index, cols, rows = cols) {
  return directions.map(([dx, dy]) => neighbor(index, dx, dy, cols, rows)).filter((next) => next >= 0);
}

export function element(tag, text = '', cls = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

export function makeRound(stage, setStatus, onFinish) {
  const controller = new AbortController();
  const { signal } = controller;
  let active = true;
  const cancel = () => {
    active = false;
    controller.abort();
  };
  const ctx = {
    stage, signal,
    get active() { return active; },
    status: setStatus,
    cancel,
    finish(message, score) {
      if (!active) return;
      cancel();
      for (const button of stage.querySelectorAll('button, input')) button.disabled = true;
      setStatus(message);
      onFinish(score);
    },
    delay(callback, ms) {
      const id = setTimeout(() => { if (active) callback(); }, ms);
      signal.addEventListener('abort', () => clearTimeout(id), { once: true });
      return id;
    },
    interval(callback, ms) {
      const id = setInterval(() => { if (active) callback(); }, ms);
      signal.addEventListener('abort', () => clearInterval(id), { once: true });
      return id;
    },
    listen(target, type, callback) {
      target.addEventListener(type, callback, { signal });
    },
    key(callback) {
      ctx.listen(document, 'keydown', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (event.altKey || event.ctrlKey || event.metaKey ||
          target?.closest('input, textarea, select, a') ||
          (event.key === ' ' && target?.closest('button'))) return;
        if (callback(event.key, event)) event.preventDefault();
      });
    },
    text(text, cls) {
      const node = element('p', text, cls);
      stage.append(node);
      return node;
    },
    controls(choices, parent = stage) {
      const row = element('div', '', 'game-controls');
      for (const [label, action, cls, aria] of choices) {
        const button = element('button', label, cls ?? '');
        button.type = 'button';
        if (aria) button.setAttribute('aria-label', aria);
        button.onclick = () => { if (active) action(); };
        row.append(button);
      }
      parent.append(row);
      return row;
    },
    grid(cols, rows, onClick) {
      const grid = element('div', '', 'game-grid-board');
      grid.style.setProperty('--cols', cols);
      const tiles = range(cols * rows).map((index) => {
        const tile = element('button');
        tile.type = 'button';
        tile.onclick = () => { if (active) onClick?.(index); };
        grid.append(tile);
        return tile;
      });
      stage.append(grid);
      return (paint) => tiles.forEach((tile, index) => {
        const { text = '', cls = '', label, disabled = false } = paint(index);
        tile.className = cls;
        tile.textContent = text;
        tile.disabled = disabled || !active;
        tile.setAttribute('aria-label', label ?? (zh ? `${Math.floor(index / cols) + 1} 行 ${index % cols + 1} 列 ${text}` : `Row ${Math.floor(index / cols) + 1}, column ${index % cols + 1}. ${text}`).trim());
      });
    },
    arrows(action) {
      const labels = ['←', '→', '↑', '↓'];
      ctx.controls(Object.entries(arrows).map(([key, vector], index) =>
        [labels[index], () => action(...vector), 'direction', [(zh ? '左移' : "Move left"), (zh ? '右移' : "Move right"), (zh ? '上移' : "Move up"), (zh ? '下移' : "Move down")][index]]));
      ctx.key((key, event) => {
        if (!arrows[key]) return false;
        if (!event.repeat) action(...arrows[key]);
        return true;
      });
    },
    input(label, action, { pattern = '[0-9]*', max = 24 } = {}) {
      const form = element('form', '', 'game-controls');
      const input = element('input');
      input.type = 'text';
      input.inputMode = pattern === '[0-9]*' ? 'numeric' : 'text';
      input.maxLength = max;
      input.required = true;
      input.autocomplete = 'off';
      input.setAttribute('aria-label', label);
      input.placeholder = label;
      const button = element('button', (zh ? '提交' : "Submit"));
      button.type = 'submit';
      form.append(input, button);
      form.onsubmit = (event) => {
        event.preventDefault();
        if (active) action(input.value.trim(), input);
      };
      stage.append(form);
      return input;
    },
  };
  return ctx;
}
