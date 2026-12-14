import { pick, random, range, shuffle, element } from './core.js';

const zh = document.documentElement.lang.startsWith('zh');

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
    ctx.status((zh ? '电脑落子中。' : "Computer is moving…"));
    ctx.delay(computer, 280);
  });
  function end(mark) {
    if (winner(mark)) { ctx.finish(mark === '✿' ? (zh ? '花排成三连，你赢了。' : "Three flowers in a row. You win!") : (zh ? '叶排成三连，电脑获胜。' : "Three leaves in a row. Computer wins.")); return true; }
    if (board.every(Boolean)) { ctx.finish((zh ? '棋盘已满，平局。' : "Board full. It’s a draw.")); return true; }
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
    if (!end('❧')) ctx.status((zh ? '轮到你，选择空白格。' : "Your turn. Pick an empty square."));
  }
  function render() {
    draw((index) => ({ text: board[index], cls: board[index] === '✿' ? 'on' : board[index] ? 'cool' : '', disabled: Boolean(board[index]) }));
  }
  render();
  ctx.status((zh ? '你先落子。' : "You go first."));
}

function stones(ctx) {
  const piles = [2 + random(4), 3 + random(5), 4 + random(5)];
  let selected = -1;
  let waiting = false;
  let message = (zh ? '选择一个石堆。' : "Choose a pile.");
  function render() {
    ctx.stage.replaceChildren();
    ctx.status(message);
    const choices = ctx.controls(piles.map((count, index) => [
      (zh ? `石堆 ${index + 1} · ${count} 颗` : `Pile ${index + 1} · Stones: ${count}`), () => { selected = index; render(); }, index === selected ? 'on' : '',
    ]));
    [...choices.children].forEach((button, index) => { button.disabled = waiting || piles[index] === 0; });
    if (selected < 0 || waiting) return;
    ctx.controls(range(piles[selected]).map((i) => [(zh ? `拿 ${i + 1} 颗` : `Take ${i + 1}`), () => take(i + 1)]));
  }
  function take(amount) {
    piles[selected] -= amount;
    selected = -1;
    if (piles.every((value) => !value)) {
      render();
      ctx.finish((zh ? '你拿到了最后一颗石子。' : "You took the last stone!"));
      return;
    }
    waiting = true;
    message = (zh ? '电脑正在选石堆。' : "Computer is choosing a pile…");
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
      message = (zh ? `电脑从石堆 ${index + 1} 拿走 ${removed} 颗。轮到你。` : `Computer took ${removed} from pile ${index + 1}. Your turn.`);
      render();
      if (piles.every((value) => !value)) ctx.finish((zh ? '电脑拿到了最后一颗石子。' : "Computer took the last stone."));
    }, 360);
  }
  render();
}

function code(ctx) {
  const secret = shuffle(range(10)).slice(0, 4).join('');
  let attempts = 0;
  const log = element('ol');
  const input = ctx.input((zh ? '四个不同的数字' : "Four different digits"), (value) => {
    if (!/^\d{4}$/.test(value) || new Set(value).size !== 4) {
      ctx.status((zh ? '输入四个不同的数字。' : "Enter four different digits."));
      return;
    }
    attempts++;
    const exact = [...value].filter((digit, i) => secret[i] === digit).length;
    const displaced = [...value].filter((digit) => secret.includes(digit)).length - exact;
    log.append(element('li', (zh ? `${value} · ${exact} 位位置正确，${displaced} 位数字正确但位置不同` : `${value} · Correct spots: ${exact} · Misplaced digits: ${displaced}`)));
    input.value = '';
    if (exact === 4) ctx.finish((zh ? `解锁灯塔，用了 ${attempts} 次。` : `Lighthouse unlocked in ${attempts} tries.`));
    else if (attempts === 10) ctx.finish((zh ? `本局密码为 ${secret}。` : `The code was ${secret}.`));
    else ctx.status((zh ? `还有 ${10 - attempts} 次机会。` : `Attempts left: ${10 - attempts}`));
  }, { max: 4 });
  ctx.stage.append(log);
  ctx.status((zh ? '猜出四位密码，共有 10 次机会。' : "Guess the four-digit code in ten tries."));
}

