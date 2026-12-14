import { clamp, random, range, element } from './core.js';

const zh = document.documentElement.lang.startsWith('zh');

const W = 480;
const H = 300;
const ink = '#1e352c';
const green = '#deef77';
const ice = '#a5e4d3';
const peach = '#ffc89d';
const lavender = '#dec3f8';
const pale = '#f2f6eb';
const tau = Math.PI * 2;

function scene(ctx, title) {
  const canvas = element('canvas', '', 'game-canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', title);
  ctx.stage.append(canvas);
  const pen = canvas.getContext('2d');
  const rect = (x, y, width, height, color) => {
    pen.fillStyle = color;
    pen.fillRect(x, y, width, height);
  };
  const circle = (x, y, radius, color) => {
    pen.beginPath();
    pen.arc(x, y, radius, 0, tau);
    pen.fillStyle = color;
    pen.fill();
  };
  const label = (text, x, y, color = pale, size = 18) => {
    pen.font = `700 ${size}px system-ui, sans-serif`;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillStyle = color;
    pen.fillText(text, x, y);
  };
  function clear() {
    rect(0, 0, W, H, ink);
    for (let row = 20; row < H; row += 28) {
      for (let col = 16; col < W; col += 28) circle(col, row, 1, '#50726488');
    }
  }
  function run(frame) {
    let previous;
    let id;
    const tick = (now) => {
      if (!ctx.active) return;
      const seconds = previous === undefined ? 0 : Math.min(0.035, (now - previous) / 1000);
      previous = now;
      frame(seconds);
      if (ctx.active) id = requestAnimationFrame(tick);
    };
    ctx.signal.addEventListener('abort', () => cancelAnimationFrame(id), { once: true });
    id = requestAnimationFrame(tick);
  }
  return { canvas, pen, rect, circle, label, clear, run };
}

function steer(ctx, canvas, moveTo) {
  const held = new Set();
  ctx.key((key) => {
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') return false;
    held.add(key);
    return true;
  });
  ctx.listen(document, 'keyup', (event) => held.delete(event.key));
  ctx.listen(window, 'blur', () => held.clear());
  function aim(event) {
    const bounds = canvas.getBoundingClientRect();
    moveTo((event.clientX - bounds.left) * W / bounds.width);
  }
  ctx.listen(canvas, 'pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    aim(event);
  });
  ctx.listen(canvas, 'pointermove', (event) => { if (canvas.hasPointerCapture(event.pointerId)) aim(event); });
  return () => Number(held.has('ArrowRight')) - Number(held.has('ArrowLeft'));
}

function actionButton(ctx, canvas, label, act) {
  ctx.listen(canvas, 'pointerdown', act);
  ctx.controls([[label, act]]);
  ctx.key((key, event) => {
    if (key !== ' ' && key !== 'ArrowUp') return false;
    if (!event.repeat) act();
    return true;
  });
}

function drift(ctx) {
  const { canvas, rect, circle, label, clear, run } = scene(ctx, (zh ? '星屑漂流游戏画面' : "Star Drift game area"));
  let x = W / 2;
  let points = 0;
  let lives = 3;
  let untilSpawn = 0.25;
  let count = 0;
  let objects = [];
  const y = 263;
  const steerBy = steer(ctx, canvas, (next) => { x = clamp(next, 16, W - 16); });
  const status = () => ctx.status((zh ? `星屑 ${points} / 14 · 护盾 ${lives}` : `Stardust ${points} / 14 · Shields ${lives}`));
  status();
  run((dt) => {
    x = clamp(x + steerBy() * 300 * dt, 16, W - 16);
    untilSpawn -= dt;
    if (untilSpawn <= 0) {
      count++;
      objects.push({ x: 25 + random(W - 50), y: -15, rock: count % 4 === 0, gone: false });
      untilSpawn = Math.max(0.28, 0.54 - points * 0.012);
    }
    clear();
    for (const item of objects) {
      item.y += (137 + points * 3) * dt;
      if (Math.hypot(x - item.x, y - item.y) < 22) {
        item.gone = true;
        if (item.rock) lives--;
        else points++;
        status();
        if (!lives || points >= 14) {
          ctx.finish(lives ? (zh ? '星屑装满了。' : "All stardust collected!") : (zh ? `护盾耗尽 · 收集 ${points} 颗星屑。` : `Shields depleted · Stardust collected: ${points}`), points);
          return;
        }
      }
      if (!item.gone) {
        if (item.rock) rect(item.x - 9, item.y - 9, 18, 18, lavender);
        else label('✦', item.x, item.y, green, 23);
      }
    }
    objects = objects.filter((item) => !item.gone && item.y < H + 16);
    circle(x, y, 14, ice);
    label('▲', x, y, ink, 17);
  });
}

