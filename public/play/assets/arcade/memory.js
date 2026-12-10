import { adjacent, pick, random, range, shuffle } from './core.js';

function pairs(ctx) {
  const symbols = ['✦', '◆', '◉', '▲', '☾', '✿'];
  const board = shuffle([...symbols, ...symbols]);
  const found = new Set();
  let opened = [];
  let turns = 0;
  const draw = ctx.grid(4, 3, (index) => {
    if (found.has(index) || opened.includes(index) || opened.length === 2) return;
    opened.push(index);
    render();
    if (opened.length < 2) return;
    turns++;
    const [a, b] = opened;
    if (board[a] === board[b]) {
      found.add(a);
      found.add(b);
      opened = [];
      render();
      if (found.size === board.length) ctx.finish(`配对完成，用了 ${turns} 次翻牌。`);
    } else {
      ctx.delay(() => { opened = []; render(); }, 650);
    }
  });
  function render() {
    ctx.status(`已配对 ${found.size / 2} / 6 组 · 尝试 ${turns} 次`);
    draw((index) => ({
      text: found.has(index) || opened.includes(index) ? board[index] : '？',
      cls: found.has(index) ? 'on' : opened.includes(index) ? 'cool' : '',
      disabled: found.has(index),
    }));
  }
  render();
}

function lanterns(ctx) {
  const names = ['青', '橙', '紫', '绿'];
  const colors = ['cool', 'mark', 'violet', 'on'];
  const sequence = [];
  let current = -1;
  let progress = 0;
  let listening = false;
  const draw = ctx.grid(2, 2, (index) => {
    if (!listening) return;
    if (index !== sequence[progress]) {
      ctx.finish(`顺序有误，完成 ${sequence.length - 1} 轮。`, sequence.length - 1);
      return;
    }
    progress++;
    ctx.status(`已输入 ${progress} / ${sequence.length} 步`);
    if (progress === sequence.length) {
      listening = false;
      drawBoard();
      if (sequence.length === 12) ctx.finish('完成全部 12 轮。', 12);
      else ctx.delay(nextRound, 650);
    }
  });
  function drawBoard() {
    draw((index) => ({ text: current === index ? '✦' : names[index], cls: current === index ? colors[index] : '', label: names[index] + (current === index ? '灯亮' : '灯') }));
  }
  function nextRound() {
    sequence.push(random(4));
    progress = 0;
    ctx.status(`第 ${sequence.length} 轮 · 记住亮灯顺序`);
    sequence.forEach((cell, index) => {
      ctx.delay(() => { current = cell; drawBoard(); }, 350 + index * 550);
      ctx.delay(() => { current = -1; drawBoard(); }, 700 + index * 550);
    });
    ctx.delay(() => { listening = true; ctx.status('按刚才的顺序点击灯笼。'); }, 400 + sequence.length * 550);
  }
  drawBoard();
  nextRound();
}

function digits(ctx) {
  let level = 3;
  let answer = '';
  const prompt = ctx.text('', 'game-prompt');
  const input = ctx.input('输入刚才的数字', (value) => {
    if (value !== answer) {
      const best = level === 3 ? 0 : level - 1;
      ctx.finish(`本轮数字是 ${answer}。本局最高正确位数为 ${best}。`, best);
      return;
    }
    if (level === 12) { ctx.finish('成功记住 12 位数字。', 12); return; }
    level++;
    next();
  }, { max: 12 });
  function next() {
    answer = range(level).map(() => random(10)).join('');
    input.disabled = true;
    input.value = '';
    input.form.querySelector('button').disabled = true;
    prompt.textContent = answer;
    ctx.status(`记住这 ${level} 位数字。`);
    ctx.delay(() => {
      prompt.textContent = '输入刚才的数字';
      input.disabled = false;
      input.form.querySelector('button').disabled = false;
      ctx.status('保留原来的顺序和开头的 0。');
    }, 1100 + level * 330);
  }
  next();
}

