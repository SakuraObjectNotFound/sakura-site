import { adjacent, neighbor, directions, pick, random, range, shuffle, element } from './core.js';

const zh = document.documentElement.lang.startsWith('zh');
const cells = (board, size, valid) => Array.isArray(board) && board.length === size && board.every(valid);
const flag = value => typeof value === 'boolean';
const counter = value => Number.isSafeInteger(value) && value >= 0;

function lights(ctx) {
  const size = 5;
  const saved = ctx.resume;
  const resume = cells(saved?.field, size ** 2, flag) && counter(saved.moves);
  const field = resume ? [...saved.field] : Array(size ** 2).fill(false);
  let moves = resume ? saved.moves : 0;
  ctx.snapshot = () => ({ field: [...field], moves });
  const toggle = (index) => [index, ...adjacent(index, size)].forEach((cell) => { field[cell] = !field[cell]; });
  if (!resume) for (const cell of shuffle(range(field.length)).slice(0, 9)) toggle(cell);
  if (!field.includes(true)) toggle(12);
  const draw = ctx.grid(size, size, (cell) => {
    toggle(cell);
    moves++;
    render();
    if (!field.includes(true)) ctx.finish((zh ? `成功熄灯，用了 ${moves} 步。` : `All lights out in ${moves} moves.`));
  });
  function render() {
    ctx.status((zh ? `还亮着 ${field.filter(Boolean).length} 格 · 已走 ${moves} 步` : `Lights on: ${field.filter(Boolean).length} · Moves: ${moves}`));
    draw((index) => ({ text: field[index] ? '✦' : '·', cls: field[index] ? 'on' : '' }));
  }
  render();
}

function slider(ctx) {
  const saved = ctx.resume;
  const resume = cells(saved?.board, 9, n => counter(n) && n < 9) && new Set(saved.board).size === 9 && counter(saved.moves);
  const board = resume ? [...saved.board] : [...range(8).map((index) => index + 1), 0];
  let blank = board.indexOf(0);
  let previous = -1;
  let moves = resume ? saved.moves : 0;
  ctx.snapshot = () => ({ board: [...board], moves });
  const swap = (index) => {
    [board[index], board[blank]] = [board[blank], board[index]];
    previous = blank;
    blank = index;
  };
  const solved = () => board.every((number, index) => number === (index + 1) % 9);
  if (!resume) for (let n = 0; n < 27; n++) swap(pick(adjacent(blank, 3).filter((index) => index !== previous)));
  if (solved()) swap(pick(adjacent(blank, 3)));
  const draw = ctx.grid(3, 3, (index) => {
    if (!adjacent(blank, 3).includes(index)) return;
    swap(index);
    moves++;
    render();
    if (solved()) ctx.finish((zh ? `货箱排好了，用了 ${moves} 步。` : `Cargo sorted in ${moves} moves.`));
  });
  function render() {
    ctx.status((zh ? `已移动 ${moves} 步` : `Moves: ${moves}`));
    draw((index) => ({ text: board[index] ? String(board[index]) : '', cls: board[index] ? 'cool' : 'void', disabled: !board[index] }));
  }
  render();
}

function maze(ctx) {
  const width = 9;
  const start = width + 1;
  const exit = (width - 2) * width + width - 2;
  const saved = ctx.resume;
  const resume = cells(saved?.passages, width ** 2, flag) && saved.passages[start] && saved.passages[exit]
    && counter(saved.position) && saved.passages[saved.position] && counter(saved.moves);
  const passages = resume ? [...saved.passages] : Array(width ** 2).fill(false);
  const stack = resume ? [] : [start];
  passages[start] = true;
  while (stack.length) {
    const index = stack.at(-1);
    const options = shuffle(directions).map(([dx, dy]) => ({
      middle: neighbor(index, dx, dy, width),
      end: neighbor(index, dx * 2, dy * 2, width),
    })).filter(({ end }) => end >= 0 && !passages[end]);
    if (!options.length) { stack.pop(); continue; }
    const { middle, end } = options[0];
    passages[middle] = passages[end] = true;
    stack.push(end);
  }
  let position = resume ? saved.position : start;
  let moves = resume ? saved.moves : 0;
  ctx.snapshot = () => ({ passages: [...passages], position, moves });
  const draw = ctx.grid(width, width, (index) => {
    if (!adjacent(position, width).includes(index)) return;
    enter(index);
  });
  function enter(index) {
    if (!passages[index]) return;
    position = index;
    moves++;
    render();
    if (position === exit) ctx.finish((zh ? `找到出口，用了 ${moves} 步。` : `You found the exit in ${moves} moves.`));
  }
  function render() {
    ctx.status((zh ? `已走 ${moves} 步` : `Moves: ${moves}`));
    draw((index) => ({ text: index === position ? '●' : index === exit ? (zh ? '旗' : '⚑') : '', cls: !passages[index] ? 'wall' : index === exit ? 'on' : '', disabled: !passages[index] }));
  }
  ctx.arrows((dx, dy) => enter(neighbor(position, dx, dy, width)));
  render();
}

