import { pick, random, range, shuffle, element } from './core.js';

function lines(ctx) {
  const board = Array(9).fill('');
  const patterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
  const winner = (mark) => patterns.some((line) => line.every((index) => board[index] === mark));
  let waiting = false;
  const draw = ctx.grid(3, 3, (index) => {
    if (waiting || board[index]) return;
    board[index] = '✿';
    render();
    if (end('✿')) return;
    waiting = true;
    ctx.status('电脑落子中。');
    ctx.delay(computer, 280);
  });
  function end(mark) {
    if (winner(mark)) { ctx.finish(mark === '✿' ? '花排成三连，你赢了。' : '叶排成三连，电脑获胜。'); return true; }
    if (board.every(Boolean)) { ctx.finish('棋盘已满，平局。'); return true; }
    return false;
  }
  function computer() {
    const free = range(9).filter((index) => !board[index]);
    const findWin = (mark) => free.find((index) => {
      board[index] = mark;
      const wins = winner(mark);
      board[index] = '';
      return wins;
    });
    const cell = findWin('❧') ?? findWin('✿') ?? (board[4] ? pick(free) : 4);
    board[cell] = '❧';
    waiting = false;
    render();
    if (!end('❧')) ctx.status('轮到你，选择空白格。');
  }
  function render() {
    draw((index) => ({ text: board[index], cls: board[index] === '✿' ? 'on' : board[index] ? 'cool' : '', disabled: Boolean(board[index]) }));
  }
  render();
  ctx.status('你先落子。');
}

function stones(ctx) {
  const piles = [2 + random(4), 3 + random(5), 4 + random(5)];
  let selected = -1;
  let waiting = false;
  let message = '选择一个石堆。';
  function render() {
    ctx.stage.replaceChildren();
    ctx.status(message);
    const choices = ctx.controls(piles.map((count, index) => [
      `石堆 ${index + 1} · ${count} 颗`, () => { selected = index; render(); }, index === selected ? 'on' : '',
    ]));
    [...choices.children].forEach((button, index) => { button.disabled = waiting || piles[index] === 0; });
    if (selected < 0 || waiting) return;
    ctx.controls(range(piles[selected]).map((i) => [`拿 ${i + 1} 颗`, () => take(i + 1)]));
  }
  function take(amount) {
    piles[selected] -= amount;
    selected = -1;
    if (piles.every((value) => !value)) {
      render();
      ctx.finish('你拿到了最后一颗石子。');
      return;
    }
    waiting = true;
    message = '电脑正在选石堆。';
    render();
    ctx.delay(() => {
      const xor = piles.reduce((total, value) => total ^ value, 0);
      let index = piles.findIndex((count) => (count ^ xor) < count);
      let remain;
      if (index >= 0) remain = piles[index] ^ xor;
      else {
        index = pick(range(piles.length).filter((i) => piles[i]));
        remain = random(piles[index]);
      }
      const removed = piles[index] - remain;
      piles[index] = remain;
      waiting = false;
      message = `电脑从石堆 ${index + 1} 拿走 ${removed} 颗。轮到你。`;
      render();
      if (piles.every((value) => !value)) ctx.finish('电脑拿到了最后一颗石子。');
    }, 360);
  }
  render();
}

function code(ctx) {
  const secret = shuffle(range(10)).slice(0, 4).join('');
  let attempts = 0;
  const log = element('ol');
  const input = ctx.input('四个不同的数字', (value) => {
    if (!/^\d{4}$/.test(value) || new Set(value).size !== 4) {
      ctx.status('输入四个不同的数字。');
      return;
    }
    attempts++;
    const exact = [...value].filter((digit, i) => secret[i] === digit).length;
    const displaced = [...value].filter((digit) => secret.includes(digit)).length - exact;
    log.append(element('li', `${value} · ${exact} 位位置正确，${displaced} 位数字正确但位置不同`));
    input.value = '';
    if (exact === 4) ctx.finish(`解锁灯塔，用了 ${attempts} 次。`);
    else if (attempts === 10) ctx.finish(`本局密码为 ${secret}。`);
    else ctx.status(`还有 ${10 - attempts} 次机会。`);
  }, { max: 4 });
  ctx.stage.append(log);
  ctx.status('猜出四位密码，共有 10 次机会。');
}

function dice(ctx) {
  let round = 1;
  let held = 0;
  let bank = 0;
  const prompt = ctx.text('⚄', 'game-prompt');
  const buttons = ctx.controls([['掷骰', roll], ['收分', () => advance(true)]]);
  function advance(save) {
    if (save) bank += held;
    held = 0;
    if (bank >= 55) { ctx.finish(`到达山顶 · 总分 ${bank}。`, bank); return; }
    round++;
    if (round > 5) { ctx.finish(`五轮结束 · 总分 ${bank}。`, bank); return; }
    render(save ? '已收分。' : '掷到 1，本轮分数清空。');
  }
  function roll() {
    const value = 1 + random(6);
    prompt.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][value - 1] + ' ' + value;
    if (value === 1) advance(false);
    else { held += value; render(); }
  }
  function render(message = '') {
    ctx.status(`${message} 第 ${round} / 5 轮 · 本轮 ${held} · 已收分 ${bank} / 55`.trim());
    buttons.children[1].disabled = held === 0;
  }
  render();
}