function runner(ctx) {
  const { canvas, rect, label, clear, run } = scene(ctx, (zh ? '屋顶跑线游戏画面' : "Rooftop Run game area"));
  let points = 0;
  let y = 0;
  let velocity = 0;
  let next = 1.4;
  const floor = 250;
  const player = 80;
  let blocks = [];
  actionButton(ctx, canvas, (zh ? '跳跃' : "Jump"), () => { if (y <= 0) velocity = 475; });
  ctx.status((zh ? '挡板 0 / 12' : "Hurdles 0 / 12"));
  run((dt) => {
    if (velocity || y) {
      y = Math.max(0, y + velocity * dt);
      velocity = y > 0 ? velocity - 1200 * dt : 0;
    }
    next -= dt;
    if (next <= 0) {
      blocks.push({ x: W + 20, height: 22 + random(25), clear: false });
      next = 1.15 + random(650) / 1000;
    }
    clear();
    rect(0, floor, W, H - floor, '#3d5a4c');
    for (const block of blocks) {
      block.x -= (195 + points * 11) * dt;
      rect(block.x, floor - block.height, 23, block.height, peach);
      if (block.x < player + 13 && block.x + 23 > player - 11 && y < block.height) {
        ctx.finish((zh ? `碰到了挡板 · 已跨过 ${points} 个。` : `You hit a hurdle · Cleared: ${points}`), points);
        return;
      }
      if (!block.clear && block.x + 23 < player - 11) {
        block.clear = true;
        points++;
        ctx.status((zh ? `挡板 ${points} / 12` : `Hurdles ${points} / 12`));
        if (points >= 12) { ctx.finish((zh ? '到达屋顶终点。' : "You reached the finish line!"), points); return; }
      }
    }
    blocks = blocks.filter((block) => block.x > -30);
    label('◆', player, floor - y - 13, green, 25);
  });
}

