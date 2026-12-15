export const categories = {
  puzzle: '益智',
  memory: '记忆',
  reflex: '反应',
  arcade: '街机',
  tabletop: '棋盘',
};

const game = (id, title, category, icon, description, tip) => ({
  id, title, category, icon, description, tip,
});

export const games = [
  game('light-garden', '灯格花园', 'puzzle', '✦', '准备闭园了。关掉一盏，邻居怎么又亮了？', '点击一格会翻转自己和上下左右相邻的灯。棋盘从可解状态随机生成。'),
  game('sliding-cargo', '滑轨货箱', 'puzzle', '◫', '八个货箱排好队，给空位留个右下角。', '点击空位旁的数字，目标是从左到右排成 1 到 8，右下角留空。'),
  game('ink-maze', '墨迹迷宫', 'puzzle', '⤴', '出口还在，昨天记住的路线可不管用了。', '用方向键或屏幕方向键移动。每局的墙壁和通路都会改变。'),
  game('color-tide', '颜色涨潮', 'puzzle', '◉', '从左上角泼一滴颜色，几步能染完整盘？', '选一种颜色，让起点连通区域变色，并与相邻的同色格合并。'),
  game('pixel-clues', '像素线索', 'puzzle', '▦', '数字给线索，你负责让藏起来的像素画现身。', '数字代表一段连续填色格的长度。每行或列内的色块之间至少空一格。'),
  game('crate-courier', '箱子快递', 'puzzle', '▣', '两箱快递等签收。推到墙角可没人来拉。', '用方向键移动，每次可以推动一个箱子。箱子陷入角落时可以撤回一步。'),
  game('pair-post', '图案邮局', 'memory', '♢', '六对邮件寄散了，翻牌给它们找个伴。', '记住翻过的牌。找到全部六组配对即可完成。'),
  game('echo-lanterns', '回声灯笼', 'memory', '♫', '灯笼先亮一遍，你来复读。每轮加一盏。', '观看灯笼依次亮起，再用按钮输入同样的顺序。每完成一轮会多一盏。'),
  game('number-pocket', '数字口袋', 'memory', '⑧', '把数字装进口袋，开头的零也别漏了。', '看完数字后等题面消失。请保留开头的 0 和原有顺序。'),
  game('vanished-square', '消失的方格', 'memory', '◩', '眨个眼就少了一格，谁提前下班了？', '先记住亮格阵列，第二次出现时选择消失的格子。'),
  game('trail-map', '脚印地图', 'memory', '⌁', '记住脚印再原路走一遍。地上的线索会消失。', '路线从任意格开始，相邻两步共用一条边。等路线消失后再输入。'),
  game('odd-print', '找不同色块', 'memory', '◈', '一群图案里混进了一个冒牌货。趁倒计时还在，揪出它。', '在倒计时结束之前找出不同的符号。每轮棋盘会逐渐变大。'),
  game('green-signal', '信号灯起跑', 'reflex', '◍', '绿灯亮了再点。手指抢跑可得重来。', '点一下进入等待，绿灯出现后再点。过早点击需要重试。'),
  game('firefly-tap', '萤火点点', 'reflex', '❋', '萤火虫只演 18 秒，看看你能点中几只。', '光点会在棋盘中换位置，瞄准当前亮格再点击。'),
  game('ink-or-word', '墨色选择', 'reflex', '◒', '字会骗人，墨色才算数。眼睛和嘴谁更快？', '字义和墨色各自变化。用下方色名回答墨色，20 秒内累计正确题数。'),
  game('tempo-stop', '节奏停表', 'reflex', '◷', '不用看表，心里那只钟能停准吗？', '读清目标时间，按开始并默数。停表后会显示误差。'),
  game('number-sprint', '口算冲刺', 'reflex', '＋', '给口算 25 秒，算错一题还得倒扣一分。', '选一个答案进入下一题。答错扣一分，分数最低为零。'),
  game('lane-signal', '车道信号', 'reflex', '⇆', '跟灯换道，方向没变难，留给你的时间变少了。', '在灯带消失前点击对应方向。每轮可用时间缩短，方向键也可使用。'),
  game('star-drift', '星屑漂流', 'arcade', '✧', '开小船捡齐 14 颗星屑，碎石就别顺手带了。', '用方向键或拖动小船横移。收集 14 颗星屑，碎石碰撞会消耗一格护盾。'),
  game('roof-run', '屋顶跑线', 'arcade', '⬈', '屋顶有 12 道挡板，助跑的时间越来越奢侈。', '点击画面或按空格跳跃。安全跨过 12 个挡板即可到达终点。'),
  game('paddle-post', '反弹投递', 'arcade', '⤢', '收件箱自己会跑。用滑板把球弹进目标六次。', '拖动滑板或使用左右键。投中六次即可完成，有三次补球机会。'),
  game('river-steps', '河岸渡步', 'arcade', '≈', '踩浮台去对岸，河面可没有人行道。', '方向键或屏幕方向键每次移动一格。停在水面时，角色需要站在浮台上。'),
  game('gem-sort', '落石分拣', 'arcade', '◆', '宝石从天而降，接之前先看看筐的形状。', '用左右键换栏，用点击或空格换筐。接住同形宝石得分，接错会消耗机会。'),
  game('orbit-thread', '轨道穿线', 'arcade', '◎', '在内外轨道来回跳，给 12 道光门逐一打卡。', '点画面或按空格换轨。接近光门时切换到相同半径，通过 12 道光门。'),
  game('garden-lines', '花圃三连', 'tabletop', '✿', '你种花，电脑种叶子。谁先连成三个？', '你的标记是花，电脑是叶。横、竖或斜方向三个相同标记连成一线即获胜。'),
  game('stone-harbor', '石子港湾', 'tabletop', '◌', '三堆石子随你挑，最后那一颗才是大奖。', '每次任选一堆并取走至少一颗。电脑会计算剩下的石堆。'),
  game('code-lantern', '灯塔密码', 'tabletop', '▤', '四个数字不重样。谁猜对了，谁又站错了位？', '输入四个不同数字。反馈区分位置正确和存在于密码中的数字。'),
  game('dice-summit', '骰子登顶', 'tabletop', '⚄', '攒够分就收手？骰子上的 1 正等你再来一次。', '掷到 1 会清空本轮分数。收分后开始下一轮，五轮内拿到 55 分。'),
  game('target-sum', '目标算式', 'tabletop', '⊕', '数字各用一次以内，给目标值拼条路出来。', '每个原始数字最多用一次，先选两个数字，再选运算符。中间结果可继续参与运算。'),
  game('edge-parcels', '方格夺地', 'tabletop', '⌗', '前三条边都白忙，补上第四条才算你的地盘。', '完成方格的最后一条边会获得一分并再走一步。画完所有边后比较得分。'),
];