function arithmetic(ctx) {
  let values = range(4).map(() => 1 + random(9));
  const [a, b, c, d] = values;
  const target = (a + b) * c - d;
  values = shuffle(values).map((number) => ({ number, label: String(number) }));
  let selected = [];
  const history = [];
  const operations = [['＋', (x,y) => x + y], ['−', (x,y) => x - y], ['×', (x,y) => x * y], ['÷', (x,y) => y && x % y === 0 ? x / y : NaN]];
  function render() {
    ctx.stage.replaceChildren();
    ctx.text(`目标 ${target}`, 'game-prompt');
    ctx.controls(values.map(({ number }, index) => [String(number), () => {
      if (selected.includes(index)) selected = selected.filter((entry) => entry !== index);
      else if (selected.length < 2) selected.push(index);
      else selected = [index];
      render();
    }, selected.includes(index) ? 'on' : '']));
    if (selected.length === 2) ctx.controls(operations.map(([symbol, operation]) => [symbol, () => compute(symbol, operation)]));
    if (history.length) ctx.controls([['撤回一步', () => { values = history.pop(); selected = []; render(); }]]);
    ctx.status(values.length === 1 ? `结果为 ${values[0].number}。可以撤回一步。` : '按顺序选择两个数字，再选择运算符。');
  }
  function compute(symbol, operation) {
    const [first, second] = selected.map((i) => values[i]);
    const number = operation(first.number, second.number);
    if (!Number.isFinite(number)) { ctx.status('除法需要非零除数和整数结果。'); return; }
    history.push(values);
    values = [...values.filter((_, i) => !selected.includes(i)), { number, label: `(${first.label} ${symbol} ${second.label})` }];
    selected = [];
    render();
    if (values.length === 1 && number === target) ctx.finish(`算对了！${values[0].label} = ${target}`);
  }
  render();
}

function parcels(ctx) {
  const size = 7;
  const positions = range(size ** 2);
  const edge = (index) => ((index % size) % 2) !== (Math.floor(index / size) % 2);
  const edges = positions.filter(edge);
  const lines = new Set();
  const blocks = positions.filter((index) => index % size % 2 && Math.floor(index / size) % 2);
  const boundaries = (index) => [index - 1, index + 1, index - size, index + size];
  const owner = new Map();
  let waiting = false;
  const draw = ctx.grid(size, size, (index) => {
    if (waiting || !edge(index) || lines.has(index)) return;
    const earned = claim(index, '花');
    if (finish()) return;
    if (!earned) {
      waiting = true;
      ctx.delay(computer, 360);
    }
    render();
  });
  function claim(index, name) {
    lines.add(index);
    let earned = 0;
    for (const block of blocks) {
      if (!owner.has(block) && boundaries(block).every((item) => lines.has(item))) { owner.set(block, name); earned++; }
    }
    return earned;
  }
  const ours = () => [...owner.values()].filter((name) => name === '花').length;
  function finish() {
    if (lines.size !== edges.length) return false;
    render();
    const mine = ours();
    const theirs = owner.size - mine;
    ctx.finish(`游戏结束 · 你 ${mine} : ${theirs} 电脑`);
    return true;
  }
  function computer() {
    const open = edges.filter((index) => !lines.has(index));
    const capture = open.find((index) => blocks.some((block) => !owner.has(block) && boundaries(block).includes(index) && boundaries(block).filter((item) => lines.has(item)).length === 3));
    const earned = claim(capture ?? pick(open), '叶');
    if (finish()) return;
    waiting = Boolean(earned);
    render();
    if (waiting) ctx.delay(computer, 360);
  }
  function render() {
    draw((index) => {
      if (edge(index)) return { text: lines.has(index) ? (index % size % 2 ? '━' : '┃') : '·', cls: lines.has(index) ? 'cool' : '', disabled: lines.has(index) };
      if (blocks.includes(index)) return { text: owner.get(index) ?? '', cls: owner.get(index) === '花' ? 'on' : owner.has(index) ? 'mark' : '', disabled: true };
      return { text: '•', disabled: true };
    });
    ctx.status(`${waiting ? '电脑回合' : '你的回合'} · 你 ${ours()} : ${owner.size - ours()} 电脑`);
  }
  render();
}

export const tabletop = {
  'garden-lines': lines, 'stone-harbor': stones, 'code-lantern': code,
  'dice-summit': dice, 'target-sum': arithmetic, 'edge-parcels': parcels,
};
