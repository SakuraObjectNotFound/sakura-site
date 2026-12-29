import { visit } from './arcade/storage.js';
import { enableFocus } from './arcade/focus.js';
import { guardRound, takeRound } from './arcade/round-transfer.js';
let started = false;
function markPlayed() {
  if (!started) visit(game);
  started = true;
}
const zh = document.documentElement.lang.startsWith('zh');
const game = document.querySelector('[data-game]')?.dataset.game;
const saved = takeRound();

if (game === '2048') {
  const size = 4;
  const boardElement = document.querySelector('#board-2048');
  const scoreElement = document.querySelector('#score');
  const bestElement = document.querySelector('#best-score');
  const statusElement = document.querySelector('#game-status');
  let board = Array(size * size).fill(0);
  let score = 0;
  let won = false;
  let touchStart = null;

  function readBest() {
    try { return Number(localStorage.getItem('home-2048-best') || 0); } catch { return 0; }
  }

  function saveBest(value) {
    try { localStorage.setItem('home-2048-best', String(value)); } catch {}
  }

  let best = readBest();

  function spawnTile() {
    const empty = board.map((value, index) => value === 0 ? index : -1).filter((index) => index >= 0);
    if (!empty.length) return;
    const index = empty[Math.floor(Math.random() * empty.length)];
    board[index] = Math.random() < 0.1 ? 4 : 2;
  }

  function hasMoves() {
    if (board.some((value) => value === 0)) return true;
    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        const index = row * size + col;
        if (col < size - 1 && board[index] === board[index + 1]) return true;
        if (row < size - 1 && board[index] === board[index + size]) return true;
      }
    }
    return false;
  }

  function render() {
    boardElement.replaceChildren();
    board.forEach((value, index) => {
      const tile = document.createElement('div');
      const row = Math.floor(index / size) + 1;
      const col = (index % size) + 1;
      const valueClass = value > 2048 ? 'value-large' : 'value-' + value;
      tile.className = value ? 'tile ' + valueClass : 'tile empty';
      tile.setAttribute('role', 'gridcell');
      tile.setAttribute('aria-label', value ? (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，' : ", ") + value : (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，空格' : ", empty"));
      tile.textContent = value ? String(value) : '·';
      boardElement.append(tile);
    });
    scoreElement.textContent = String(score);
    bestElement.textContent = String(best);
    boardElement.setAttribute('aria-label', (zh ? '2048 棋盘，当前分数 ' : "2048 board. Score ") + score);
  }

  function move(direction) {
    let changed = false;
    let gained = 0;
    const next = board.slice();
    for (let line = 0; line < size; line += 1) {
      const indexes = [];
      for (let step = 0; step < size; step += 1) {
        if (direction === 'left') indexes.push(line * size + step);
        if (direction === 'right') indexes.push(line * size + (size - 1 - step));
        if (direction === 'up') indexes.push(step * size + line);
        if (direction === 'down') indexes.push((size - 1 - step) * size + line);
      }
      const values = indexes.map((index) => board[index]).filter((value) => value > 0);
      const merged = [];
      for (let index = 0; index < values.length; index += 1) {
        if (values[index] === values[index + 1]) {
          const value = values[index] * 2;
          merged.push(value);
          gained += value;
          index += 1;
        } else {
          merged.push(values[index]);
        }
      }
      while (merged.length < size) merged.push(0);
      indexes.forEach((index, offset) => {
        if (next[index] !== merged[offset]) changed = true;
        next[index] = merged[offset];
      });
    }
    if (!changed) return;
    markPlayed();
    board = next;
    score += gained;
    if (score > best) {
      best = score;
      saveBest(best);
    }
    spawnTile();
    if (!won && board.includes(2048)) {
      won = true;
      statusElement.textContent = (zh ? '你合成了 2048。棋盘继续开放，可以继续挑战。' : "You reached 2048! Keep playing to beat your score.");
    } else if (!hasMoves()) {
      statusElement.textContent = (zh ? '棋盘已填满，当前对局结束。新开一局继续玩。' : "No moves left. Start a new game to play again.");
    } else {
      statusElement.textContent = gained ? (zh ? '合并增加 ' : "Merged for ") + gained + (zh ? ' 分。' : " points.") : (zh ? '方块已移动。' : "Tiles moved.");
    }
    render();
  }

  function newGame() {
    started = false;
    board = Array(size * size).fill(0);
    score = 0;
    won = false;
    spawnTile();
    spawnTile();
    statusElement.textContent = (zh ? '新棋盘已准备好。' : "New board ready.");
    render();
  }

  document.addEventListener('keydown', (event) => {
    const keys = {
      ArrowLeft: 'left', a: 'left', A: 'left',
      ArrowRight: 'right', d: 'right', D: 'right',
      ArrowUp: 'up', w: 'up', W: 'up',
      ArrowDown: 'down', s: 'down', S: 'down',
    };
    const direction = keys[event.key];
    if (!direction) return;
    event.preventDefault();
    move(direction);
  });
  document.querySelectorAll('[data-direction]').forEach((button) => {
    button.addEventListener('click', () => move(button.dataset.direction));
  });
  boardElement.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  boardElement.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  }, { passive: true });
  document.querySelector('#new-game').addEventListener('click', newGame);
  guardRound(() => started && hasMoves(), () => ({ board, score, won }));
  if (saved?.board?.length === 16 && saved.board.every(Number.isSafeInteger) && Number.isSafeInteger(saved.score)) {
    ({ board, score, won } = saved);
    started = true;
    statusElement.textContent = zh ? '已恢复棋盘。' : 'Board restored.';
    render();
  } else newGame();
}