const hues = [
  [(zh ? '绿' : "Green"), 'on'], [(zh ? '青' : "Teal"), 'cool'], [(zh ? '橙' : "Orange"), 'mark'], [(zh ? '紫' : "Purple"), 'violet'], [(zh ? '灰' : "Gray"), ''],
];

function flood(ctx) {
  const width = 6;
  const saved = ctx.resume;
  const resume = cells(saved?.field, width ** 2, n => counter(n) && n < hues.length)
    && counter(saved.budget) && saved.budget > 0;
  let field = resume ? [...saved.field] : range(width ** 2).map(() => random(hues.length));
  function area(board) {
    const found = new Set([0]);
    const pending = [0];
    for (let index = 0; index < pending.length; index++) {
      for (const next of adjacent(pending[index], width)) {
        if (!found.has(next) && board[next] === board[0]) { found.add(next); pending.push(next); }
      }
    }
    return found;
  }
  const recolor = (board, color) => {
    const region = area(board);
    return board.map((cell, index) => region.has(index) ? color : cell);
  };
  let budget = resume ? saved.budget : 3;
  if (!resume) {
    field[1] = (field[0] + 1) % hues.length;
    let solution = [...field];
    while (area(solution).size < solution.length) {
      const options = hues.map((_, color) => recolor(solution, color));
      options.sort((a, b) => area(b).size - area(a).size);
      solution = options[0];
      budget++;
    }
  }
  ctx.snapshot = () => ({ field: [...field], budget });
  const draw = ctx.grid(width, width, (index) => change(field[index]));
  ctx.controls(hues.map(([name, cls], index) => [name, () => change(index), 'choice ' + cls]));
  function change(color) {
    if (field[0] === color) return;
    field = recolor(field, color);
    budget--;
    render();
    if (area(field).size === field.length) ctx.finish((zh ? '整座棋盘已连成同一种颜色。' : "The whole board is one color."));
    else if (!budget) ctx.finish((zh ? '步数用完，再试一局。' : "Out of moves. Try again."));
  }
  function render() {
    const region = area(field);
    ctx.status((zh ? `已连通 ${region.size} / ${field.length} · 剩余 ${budget} 步` : `Connected ${region.size} / ${field.length} · Moves left: ${budget}`));
    draw((index) => ({ text: hues[field[index]][0], cls: hues[field[index]][1] }));
  }
  render();
}

function pixels(ctx) {
  const width = 5;
  const shapes = [
    ['01110', '11111', '00100', '00100', '00100'],
    ['10001', '01010', '00100', '01010', '10001'],
    ['01110', '10001', '10101', '10001', '01110'],
    ['11011', '11111', '11111', '01110', '00100'],
    ['00100', '01110', '11111', '01110', '00100'],
    ['10001', '11011', '10101', '10001', '10001'],
  ];
  const saved = ctx.resume;
  const resume = counter(saved?.shape) && saved.shape < shapes.length && cells(saved.board, width ** 2, n => n === 0 || n === 1);
  const shape = resume ? saved.shape : random(shapes.length);
  const model = shapes[shape];
  const clue = (values) => Array.from(values).join('').split(/0+/).filter(Boolean).map((segment) => segment.length).join(' ') || '0';
  const rowClues = model.map(clue);
  const colClues = range(width).map((x) => clue(model.map((row) => row[x])));
  const board = resume ? [...saved.board] : Array(width * width).fill(0);
  ctx.snapshot = () => ({ shape, board: [...board] });
  const grid = element('div', '', 'game-grid-board');
  grid.style.setProperty('--cols', width + 1);
  const tiles = [];
  for (let y = -1; y < width; y++) {
    for (let x = -1; x < width; x++) {
      if (y < 0 || x < 0) {
        grid.append(element('span', y < 0 ? (colClues[x] ?? '') : rowClues[y], 'grid-label'));
        continue;
      }
      const index = y * width + x;
      const tile = element('button');
      tile.type = 'button';
      tile.setAttribute('aria-label', (zh ? `${y + 1} 行 ${x + 1} 列` : `Row ${y + 1}, column ${x + 1}`));
      tile.classList.toggle('on', Boolean(board[index]));
      tile.setAttribute('aria-pressed', String(Boolean(board[index])));
      tile.onclick = () => {
        board[index] ^= 1;
        tile.classList.toggle('on', Boolean(board[index]));
        tile.setAttribute('aria-pressed', String(Boolean(board[index])));
      };
      tiles.push(tile);
      grid.append(tile);
    }
  }
  ctx.stage.append(grid);
  ctx.controls([[(zh ? '检查图案' : "Check pattern"), () => {
    const rows = rowClues.every((value, y) => clue(board.slice(y * width, (y + 1) * width)) === value);
    const cols = colClues.every((value, x) => clue(range(width).map((y) => board[y * width + x])) === value);
    if (rows && cols) ctx.finish((zh ? '图案符合所有行列线索。' : "All row and column clues match."));
    else ctx.status((zh ? '还有行或列与线索不同。检查连续填色的长度。' : "Check the lengths of the filled blocks. Some rows or columns still differ."));
  }], [(zh ? '清空' : "Clear"), () => {
    board.fill(0);
    tiles.forEach((tile) => { tile.classList.remove('on'); tile.setAttribute('aria-pressed', 'false'); });
  }]]);
  ctx.status((zh ? '点击方格填色，再点击检查图案。' : "Fill squares, then select Check pattern."));
}

