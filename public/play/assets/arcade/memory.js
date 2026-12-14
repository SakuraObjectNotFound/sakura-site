import { adjacent, pick, random, range, shuffle } from './core.js';

const zh = document.documentElement.lang.startsWith('zh');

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
      if (found.size === board.length) ctx.finish((zh ? `配对完成，用了 ${turns} 次翻牌。` : `All pairs found in ${turns} turns.`));
    } else {
      ctx.delay(() => { opened = []; render(); }, 650);
    }
  });
  function render() {
    ctx.status((zh ? `已配对 ${found.size / 2} / 6 组 · 尝试 ${turns} 次` : `Pairs ${found.size / 2} / 6 · Turns ${turns}`));
    draw((index) => ({
      text: found.has(index) || opened.includes(index) ? board[index] : '？',
      cls: found.has(index) ? 'on' : opened.includes(index) ? 'cool' : '',
      disabled: found.has(index),
    }));
  }
  render();
}

function lanterns(ctx) {
  const names = [(zh ? '青' : "Teal"), (zh ? '橙' : "Orange"), (zh ? '紫' : "Purple"), (zh ? '绿' : "Green")];
  const colors = ['cool', 'mark', 'violet', 'on'];
  const sequence = [];
  let current = -1;
  let progress = 0;
  let listening = false;
  const draw = ctx.grid(2, 2, (index) => {
    if (!listening) return;
    if (index !== sequence[progress]) {
      ctx.finish((zh ? `顺序有误，完成 ${sequence.length - 1} 轮。` : `Wrong sequence. Rounds completed: ${sequence.length - 1}.`), sequence.length - 1);
      return;
    }
    progress++;
    ctx.status((zh ? `已输入 ${progress} / ${sequence.length} 步` : `Steps ${progress} / ${sequence.length}`));
    if (progress === sequence.length) {
      listening = false;
      drawBoard();
      if (sequence.length === 12) ctx.finish((zh ? '完成全部 12 轮。' : "All 12 rounds complete."), 12);
      else ctx.delay(nextRound, 650);
    }
  });
  function drawBoard() {
    draw((index) => ({ text: current === index ? '✦' : names[index], cls: current === index ? colors[index] : '', label: names[index] + (current === index ? (zh ? '灯亮' : ' lantern lit') : (zh ? '灯' : ' lantern')) }));
  }
  function nextRound() {
    sequence.push(random(4));
    progress = 0;
    ctx.status((zh ? `第 ${sequence.length} 轮 · 记住亮灯顺序` : `Round ${sequence.length} · Memorize the sequence`));
    sequence.forEach((cell, index) => {
      ctx.delay(() => { current = cell; drawBoard(); }, 350 + index * 550);
      ctx.delay(() => { current = -1; drawBoard(); }, 700 + index * 550);
    });
    ctx.delay(() => { listening = true; ctx.status((zh ? '按刚才的顺序点击灯笼。' : "Tap the lanterns in the same order.")); }, 400 + sequence.length * 550);
  }
  drawBoard();
  nextRound();
}

function digits(ctx) {
  let level = 3;
  let answer = '';
  const prompt = ctx.text('', 'game-prompt');
  const input = ctx.input((zh ? '输入刚才的数字' : "Enter the digits you saw"), (value) => {
    if (value !== answer) {
      const best = level === 3 ? 0 : level - 1;
      ctx.finish((zh ? `本轮数字是 ${answer}。本局最高正确位数为 ${best}。` : `The number was ${answer}. Longest sequence: ${best} digits.`), best);
      return;
    }
    if (level === 12) { ctx.finish((zh ? '成功记住 12 位数字。' : "You remembered all 12 digits."), 12); return; }
    level++;
    next();
  }, { max: 12 });
  function next() {
    answer = range(level).map(() => random(10)).join('');
    input.disabled = true;
    input.value = '';
    input.form.querySelector('button').disabled = true;
    prompt.textContent = answer;
    ctx.status((zh ? `记住这 ${level} 位数字。` : `Memorize these ${level} digits.`));
    ctx.delay(() => {
      prompt.textContent = (zh ? '输入刚才的数字' : "Enter the digits you saw");
      input.disabled = false;
      input.form.querySelector('button').disabled = false;
      ctx.status((zh ? '保留原来的顺序和开头的 0。' : "Keep the original order, including leading zeros."));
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
      ctx.finish((zh ? `正确的格子在第 ${Math.floor(answer / 4) + 1} 行第 ${answer % 4 + 1} 列。` : `The missing square was in row ${Math.floor(answer / 4) + 1}, column ${answer % 4 + 1}.`), level - 1);
      return;
    }
    if (level === 8) { ctx.finish((zh ? '找齐 8 个消失的格子。' : "You found all eight missing squares."), 8); return; }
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
    ctx.status((zh ? `第 ${level} 轮 · 记住亮格的位置` : `Round ${level} · Remember the lit squares`));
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
        ctx.status((zh ? '点击消失的那一格。' : "Tap the square that disappeared."));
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
      ctx.finish((zh ? `踩错脚印，最长完成 ${length > 3 ? length - 1 : 0} 步路线。` : `Wrong step. Longest route: ${length > 3 ? length - 1 : 0} steps.`), length > 3 ? length - 1 : 0);
      return;
    }
    progress++;
    render();
    if (progress === length) {
      ready = false;
      if (length === 10) ctx.finish((zh ? '走完 10 步路线。' : "You finished a 10-step trail."), 10);
      else { length++; ctx.delay(next, 550); }
    }
  });
  function render() {
    draw((index) => ({ text: index === shown ? '●' : '·', cls: index === shown ? 'cool' : '' }));
    if (ready) ctx.status((zh ? `按顺序点格子 · ${progress} / ${route.length}` : `Repeat the trail · ${progress} / ${route.length}`));
  }
  function next() {
    progress = 0;
    route = [random(size ** 2)];
    while (route.length < length) {
      const options = adjacent(route.at(-1), size).filter((cell) => cell !== route.at(-2));
      route.push(pick(options));
    }
    ctx.status((zh ? `观察 ${length} 步脚印。` : `Watch the ${length}-step trail.`));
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
      if (index !== answer) { ctx.finish((zh ? `找错了，完成 ${round - 1} 轮。` : `Wrong symbol. Rounds completed: ${round - 1}.`), round - 1); return; }
      if (round === 10) ctx.finish((zh ? '找齐 10 轮。' : "All ten rounds complete."), 10);
      else next();
    });
    const seconds = Math.max(2.6, 6 - round / 3);
    ctx.status((zh ? `第 ${round} 轮 · ${seconds.toFixed(1)} 秒内找出不同符号` : `Round ${round} · Find the odd symbol in ${seconds.toFixed(1)} s`));
    draw((index) => ({ text: index === answer ? different : common, cls: 'violet' }));
    timer = ctx.delay(() => ctx.finish((zh ? `时间到，完成 ${round - 1} 轮。` : `Time’s up. Rounds completed: ${round - 1}.`), round - 1), seconds * 1000);
  }
  next();
}

export const memory = {
  'pair-post': pairs, 'echo-lanterns': lanterns, 'number-pocket': digits,
  'vanished-square': vanished, 'trail-map': trail, 'odd-print': odd,
};
