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
  game('light-garden', '灯格花园', 'puzzle', '✦', '点击翻转灯格，试着让整座花园熄灯。', '点击一格会翻转自己和上下左右相邻的灯。棋盘从可解状态随机生成。'),
  game('sliding-cargo', '滑轨货箱', 'puzzle', '◫', '借一个空位把八个箱子排回顺序。', '点击空位旁的数字，目标是从左到右排成 1 到 8，右下角留空。'),
  game('ink-maze', '墨迹迷宫', 'puzzle', '⤴', '在随机迷宫里找到出口。', '用方向键或屏幕方向键移动。每局的墙壁和通路都会改变。'),
  game('color-tide', '颜色涨潮', 'puzzle', '◉', '从左上角开始，用有限步数铺满棋盘。', '选一种颜色，让起点连通区域变色，并与相邻的同色格合并。'),
  game('pixel-clues', '像素线索', 'puzzle', '▦', '从行列数字推断隐藏的像素图案。', '数字代表一段连续填色格的长度。每行或列内的色块之间至少空一格。'),
  game('crate-courier', '箱子快递', 'puzzle', '▣', '沿仓库通道，把两个箱子送到标记点。', '用方向键移动，每次可以推动一个箱子。箱子陷入角落时可以撤回一步。'),
  game('pair-post', '图案邮局', 'memory', '♢', '翻两张牌，找出图案相同的邮件。', '记住翻过的牌。找到全部六组配对即可完成。'),
  game('echo-lanterns', '回声灯笼', 'memory', '♫', '记住亮灯的顺序，跟着重放。', '观看灯笼依次亮起，再用按钮输入同样的顺序。每完成一轮会多一盏。'),
  game('number-pocket', '数字口袋', 'memory', '⑧', '短暂记住数字，再把它们原样输入。', '看完数字后等题面消失。请保留开头的 0 和原有顺序。'),
  game('vanished-square', '消失的方格', 'memory', '◩', '两次观察之间，找出少掉的那一格。', '先记住亮格阵列，第二次出现时选择消失的格子。'),
  game('trail-map', '脚印地图', 'memory', '⌁', '沿着看过的路线依次点击格子。', '路线从任意格开始，相邻两步共用一条边。等路线消失后再输入。'),
  game('odd-print', '找不同色块', 'memory', '◈', '扫视色块阵列，找出图案不同的一个。', '在倒计时结束之前找出不同的符号。每轮棋盘会逐渐变大。'),
  game('green-signal', '信号灯起跑', 'reflex', '◍', '等到绿灯，再点下去测反应时间。', '点一下进入等待，绿灯出现后再点。过早点击需要重试。'),
  game('firefly-tap', '萤火点点', 'reflex', '❋', '在 18 秒内点中尽可能多的光点。', '光点会在棋盘中换位置，瞄准当前亮格再点击。'),
  game('ink-or-word', '墨色选择', 'reflex', '◒', '看字的墨色，选择对应的颜色名称。', '字义和墨色各自变化。用下方色名回答墨色，20 秒内累计正确题数。'),
  game('tempo-stop', '节奏停表', 'reflex', '◷', '凭感觉在目标秒数停表。', '读清目标时间，按开始并默数。停表后会显示误差。'),
  game('number-sprint', '口算冲刺', 'reflex', '＋', '在 25 秒内完成尽量多的加减法。', '选一个答案进入下一题。答错扣一分，分数最低为零。'),
  game('lane-signal', '车道信号', 'reflex', '⇆', '根据方向提示切换车道。', '在灯带消失前点击对应方向。每轮可用时间缩短，方向键也可使用。'),
  game('star-drift', '星屑漂流', 'arcade', '✧', '驾驶小船收集星屑，避开彩色碎石。', '用方向键或拖动小船横移。收集 14 颗星屑，碎石碰撞会消耗一格护盾。'),
  game('roof-run', '屋顶跑线', 'arcade', '⬈', '跳过屋顶挡板，在速度上涨前稳住节奏。', '点击画面或按空格跳跃。安全跨过 12 个挡板即可到达终点。'),
  game('paddle-post', '反弹投递', 'arcade', '⤢', '用滑板反弹球，把包裹投进移动目标。', '拖动滑板或使用左右键。投中六次即可完成，有三次补球机会。'),
  game('river-steps', '河岸渡步', 'arcade', '≈', '踩着移动浮台，从下岸走到上岸。', '方向键或屏幕方向键每次移动一格。停在水面时，角色需要站在浮台上。'),
  game('gem-sort', '落石分拣', 'arcade', '◆', '把分类筐移到落下的宝石下方。', '用左右键换栏，用点击或空格换筐。接住同形宝石得分，接错会消耗机会。'),
  game('orbit-thread', '轨道穿线', 'arcade', '◎', '在内外两条轨道之间跳转，穿过光门。', '点画面或按空格换轨。接近光门时切换到相同半径，通过 12 道光门。'),
  game('garden-lines', '花圃三连', 'tabletop', '✿', '你和电脑轮流在花圃落子，先连成一排。', '你的标记是花，电脑是叶。横、竖或斜方向三个相同标记连成一线即获胜。'),
  game('stone-harbor', '石子港湾', 'tabletop', '◌', '从三个石堆取石，争取拿到最后一颗。', '每次任选一堆并取走至少一颗。电脑会计算剩下的石堆。'),
  game('code-lantern', '灯塔密码', 'tabletop', '▤', '用位置与命中提示猜出四位密码。', '输入四个不同数字。反馈区分位置正确和存在于密码中的数字。'),
  game('dice-summit', '骰子登顶', 'tabletop', '⚄', '掷骰攒分，在遇到 1 之前选择收分。', '掷到 1 会清空本轮分数。收分后开始下一轮，五轮内拿到 55 分。'),
  game('target-sum', '目标算式', 'tabletop', '⊕', '挑选数字和运算符，把给定数字算到目标值。', '每个原始数字最多用一次，先选两个数字，再选运算符。中间结果可继续参与运算。'),
  game('edge-parcels', '方格夺地', 'tabletop', '⌗', '与电脑轮流画一条边，围成的格子归你。', '完成方格的最后一条边会获得一分并再走一步。画完所有边后比较得分。'),
];

