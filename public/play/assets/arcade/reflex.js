import { pick, random, range, shuffle } from './core.js';

const zh = document.documentElement.lang.startsWith('zh');

function runTimed(ctx, seconds, points) {
  const deadline = performance.now() + seconds * 1000;
  const update = () => {
    const left = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
    ctx.status((zh ? `剩余 ${left} 秒 · 得分 ${points()}` : `${left} s left · Score ${points()}`));
  };
  ctx.interval(update, 250);
  ctx.delay(() => ctx.finish((zh ? `时间到 · 得分 ${points()}` : `Time’s up · Score ${points()}`), points()), seconds * 1000);
  update();
  return update;
}

function green(ctx) {
  let phase = 0;
  let readyAt = 0;
  const button = ctx.controls([[(zh ? '开始等待' : "Get ready"), () => {
    if (phase === 0) {
      phase = 1;
      button.textContent = (zh ? '等待绿灯' : "Wait for green");
      button.classList.add('mark');
      ctx.status((zh ? '等按钮显示「点！」。' : "Wait for the button to say Tap!"));
      ctx.delay(() => {
        phase = 2;
        button.textContent = (zh ? '点！' : "Tap!");
        button.classList.replace('mark', 'on');
        ctx.status((zh ? '绿灯亮了。' : "Green light!"));
        readyAt = performance.now();
      }, 900 + random(3000));
    } else if (phase === 1) {
      ctx.finish((zh ? '点早了。再试一次，等绿灯亮。' : "Too soon. Try again and wait for green."));
    } else {
      ctx.finish((zh ? `你的反应时间是 ${Math.round(performance.now() - readyAt)} 毫秒。` : `Reaction time: ${Math.round(performance.now() - readyAt)} ms`));
    }
  }, 'choice']]).firstElementChild;
  ctx.status((zh ? '点击开始等待，准备起跑。' : "Select Get ready to begin."));
}

function fireflies(ctx) {
  let score = 0;
  let target = random(20);
  const refreshTime = runTimed(ctx, 18, () => score);
  const draw = ctx.grid(5, 4, (index) => {
    if (index !== target) return;
    score++;
    next();
  });
  const render = () => draw((index) => ({ text: index === target ? '✦' : '·', cls: index === target ? 'on' : '' }));
  function next() {
    target = (target + 1 + random(19)) % 20;
    render();
    refreshTime();
  }
  ctx.interval(next, 1000);
  render();
}

function ink(ctx) {
  const colors = [[(zh ? '红' : "Red"), '#a22b18'], [(zh ? '蓝' : "Blue"), '#1355a1'], [(zh ? '绿' : "Green"), '#267040'], [(zh ? '紫' : "Purple"), '#633f9b']];
  let score = 0;
  let answer = random(colors.length);
  const prompt = ctx.text('', 'game-prompt');
  const refreshTime = runTimed(ctx, 20, () => score);
  const render = () => {
    prompt.textContent = pick(colors)[0];
    prompt.style.color = colors[answer][1];
  };
  ctx.controls(colors.map(([label], index) => [label, () => {
    if (answer === index) score++;
    else score = Math.max(0, score - 1);
    answer = (answer + 1 + random(3)) % colors.length;
    render();
    refreshTime();
  }]));
  render();
}

function tempo(ctx) {
  const target = 3 + random(5);
  let started = null;
  const prompt = ctx.text((zh ? `目标 ${target} 秒` : `Target ${target} s`), 'game-prompt');
  const button = ctx.controls([[(zh ? '开始计时' : "Start timer"), () => {
    if (started === null) {
      started = performance.now();
      button.textContent = (zh ? '停表' : "Stop");
      prompt.textContent = (zh ? '计时中' : "Timing…");
      ctx.status((zh ? '按自己的节奏默数。' : "Count silently at your own pace."));
      return;
    }
    const elapsed = (performance.now() - started) / 1000;
    prompt.textContent = (zh ? `${elapsed.toFixed(2)} 秒` : `${elapsed.toFixed(2)} s`);
    ctx.finish((zh ? `与目标相差 ${Math.abs(elapsed - target).toFixed(2)} 秒。` : `Off by ${Math.abs(elapsed - target).toFixed(2)} s.`));
  }]]).firstElementChild;
  ctx.status((zh ? '按开始计时，接近目标时间时停表。' : "Start the timer and stop as close to the target as you can."));
}

function sprint(ctx) {
  let score = 0;
  let answer;
  let answers = [];
  const prompt = ctx.text('', 'game-prompt');
  const refreshTime = runTimed(ctx, 25, () => score);
  const choices = ctx.controls(range(4).map((index) => ['', () => {
    if (answers[index] === answer) score++;
    else score = Math.max(0, score - 1);
    next();
    refreshTime();
  }]));
  function next() {
    const first = 2 + random(31);
    const second = 1 + random(first - 1);
    const sign = pick(['+', '−']);
    answer = first + (sign === '+' ? second : -second);
    answers = shuffle([answer, ...shuffle([-5, -3, -2, -1, 1, 2, 3, 5]).slice(0, 3).map((offset) => answer + offset)]);
    prompt.textContent = `${first} ${sign} ${second} = ?`;
    [...choices.children].forEach((button, index) => { button.textContent = String(answers[index]); });
  }
  next();
}

function lanes(ctx) {
  const signs = ['←', '↑', '→'];
  const keys = ['ArrowLeft', 'ArrowUp', 'ArrowRight'];
  const labels = [(zh ? '左车道' : "Left lane"), (zh ? '中车道' : "Middle lane"), (zh ? '右车道' : "Right lane")];
  const prompt = ctx.text('', 'game-prompt');
  let answer = -1;
  let points = 0;
  let timer;
  function next() {
    answer = random(3);
    prompt.textContent = signs[answer];
    const ms = Math.max(510, 1800 - points * 75);
    ctx.status((zh ? `已通过 ${points} / 18 · 选择方向` : `Passed ${points} / 18 · Choose a direction`));
    timer = ctx.delay(() => ctx.finish((zh ? `错过了信号，通过 ${points} 道。` : `Missed a signal. Passed: ${points}.`), points), ms);
  }
  function choose(index) {
    if (answer < 0) return;
    clearTimeout(timer);
    if (index !== answer) { ctx.finish((zh ? `走错车道，通过 ${points} 道。` : `Wrong lane. Passed: ${points}.`), points); return; }
    points++;
    if (points === 18) { ctx.finish((zh ? '通过全部 18 道信号。' : "All 18 signals cleared!"), points); return; }
    answer = -1;
    prompt.textContent = '·';
    ctx.delay(next, 180);
  }
  ctx.controls(signs.map((label, index) => [label, () => choose(index), 'direction', labels[index]]));
  ctx.key((key, event) => {
    if (!keys.includes(key)) return false;
    if (!event.repeat) choose(keys.indexOf(key));
    return true;
  });
  next();
}

export const reflex = {
  'green-signal': green, 'firefly-tap': fireflies, 'ink-or-word': ink,
  'tempo-stop': tempo, 'number-sprint': sprint, 'lane-signal': lanes,
};