export const classics = [
  game('2048', '2048', 'puzzle', '2ⁿ', '两个 2 碰成 4，一路滑到 2048 还差几步？', ''),
  game('minesweeper', '扫雷', 'puzzle', '⚑', '数字都在悄悄报信。插好旗，给安全格开条路。', ''),
];

const english = {
  'light-garden': ["Light Garden", "Closing time. Why did the lights next door come back on?", "Tap a tile to flip it and its neighbors above, below, left and right. Each board has a solution."],
  'sliding-cargo': ["Sliding Cargo", "Line up eight crates. Save the bottom right for the gap.", "Tap a number next to the gap. Arrange tiles 1 through 8 from left to right, leaving the bottom right empty."],
  'ink-maze': ["Ink Maze", "New maze, new exit route. Yesterday’s map can take the day off.", "Move with the arrow keys or on-screen buttons. Every new maze has different walls and paths."],
  'color-tide': ["Color Tide", "Start a splash at the top left. Can one color take the board in time?", "Pick a color to repaint the connected area at the start and absorb matching tiles along its edges."],
  'pixel-clues': ["Pixel Clues", "The numbers know the picture. Coax it out one pixel at a time.", "Each number tells you how many consecutive squares to fill. Leave a gap between groups in each row and column."],
  'crate-courier': ["Crate Courier", "Two crates to deliver. Nobody signed up to pull them out of corners.", "Use the arrow keys to move. Push one crate at a time. Undo your last move if you get stuck in a corner."],
  'pair-post': ["Pair Post", "Six pairs of letters got mixed up. Flip the cards to reunite them.", "Remember the cards you turn over. Find all six pairs to finish."],
  'echo-lanterns': ["Echo Lanterns", "Copy the lanterns in order. Each round adds one more to remember.", "Watch the lights and tap the buttons in the same order. Each round adds one light."],
  'number-pocket': ["Number Pocket", "Pocket the digits before they vanish. Even the leading zero counts.", "Wait for the digits to disappear, then enter them in order. Keep any leading zeros."],
  'vanished-square': ["Vanishing Square", "Blink and a square clocks out early. Which one?", "Memorize the lit squares. When the pattern returns, tap the one that went dark."],
  'trail-map': ["Trail Map", "Retrace the footsteps after the trail disappears.", "The trail can start anywhere. Each step shares an edge with the last. Wait for the trail to fade before retracing it."],
  'odd-print': ["Odd Print", "One symbol is bluffing. Spot it before the clock runs out.", "Tap the symbol that differs from the others. The board grows as you advance."],
  'green-signal': ["Green Signal", "Wait for green. An impatient finger earns a restart.", "Tap once to get ready. Tap again when the light turns green. Jump the gun and you’ll need to retry."],
  'firefly-tap': ["Firefly Tap", "The fireflies are on for 18 seconds. How many can you tap?", "Watch the board and tap the glowing square before it moves again."],
  'ink-or-word': ["Ink or Word", "Trust the ink. The word is trying to talk you out of it.", "Ignore what the word says and tap the name of its ink color. Score as many points as you can in 20 seconds."],
  'tempo-stop': ["Tempo Stop", "Stop at the target time. How well is your inner clock calibrated?", "Check the target, start the timer and count silently. Stop to see how close you came."],
  'number-sprint': ["Number Sprint", "A 25-second maths sprint. A wrong answer costs a point.", "Pick an answer to move on. A wrong answer costs one point. Your score can’t go below zero."],
  'lane-signal': ["Lane Signal", "Follow the signal to change lanes. The lights get less patient.", "Tap the indicated direction or press the matching arrow key before the light goes out. Each round gives you less time."],
  'star-drift': ["Star Drift", "Pilot your boat to 14 stars. Leave the rocks out of the collection.", "Use the arrow keys or drag the ship sideways. Collect 14 pieces of stardust. Each collision costs one shield."],
  'roof-run': ["Rooftop Run", "Twelve rooftop hurdles. The run-up keeps getting faster.", "Tap the screen or press Space to jump. Clear 12 hurdles to reach the finish."],
  'paddle-post': ["Paddle Post", "The mailbox keeps moving. Bounce six deliveries into the target.", "Drag the paddle or use the left and right arrow keys. Make six deliveries with three spare balls."],
  'river-steps': ["River Crossing", "Hop across on moving platforms. The river forgot the sidewalk.", "Move one square at a time with the arrow keys or on-screen buttons. Stay on a platform when crossing water."],
  'gem-sort': ["Gem Sort", "It’s raining gems. Check the shape of your basket first.", "Use the left and right arrow keys to change lanes. Tap or press Space to swap baskets. A shape mismatch costs a life."],
  'orbit-thread': ["Orbit Thread", "Hop between orbits and check in at all 12 gates.", "Tap or press Space to change orbits. Match the radius of each approaching gate to pass through all 12."],
  'garden-lines': ["Garden Lines", "You plant flowers. The computer plants leaves. First to three in a row wins.", "You play flowers and the computer plays leaves. Get three in a row horizontally, vertically or diagonally."],
  'stone-harbor': ["Stone Harbor", "Three piles to choose from. The last stone is the prize.", "Take at least one stone from any one pile. The computer plans its move based on the remaining stones."],
  'code-lantern': ["Lighthouse Code", "Four different digits. Which ones turned up in the wrong seats?", "Enter four different digits. The clues count digits in the right spots and digits that belong elsewhere in the code."],
  'dice-summit': ["Dice Summit", "Bank the points or roll again? A one would love to meet you.", "Rolling a 1 wipes out the points for this round. Bank points to start the next round. Reach 55 points in five rounds."],
  'target-sum': ["Target Sum", "Build a path to the target. Each starting number gets one turn at most.", "Choose two numbers and an operator. Use each starting number once at most. You can use intermediate results in later steps."],
  'edge-parcels': ["Edge Parcels", "Draw the fourth side and claim the square. Thanks for the other three.", "Draw the last side of a square to earn a point and another turn. The highest score wins when all edges are drawn."],
  '2048': ["2048", "Two twos make four. How many slides until 2048?", ""],
  'minesweeper': ["Minesweeper", "Read the numbers, plant the flags and give the safe squares a way out.", ""],
};

function translate(entry) {
  const [title, description, tip] = english[entry.id];
  return { ...entry, title, description, tip };
}

export function arcade(zh) {
  if (zh) return { categories, games, classics };
  return {
    categories: { puzzle: 'Puzzles', memory: 'Memory', reflex: 'Reflexes', arcade: 'Arcade', tabletop: 'Board games' },
    games: games.map(translate),
    classics: classics.map(translate),
  };
}