export const classics = [
  game('2048', '2048', 'puzzle', '2ⁿ', '滑动数字方块，合并相同数字。', ''),
  game('minesweeper', '扫雷', 'puzzle', '⚑', '根据数字标出地雷，打开安全区域。', ''),
];

const english = {
  'light-garden': ["Light Garden", "Switch off every light in the garden.", "Tap a tile to flip it and its neighbors above, below, left and right. Each board has a solution."],
  'sliding-cargo': ["Sliding Cargo", "Use the empty space to put eight crates in order.", "Tap a number next to the gap. Arrange tiles 1 through 8 from left to right, leaving the bottom right empty."],
  'ink-maze': ["Ink Maze", "Find a route through a shifting maze.", "Move with the arrow keys or on-screen buttons. Every new maze has different walls and paths."],
  'color-tide': ["Color Tide", "Flood the entire board with one color.", "Pick a color to repaint the connected area at the start and absorb matching tiles along its edges."],
  'pixel-clues': ["Pixel Clues", "Uncover a hidden picture using number clues.", "Each number tells you how many consecutive squares to fill. Leave a gap between groups in each row and column."],
  'crate-courier': ["Crate Courier", "Push both crates onto their targets.", "Use the arrow keys to move. Push one crate at a time. Undo your last move if you get stuck in a corner."],
  'pair-post': ["Pair Post", "Flip cards to uncover matching symbols.", "Remember the cards you turn over. Find all six pairs to finish."],
  'echo-lanterns': ["Echo Lanterns", "Repeat the sequence of glowing lanterns.", "Watch the lights and tap the buttons in the same order. Each round adds one light."],
  'number-pocket': ["Number Pocket", "Recall a number after it disappears.", "Wait for the digits to disappear, then enter them in order. Keep any leading zeros."],
  'vanished-square': ["Vanishing Square", "Spot the missing light.", "Memorize the lit squares. When the pattern returns, tap the one that went dark."],
  'trail-map': ["Trail Map", "Retrace a trail from memory.", "The trail can start anywhere. Each step shares an edge with the last. Wait for the trail to fade before retracing it."],
  'odd-print': ["Odd Print", "Find the odd symbol before time runs out.", "Tap the symbol that differs from the others. The board grows as you advance."],
  'green-signal': ["Green Signal", "Test your reaction time at the light.", "Tap once to get ready. Tap again when the light turns green. Jump the gun and you’ll need to retry."],
  'firefly-tap': ["Firefly Tap", "Catch a flickering light as it moves.", "Watch the board and tap the glowing square before it moves again."],
  'ink-or-word': ["Ink or Word", "Identify the color of the ink.", "Ignore what the word says and tap the name of its ink color. Score as many points as you can in 20 seconds."],
  'tempo-stop': ["Tempo Stop", "Stop the clock at the target time.", "Check the target, start the timer and count silently. Stop to see how close you came."],
  'number-sprint': ["Number Sprint", "Race through a series of mental math problems.", "Pick an answer to move on. A wrong answer costs one point. Your score can’t go below zero."],
  'lane-signal': ["Lane Signal", "Follow a series of faster and faster signals.", "Tap the indicated direction or press the matching arrow key before the light goes out. Each round gives you less time."],
  'star-drift': ["Star Drift", "Collect stardust while dodging debris.", "Use the arrow keys or drag the ship sideways. Collect 14 pieces of stardust. Each collision costs one shield."],
  'roof-run': ["Rooftop Run", "Leap over hurdles on the rooftops.", "Tap the screen or press Space to jump. Clear 12 hurdles to reach the finish."],
  'paddle-post': ["Paddle Post", "Bounce the ball into the delivery zone.", "Drag the paddle or use the left and right arrow keys. Make six deliveries with three spare balls."],
  'river-steps': ["River Crossing", "Hop across moving platforms to the far bank.", "Move one square at a time with the arrow keys or on-screen buttons. Stay on a platform when crossing water."],
  'gem-sort': ["Gem Sort", "Catch falling gems in the matching basket.", "Use the left and right arrow keys to change lanes. Tap or press Space to swap baskets. A shape mismatch costs a life."],
  'orbit-thread': ["Orbit Thread", "Switch orbits to pass through glowing gates.", "Tap or press Space to change orbits. Match the radius of each approaching gate to pass through all 12."],
  'garden-lines': ["Garden Lines", "Line up three flowers before the computer does.", "You play flowers and the computer plays leaves. Get three in a row horizontally, vertically or diagonally."],
  'stone-harbor': ["Stone Harbor", "Take turns removing stones from the harbor.", "Take at least one stone from any one pile. The computer plans its move based on the remaining stones."],
  'code-lantern': ["Lighthouse Code", "Crack a four-digit code using the clues.", "Enter four different digits. The clues count digits in the right spots and digits that belong elsewhere in the code."],
  'dice-summit': ["Dice Summit", "Weigh each roll against the risk of losing your points.", "Rolling a 1 wipes out the points for this round. Bank points to start the next round. Reach 55 points in five rounds."],
  'target-sum': ["Target Sum", "Combine numbers to reach the target.", "Choose two numbers and an operator. Use each starting number once at most. You can use intermediate results in later steps."],
  'edge-parcels': ["Edge Parcels", "Draw edges to claim more squares than the computer.", "Draw the last side of a square to earn a point and another turn. The highest score wins when all edges are drawn."],
  '2048': ["2048", "Slide tiles and merge equal numbers.", ""],
  'minesweeper': ["Minesweeper", "Use number clues to flag mines and uncover safe squares.", ""],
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