function crates(ctx) {
  const map = ['#######', '# . . #', '#     #', '# $ $ #', '#  @  #', '#######'].join('');
  const width = 7;
  const rows = 6;
  const goals = new Set(range(map.length).filter((index) => map[index] === '.'));
  const saved = ctx.resume;
  const floor = n => counter(n) && n < map.length && map[n] !== '#';
  const valid = (pos, crates) => floor(pos) && cells(crates, 2, floor) && !crates.includes(pos) && crates[0] !== crates[1];
  const resume = valid(saved?.position, saved?.boxes) && Array.isArray(saved.history)
    && saved.history.every(step => Array.isArray(step) && valid(step[0], step[1]));
  let boxes = new Set(resume ? saved.boxes : range(map.length).filter((index) => map[index] === '$'));
  let position = resume ? saved.position : map.indexOf('@');
  const history = resume ? saved.history.map(([pos, crates]) => [pos, new Set(crates)]) : [];
  ctx.snapshot = () => ({ position, boxes: [...boxes], history: history.map(([pos, crates]) => [pos, [...crates]]) });
  const draw = ctx.grid(width, rows, (index) => {
    const delta = directions.find(([dx, dy]) => neighbor(position, dx, dy, width, rows) === index);
    if (delta) move(...delta);
  });
  function move(dx, dy) {
    const next = neighbor(position, dx, dy, width, rows);
    if (next < 0 || map[next] === '#') return;
    const pushed = boxes.has(next);
    const landing = neighbor(next, dx, dy, width, rows);
    if (pushed && (landing < 0 || map[landing] === '#' || boxes.has(landing))) return;
    history.push([position, new Set(boxes)]);
    if (pushed) { boxes.delete(next); boxes.add(landing); }
    position = next;
    render();
    if ([...boxes].every((box) => goals.has(box))) ctx.finish((zh ? `全部送达，用了 ${history.length} 步。` : `Delivered in ${history.length} moves.`));
  }
  function render() {
    ctx.status((zh ? `已走 ${history.length} 步 · ${[...boxes].filter((box) => goals.has(box)).length} / 2 箱送达` : `Moves: ${history.length} · Crates delivered: ${[...boxes].filter((box) => goals.has(box)).length} / 2`));
    draw((index) => ({
      text: index === position ? '●' : boxes.has(index) ? '□' : goals.has(index) ? '◎' : '',
      cls: map[index] === '#' ? 'wall' : boxes.has(index) ? (goals.has(index) ? 'on' : 'mark') : goals.has(index) ? 'cool' : '',
      disabled: map[index] === '#',
    }));
  }
  ctx.arrows(move);
  ctx.controls([[(zh ? '撤回一步' : "Undo"), () => {
    if (history.length) [position, boxes] = history.pop();
    render();
  }]]);
  render();
}

export const puzzle = {
  'light-garden': lights, 'sliding-cargo': slider, 'ink-maze': maze,
  'color-tide': flood, 'pixel-clues': pixels, 'crate-courier': crates,
};
