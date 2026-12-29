import { makeRound } from './core.js';
import { guardRound, takeRound } from './round-transfer.js';
import { enableFocus } from './focus.js';
import { read, visit, write } from './storage.js';
import { puzzle } from './puzzle.js';
import { memory } from './memory.js';
import { reflex } from './reflex.js';
import { arcade } from './motion.js';
import { tabletop } from './tabletop.js';

const zh = document.documentElement.lang.startsWith('zh');

const registry = { ...puzzle, ...memory, ...reflex, ...arcade, ...tabletop };
const panel = document.querySelector('[data-player]');
const game = panel.dataset.player;
const stage = document.querySelector('#game-stage');
const start = document.querySelector('#game-start');
const status = document.querySelector('#game-status');
const best = document.querySelector('#game-best');
let round;

function showBest() {
  const score = read('best-' + game, null);
  best.hidden = typeof score !== 'number';
  if (!best.hidden) best.textContent = (zh ? `本机最高分 ${score}` : `Best on this device: ${score}`);
}

function finish(score) {
  if (Number.isFinite(score) && score > read('best-' + game, -1)) {
    write('best-' + game, score);
    showBest();
  }
  start.textContent = (zh ? '再玩一局' : "Play again");
}

function run(resume) {
  round?.cancel();
  stage.replaceChildren();
  start.textContent = (zh ? '重新开始' : "Restart");
  status.textContent = '';
  round = makeRound(stage, (message) => { status.textContent = message; }, finish);
  round.resume = resume;
  try {
    registry[game](round);
    visit(game);
    stage.querySelector('canvas, button, input')?.focus({ preventScroll: true });
  } catch (error) {
    round.finish((zh ? '游戏启动失败，请刷新页面后重试。' : "Could not start this game. Reload the page and try again."));
    console.error(error);
  }
}

enableFocus(panel);
guardRound(() => round?.active, () => round.snapshot?.());
start.addEventListener('click', () => run());
showBest();
const saved = takeRound();
if (saved) run(saved);