function vanished(ctx) {
  let level = 1;
  let answer = -1;
  let showing = new Set();
  let ready = false;
  const draw = ctx.grid(4, 4, (index) => {
    if (!ready) return;
    if (index !== answer) {
      showing.add(answer);
      render();
      ctx.finish(`正确的格子在第 ${Math.floor(answer / 4) + 1} 行第 ${answer % 4 + 1} 列。`, level - 1);
      return;
    }
    if (level === 8) { ctx.finish('找齐 8 个消失的格子。', 8); return; }
    level++;
    next();
  });
  function render() {
    draw((index) => ({ text: showing.has(index) ? '●' : '·', cls: showing.has(index) ? 'on' : '' }));
  }
  function next() {
    ready = false;
    showing = new Set(shuffle(range(16)).slice(0, level + 3));
    answer = pick([...showing]);
    ctx.status(`第 ${level} 轮 · 记住亮格的位置`);
    render();
    ctx.delay(() => {
      const before = showing;
      showing = new Set();
      render();
      ctx.delay(() => {
        showing = before;
        showing.delete(answer);
        ready = true;
        render();
        ctx.status('点击消失的那一格。');
      }, 400);
    }, 1650);
  }
  next();
}

function trail(ctx) {
  let length = 3;
  let route = [];
  let shown = -1;
  let progress = 0;
  let ready = false;
  const size = 4;
  const draw = ctx.grid(size, size, (index) => {
    if (!ready) return;
    if (index !== route[progress]) {
      ctx.finish(`踩错脚印，最长完成 ${length > 3 ? length - 1 : 0} 步路线。`, length > 3 ? length - 1 : 0);
      return;
    }
    progress++;
    render();
    if (progress === length) {
      ready = false;
      if (length === 10) ctx.finish('走完 10 步路线。', 10);
      else { length++; ctx.delay(next, 550); }
    }
  });
  function render() {
    draw((index) => ({ text: index === shown ? '●' : '·', cls: index === shown ? 'cool' : '' }));
    if (ready) ctx.status(`按顺序点格子 · ${progress} / ${route.length}`);
  }
  function next() {
    progress = 0;
    route = [random(size ** 2)];
    while (route.length < length) {
      const options = adjacent(route.at(-1), size).filter((cell) => cell !== route.at(-2));
      route.push(pick(options));
    }
    ctx.status(`观察 ${length} 步脚印。`);
    route.forEach((cell, i) => {
      ctx.delay(() => { shown = cell; render(); }, i * 480 + 200);
      ctx.delay(() => { shown = -1; render(); }, i * 480 + 520);
    });
    ctx.delay(() => { ready = true; render(); }, length * 480 + 180);
  }
  render();
  next();
}

function odd(ctx) {
  let round = 0;
  let timer;
  function next() {
    round++;
    ctx.stage.replaceChildren();
    const size = Math.min(7, 3 + Math.floor((round - 1) / 2));
    const answer = random(size ** 2);
    const [common, different] = pick([['✦', '✧'], ['▲', '△'], ['●', '◉'], ['◆', '◇']]);
    const draw = ctx.grid(size, size, (index) => {
      clearTimeout(timer);
      if (index !== answer) { ctx.finish(`找错了，完成 ${round - 1} 轮。`, round - 1); return; }
      if (round === 10) ctx.finish('找齐 10 轮。', 10);
      else next();
    });
    const seconds = Math.max(2.6, 6 - round / 3);
    ctx.status(`第 ${round} 轮 · ${seconds.toFixed(1)} 秒内找出不同符号`);
    draw((index) => ({ text: index === answer ? different : common, cls: 'violet' }));
    timer = ctx.delay(() => ctx.finish(`时间到，完成 ${round - 1} 轮。`, round - 1), seconds * 1000);
  }
  next();
}

export const memory = {
  'pair-post': pairs, 'echo-lanterns': lanterns, 'number-pocket': digits,
  'vanished-square': vanished, 'trail-map': trail, 'odd-print': odd,
};