function paddle(ctx) {
  const { canvas, rect, circle, clear, run } = scene(ctx, (zh ? '反弹投递游戏画面' : "Paddle Post game area"));
  let paddleX = W / 2;
  let score = 0;
  let reserve = 3;
  let time = 0;
  let hit = false;
  const ball = { x: W / 2, y: 228, vx: 115, vy: -175 };
  const steerBy = steer(ctx, canvas, (next) => { paddleX = clamp(next, 48, W - 48); });
  const status = () => ctx.status((zh ? `投递 ${score} / 6 · 剩余球 ${reserve}` : `Delivered ${score} / 6 · Extra balls ${reserve}`));
  status();
  run((dt) => {
    time += dt;
    const slot = W / 2 + Math.sin(time * 0.9) * 158;
    paddleX = clamp(paddleX + steerBy() * 315 * dt, 48, W - 48);
    const fromY = ball.y;
    ball.x += dt * ball.vx;
    ball.y += dt * ball.vy;
    if (ball.x < 7 || ball.x > W - 7) {
      ball.x = clamp(ball.x, 7, W - 7);
      ball.vx *= -1;
    }
    if (ball.vy < 0 && !hit && fromY >= 47 && ball.y < 47 && Math.abs(ball.x - slot) < 46) {
      score++;
      hit = true;
      status();
      if (score >= 6) { ctx.finish((zh ? '六个包裹全部投递。' : "All six parcels delivered!"), score); return; }
    }
    if (ball.y < 8) { ball.y = 8; ball.vy = Math.abs(ball.vy); }
    if (ball.vy > 0 && fromY <= 259 && ball.y > 259 && Math.abs(ball.x - paddleX) < 52) {
      ball.y = 259;
      ball.vy = -Math.min(245, Math.abs(ball.vy) + 5);
      ball.vx = (ball.x - paddleX) * 5.3;
      hit = false;
    }
    if (ball.y > H + 5) {
      reserve--;
      status();
      if (!reserve) { ctx.finish((zh ? `球用完了 · 投递 ${score} 次。` : `Out of balls · Deliveries: ${score}`), score); return; }
      Object.assign(ball, { x: paddleX, y: 233, vx: reserve === 2 ? -100 : 100, vy: -170 });
      hit = false;
    }
    clear();
    rect(slot - 45, 34, 90, 13, hit ? '#789e8a' : green);
    rect(paddleX - 46, 267, 92, 9, ice);
    circle(ball.x, ball.y, 7, peach);
  });
}

function river(ctx) {
  const { rect, circle, label, clear, run } = scene(ctx, (zh ? '河岸渡步游戏画面' : "River Crossing game area"));
  let time = 0;
  let x = W / 2;
  let row = 5;
  let best = 0;
  let lives = 3;
  let last = '';
  const tracks = [41, -48, 36, -54];
  const wrap = (value) => ((value % 180) + 180) % 180;
  function platforms(lane) {
    return range(5).map((index) => -180 + index * 180 + wrap(time * tracks[lane] + lane * 34));
  }
  function move(dx, dy) {
    x = clamp(x + dx * 48, 15, W - 15);
    row = clamp(row + dy, 0, 5);
    best = Math.max(best, 5 - row);
    if (row === 0) ctx.finish((zh ? '抵达对岸。' : "You reached the far bank!"), best);
  }
  ctx.arrows(move);
  const status = () => ctx.status((zh ? `前方 ${row} 排 · 剩余 ${lives} 次机会` : `Rows ahead: ${row} · Lives: ${lives}`));
  status();
  run((dt) => {
    time += dt;
    if (row > 0 && row < 5) {
      const lane = row - 1;
      x += tracks[lane] * dt;
      if (x < 6 || x > W - 6 || !platforms(lane).some((left) => x >= left + 3 && x <= left + 131)) {
        lives--;
        if (!lives) { ctx.finish((zh ? '掉进水里了，试着看准浮台的位置。' : "You fell in. Watch the platforms before moving."), best); return; }
        x = W / 2;
        row = 5;
      }
    }
    const message = (zh ? `前方 ${row} 排 · 剩余 ${lives} 次机会` : `Rows ahead: ${row} · Lives: ${lives}`);
    if (message !== last) { last = message; status(); }
    clear();
    rect(0, 50, W, 200, '#315957');
    for (const lane of range(4)) {
      for (const left of platforms(lane)) rect(left, (lane + 1) * 50 + 7, 134, 36, lane % 2 ? ice : '#bcce8f');
    }
    label((zh ? '对岸' : "Bank"), W / 2, 25, green);
    circle(x, row * 50 + 25, 11, peach);
  });
}