if (game === 'minesweeper') {
  const grid = document.querySelector('#mine-grid');
  const counter = document.querySelector('#mine-counter');
  const status = document.querySelector('#mine-status');
  const flagButton = document.querySelector('#flag-mode');
  let size = 9;
  let mineTotal = 10;
  let cells = [];
  let planted = false;
  let finished = false;
  let flagMode = false;
  let opened = 0;

  function neighbors(index) {
    const row = Math.floor(index / size);
    const col = index % size;
    const found = [];
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
        if (rowOffset === 0 && colOffset === 0) continue;
        const nextRow = row + rowOffset;
        const nextCol = col + colOffset;
        if (nextRow < 0 || nextRow >= size || nextCol < 0 || nextCol >= size) continue;
        found.push(nextRow * size + nextCol);
      }
    }
    return found;
  }

  function placeMines(safeIndex) {
    const candidates = cells.map((_, index) => index).filter((index) => index !== safeIndex);
    for (let index = candidates.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [candidates[index], candidates[swap]] = [candidates[swap], candidates[index]];
    }
    candidates.slice(0, mineTotal).forEach((index) => { cells[index].mine = true; });
    cells.forEach((cell, index) => {
      cell.count = neighbors(index).filter((neighbor) => cells[neighbor].mine).length;
    });
    planted = true;
  }

  function updateCounter() {
    counter.textContent = String(mineTotal - cells.filter((cell) => cell.flagged).length);
  }

  function labelFor(cell, index) {
    const row = Math.floor(index / size) + 1;
    const col = index % size + 1;
    if (cell.flagged) return (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，已标记旗帜' : ", flagged");
    if (!cell.opened) return (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，未打开' : ", covered");
    if (cell.mine) return (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，地雷' : ", mine");
    if (cell.count) return (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ` 列，周围有 ${cell.count} 个地雷` : `, adjacent mines ${cell.count}`);
    return (zh ? '第 ' : "Row ") + row + (zh ? ' 行，第 ' : ", column ") + col + (zh ? ' 列，空格' : ", empty");
  }

  function render() {
    grid.replaceChildren();
    cells.forEach((cell, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mine-cell';
      button.setAttribute('aria-label', labelFor(cell, index));
      if (cell.opened) {
        button.classList.add('revealed');
        if (cell.mine) {
          button.textContent = '●';
          if (cell.hit) button.classList.add('mine-hit');
        } else if (cell.count) {
          button.textContent = String(cell.count);
          button.classList.add('number-' + cell.count);
        }
      } else if (cell.flagged) {
        button.textContent = '⚑';
        button.classList.add('flagged');
      }
      button.addEventListener('click', () => {
        if (flagMode) toggleFlag(index);
        else openCell(index);
      });
      button.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        toggleFlag(index);
      });
      grid.append(button);
    });
    updateCounter();
  }

  function toggleFlag(index) {
    markPlayed();
    if (finished || cells[index].opened) return;
    cells[index].flagged = !cells[index].flagged;
    render();
  }

  function revealEmptyArea(startIndex) {
    const queue = [startIndex];
    const visited = new Set();
    while (queue.length) {
      const index = queue.shift();
      if (visited.has(index)) continue;
      visited.add(index);
      const cell = cells[index];
      if (cell.opened || cell.flagged || cell.mine) continue;
      cell.opened = true;
      opened += 1;
      if (cell.count === 0) neighbors(index).forEach((neighbor) => queue.push(neighbor));
    }
  }

  function finishGame(won) {
    finished = true;
    if (won) {
      cells.forEach((cell) => { if (cell.mine) cell.flagged = true; });
      status.textContent = (zh ? '棋盘已清空，完成这一局。' : "Board cleared. You win!");
    } else {
      status.textContent = (zh ? '踩到地雷了。选择新游戏再试一次。' : "You hit a mine. Start a new game to try again.");
    }
  }

  function openCell(index) {
    const cell = cells[index];
    if (finished || cell.opened || cell.flagged) return;
    markPlayed();
    if (!planted) placeMines(index);
    if (cell.mine) {
      cell.opened = true;
      cell.hit = true;
      cells.forEach((item) => { if (item.mine) item.opened = true; });
      finishGame(false);
      render();
      return;
    }
    revealEmptyArea(index);
    if (opened === size * size - mineTotal) finishGame(true);
    else status.textContent = zh ? `已打开 ${opened} 个安全格。` : `Safe squares revealed · ${opened}`;
    render();
  }

  function newGame() {
    started = false;
    cells = Array.from({ length: size * size }, () => ({ mine: false, opened: false, flagged: false, count: 0, hit: false }));
    planted = false;
    finished = false;
    opened = 0;
    flagMode = false;
    flagButton.setAttribute('aria-pressed', 'false');
    flagButton.textContent = (zh ? '旗帜模式：关' : "Flag mode off");
    status.textContent = (zh ? '选择一个格子开始。' : "Choose a square to begin.");
    render();
  }

  document.querySelectorAll('[data-size]').forEach((button) => {
    button.addEventListener('click', () => {
      size = Number(button.dataset.size);
      mineTotal = Number(button.dataset.mines);
      document.querySelectorAll('[data-size]').forEach((option) => {
        const selected = option === button;
        option.classList.toggle('selected', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      grid.className = 'mine-grid size-' + size;
      newGame();
    });
  });
  document.querySelector('#new-mine-game').addEventListener('click', newGame);
  flagButton.addEventListener('click', () => {
    flagMode = !flagMode;
    flagButton.setAttribute('aria-pressed', String(flagMode));
    flagButton.textContent = (zh ? '旗帜模式：' : "Flag mode ") + (flagMode ? (zh ? '开' : "on") : (zh ? '关' : "off"));
  });
  guardRound(() => started && !finished, () => ({ size, cells, planted, opened, flagMode }));
  const level = [...document.querySelectorAll('[data-size]')].find(b => Number(b.dataset.size) === saved?.size);
  if (level && Array.isArray(saved.cells) && saved.cells.length === saved.size ** 2 && saved.cells.every(c => typeof c?.mine === 'boolean')) {
    level.click();
    ({ cells, planted, opened } = saved);
    if (saved.flagMode) flagButton.click();
    started = true;
    status.textContent = zh ? '已恢复棋盘。' : 'Board restored.';
    render();
  } else newGame();
}
enableFocus(document.querySelector('[data-game]'));