function dice(ctx) {
  let round = 1;
  let held = 0;
  let bank = 0;
  const prompt = ctx.text('⚄', 'game-prompt');
  const buttons = ctx.controls([[(zh ? '掷骰' : "Roll"), roll], [(zh ? '收分' : "Bank points"), () => advance(true)]]);
  function advance(save) {
    if (save) bank += held;
    held = 0;
    if (bank >= 55) { ctx.finish((zh ? `到达山顶 · 总分 ${bank}。` : `Summit reached · Score ${bank}`), bank); return; }
    round++;
    if (round > 5) { ctx.finish((zh ? `五轮结束 · 总分 ${bank}。` : `Five rounds complete · Score ${bank}`), bank); return; }
    render(save ? (zh ? '已收分。' : "Points banked.") : (zh ? '掷到 1，本轮分数清空。' : "You rolled a 1 and lost this round’s points."));
  }
  function roll() {
    const value = 1 + random(6);
    prompt.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][value - 1] + ' ' + value;
    if (value === 1) advance(false);
    else { held += value; render(); }
  }
  function render(message = '') {
    ctx.status((zh ? `${message} 第 ${round} / 5 轮 · 本轮 ${held} · 已收分 ${bank} / 55` : `${message} Round ${round} / 5 · Held ${held} · Banked ${bank} / 55`).trim());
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
    ctx.text((zh ? `目标 ${target}` : `Target ${target}`), 'game-prompt');
    ctx.controls(values.map(({ number }, index) => [String(number), () => {
      if (selected.includes(index)) selected = selected.filter((entry) => entry !== index);
      else if (selected.length < 2) selected.push(index);
      else selected = [index];
      render();
    }, selected.includes(index) ? 'on' : '']));
    if (selected.length === 2) ctx.controls(operations.map(([symbol, operation]) => [symbol, () => compute(symbol, operation)]));
    if (history.length) ctx.controls([[(zh ? '撤回一步' : "Undo"), () => { values = history.pop(); selected = []; render(); }]]);
    ctx.status(values.length === 1 ? (zh ? `结果为 ${values[0].number}。可以撤回一步。` : `Result: ${values[0].number}. You can undo the last move.`) : (zh ? '按顺序选择两个数字，再选择运算符。' : "Select two numbers in order, then an operator."));
  }
  function compute(symbol, operation) {
    const [first, second] = selected.map((i) => values[i]);
    const number = operation(first.number, second.number);
    if (!Number.isFinite(number)) { ctx.status((zh ? '除法需要非零除数和整数结果。' : "Divide by a nonzero number to get a whole number.")); return; }
    history.push(values);
    values = [...values.filter((_, i) => !selected.includes(i)), { number, label: `(${first.label} ${symbol} ${second.label})` }];
    selected = [];
    render();
    if (values.length === 1 && number === target) ctx.finish((zh ? `算对了！${values[0].label} = ${target}` : `Correct! ${values[0].label} = ${target}`));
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
    const earned = claim(index, 'player');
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
  const ours = () => [...owner.values()].filter((name) => name === 'player').length;
  function finish() {
    if (lines.size !== edges.length) return false;
    render();
    const mine = ours();
    const theirs = owner.size - mine;
    ctx.finish((zh ? `游戏结束 · 你 ${mine} : ${theirs} 电脑` : `Game over · You ${mine} · Computer ${theirs}`));
    return true;
  }
  function computer() {
    const open = edges.filter((index) => !lines.has(index));
    const capture = open.find((index) => blocks.some((block) => !owner.has(block) && boundaries(block).includes(index) && boundaries(block).filter((item) => lines.has(item)).length === 3));
    const earned = claim(capture ?? pick(open), 'computer');
    if (finish()) return;
    waiting = Boolean(earned);
    render();
    if (waiting) ctx.delay(computer, 360);
  }
  function render() {
    draw((index) => {
      if (edge(index)) return { text: lines.has(index) ? (index % size % 2 ? '━' : '┃') : '·', cls: lines.has(index) ? 'cool' : '', disabled: lines.has(index) };
      if (blocks.includes(index)) {
        const player = owner.get(index);
        if (!player) return { text: '', disabled: true };
        return player === 'player'
          ? { text: zh ? '花' : '✿', cls: 'on', disabled: true }
          : { text: zh ? '叶' : '❧', cls: 'mark', disabled: true };
      }
      return { text: '•', disabled: true };
    });
    ctx.status((zh ? `${waiting ? '电脑回合' : '你的回合'} · 你 ${ours()} : ${owner.size - ours()} 电脑` : `${waiting ? 'Computer’s turn' : 'Your turn'} · You ${ours()} · Computer ${owner.size - ours()}`));
  }
  render();
}

export const tabletop = {
  'garden-lines': lines, 'stone-harbor': stones, 'code-lantern': code,
  'dice-summit': dice, 'target-sum': arithmetic, 'edge-parcels': parcels,
};