function gems(ctx) {
  const { canvas, rect, label, clear, run } = scene(ctx, (zh ? '落石分拣游戏画面' : "Gem Sort game area"));
  const colors = [peach, ice, lavender];
  const symbols = ['◆', '●', '▲'];
  let column = 1;
  let bin = 0;
  let points = 0;
  let lives = 4;
  let gem = { x: random(3), kind: random(3), y: 20 };
  const shift = (amount) => { column = clamp(column + amount, 0, 2); };
  const change = () => { bin = (bin + 1) % 3; };
  ctx.controls([[(zh ? '← 左移' : "← Left"), () => shift(-1)], [(zh ? '换筐' : "Switch basket"), change], [(zh ? '右移 →' : "Right →"), () => shift(1)]]);
  ctx.listen(canvas, 'pointerdown', (event) => {
    const box = canvas.getBoundingClientRect();
    const selected = clamp(Math.floor((event.clientX - box.left) / box.width * 3), 0, 2);
    if (selected === column) change();
    else column = selected;
  });
  ctx.key((key, event) => {
    if (![' ', 'ArrowLeft', 'ArrowRight'].includes(key)) return false;
    if (!event.repeat) {
      if (key === ' ') change();
      else shift(key === 'ArrowLeft' ? -1 : 1);
    }
    return true;
  });
  const status = () => ctx.status((zh ? `分拣 ${points} / 12 · 剩余 ${lives} 次机会` : `Sorted ${points} / 12 · Lives ${lives}`));
  status();
  run((dt) => {
    gem.y += (108 + points * 7) * dt;
    if (gem.y >= 258) {
      if (gem.x === column && gem.kind === bin) points++;
      else lives--;
      status();
      if (!lives || points >= 12) {
        ctx.finish(lives ? (zh ? '分拣完成。' : "All gems sorted!") : (zh ? `机会用完 · 分拣 ${points} 颗宝石。` : `Out of lives · Gems sorted: ${points}`), points);
        return;
      }
      gem = { x: random(3), kind: random(3), y: 18 };
    }
    clear();
    for (const edge of [160, 320]) rect(edge, 0, 2, H, '#49685a');
    label(symbols[gem.kind], 80 + gem.x * 160, gem.y, colors[gem.kind], 34);
    rect(29 + column * 160, 253, 102, 38, colors[bin]);
    label(symbols[bin], 80 + column * 160, 272, ink, 22);
  });
}

function orbit(ctx) {
  const { canvas, pen, circle, clear, run } = scene(ctx, (zh ? '轨道穿线游戏画面' : "Orbit Thread game area"));
  const centerX = W / 2;
  const centerY = H / 2;
  const radius = [69, 110];
  let angle = 0;
  let lane = 0;
  let targetLane = random(2);
  let gate = 1.8;
  let points = 0;
  let lives = 3;
  const location = (r, azimuth) => [centerX + Math.cos(azimuth) * r, centerY + Math.sin(azimuth) * r];
  actionButton(ctx, canvas, (zh ? '切换轨道' : "Switch orbit"), () => { lane ^= 1; });
  const status = () => ctx.status((zh ? `通过 ${points} / 12 道光门 · 剩余 ${lives} 次机会` : `Gates ${points} / 12 · Lives ${lives}`));
  status();
  run((dt) => {
    angle += (1.52 + points * .065) * dt;
    if (angle >= gate) {
      if (lane === targetLane) points++;
      else lives--;
      status();
      if (points >= 12 || !lives) {
        ctx.finish(lives ? (zh ? '穿过全部 12 道光门。' : "All 12 gates cleared!") : (zh ? `通过了 ${points} 道光门。` : `Gates cleared: ${points}`), points);
        return;
      }
      gate += 1.15 + random(85) / 100;
      targetLane = random(2);
    }
    clear();
    for (const r of radius) {
      pen.beginPath();
      pen.arc(centerX, centerY, r, 0, tau);
      pen.strokeStyle = '#86a695';
      pen.lineWidth = 2;
      pen.stroke();
    }
    circle(...location(radius[targetLane], gate), 13, green);
    circle(...location(radius[targetLane], gate), 7, ink);
    circle(...location(radius[lane], angle), 8, peach);
  });
}

export const arcade = {
  'star-drift': drift, 'roof-run': runner, 'paddle-post': paddle,
  'river-steps': river, 'gem-sort': gems, 'orbit-thread': orbit,
};
