import catalog from './catalog.json';

export type Mode = 'js'|'ts'|'py'|'java';
export type Example = [values: number[] | string, answer: number, k?: number];
type Pair = [string,string];
const topics = {
  scan: ['数组扫描','Arrays'], hash: ['哈希表','Hash tables'], window: ['双指针与窗口','Two pointers & windows'],
  search: ['二分查找','Binary search'], stack: ['栈与队列','Stacks & queues'], dp: ['动态规划','Dynamic programming'],
  prefix:['前缀和与差分','Prefix sums & differences'], sort:['排序','Sorting'], greedy:['贪心','Greedy'],
  math:['数学与计数','Math & counting'], bits:['位运算','Bit manipulation'], simulation:['模拟','Simulation'],
  tree:['树','Trees'], links:['链表与环','Linked lists & cycles'], graph:['图','Graphs'],
  grid:['矩阵与网格','Matrices & grids'], string:['字符串','Strings']
} as const;
type Problem = {
  id: string, topic: keyof typeof topics, level: 1|2|3, time: string,
  name: Pair, prompt: Pair, hint: Pair, examples: Example[]
};

const bank: Problem[] = [
  {
    id:'net-change', topic:'scan', level:1, time:'O(n)',
    name:['书架净变化','Books in and out'],
    prompt:['每笔记录表示书架上增加或取走的册数。返回全天净变化，取走的书用负数表示。空记录返回 0。',
      'Each entry adds books to a shelf or removes them. A negative value means books left the shelf. Return the net change over the day, or 0 for an empty log.'],
    hint:['从 0 开始逐笔相加。负数可以直接参与计算。','Start at zero and add every entry, keeping its sign.'],
    examples:[[[4,-1,3],6],[[],0],[[7],7],[[-3,-5],-8],[[2,0,-2],0],[[5,-9,1],-3]]
  },
  {
    id:'uptime', topic:'scan', level:1, time:'O(n)',
    name:['连续在线','Longest uptime'],
    prompt:['探针每分钟写一条记录，1 表示在线，0 表示断开。求连续在线的最长分钟数。全程断开或记录为空时返回 0。',
      'A probe records 1 for an online minute and 0 for an outage. Return the longest uninterrupted run of online minutes. Return 0 for an empty log or a complete outage.'],
    hint:['遇到 0 就把当前长度归零。每次累加后立即更新最大值，覆盖以 1 结尾的情况。',
      'Reset the current run on a zero. Update the best length after each one so the last run also counts.'],
    examples:[[[1,1,0,1,1,1],3],[[0,0],0],[[1],1],[[],0],[[1,1,0,1],2],[[0,1,0,1,0],1]]
  },
  {
    id:'first-repeat', topic:'hash', level:1, time:'O(n)',
    name:['第一条重复事件','First repeated event'],
    prompt:['按到达顺序扫描事件编号，返回第一次发现重复时的下标，下标从 0 开始。全部唯一时返回 -1。',
      'Scan event IDs in arrival order. Return the zero-based index where you first see an ID a second time. Return -1 if all IDs are unique.'],
    hint:['把已经看过的编号放进集合。先查询，再插入。要返回的是第二次出现的位置。',
      'Keep a set of seen IDs. Check before inserting and report the position of the second occurrence.'],
    examples:[[[9,4,4,9],2],[[5,5],1],[[], -1],[[-1,0,-1],2],[[3,1,2,4],-1],[[6],-1],[[1,2,3,1,2],3]]
  },
  {
    id:'best-hour', topic:'window', level:1, time:'O(n)',
    name:['最忙的时段','Busiest interval'],
    prompt:['数组按分钟记录访问量。求连续 k 分钟内的最大访问总量。k 为正数，记录不足 k 条时返回 0。',
      'Each entry is the visit count for a minute. Find the greatest total over exactly k consecutive minutes. k is positive. Return 0 when fewer than k minutes are available.'],
    hint:['先算第一个窗口的总数。向右移动一格时加上新值，再减去离开的值。',
      'Sum the first window. Each time it moves, add the incoming count and subtract the outgoing count.'],
    examples:[[[2,8,1,6],10,2],[[1,2,7,4],13,3],[[8],8,1],[[],0,2],[[9,5],0,3],[[0,0,0],0,1],[[2,3,2],7,3]]
  },
  {
    id:'lower-bound',topic:'search',level:1,time:'O(log n)',
    name:['第一条达标记录','First qualifying score'],
    prompt:['分数已按非递减顺序排列。返回第一个大于或等于 k 的下标，从 0 开始。若全部小于 k，返回数组长度。',
      'Scores are sorted in nondecreasing order. Return the first zero-based index with a score at least k. If all scores are lower, return the length.'],
    hint:['维护左闭右开区间 [lo, hi)。中点等于 k 时，左侧可能还有相同分数，继续压缩右界。',
      'Keep a half-open interval [lo, hi). An equal score may have an earlier twin, so move the right boundary to the midpoint.'],
    examples:[[[1,4,4,9],1,4],[[],0,3],[[1,2],2,5],[[-8,-4,0],1,-6],[[5,5,5],0,5],[[0],0,-1],[[3,8,11],2,9]]
  },
  {
    id:'pair-count',topic:'hash',level:2,time:'O(n)',
    name:['拼满一箱','Pairs that fill a crate'],
    prompt:['每个数代表一件物品的重量。求满足 i < j 且两件重量之和等于 k 的下标对数量。相同重量的物品分别计数。',
      'Count pairs of item positions i < j whose weights add to k. Items of the same weight still occupy distinct positions.'],
    hint:['遍历到 x 时，先累加以前出现的 k − x 的次数，再记录 x。三个相同重量可以组成三对。',
      'For each x, add the number of earlier items weighing k − x before recording x. Three equal weights can form three pairs.'],
    examples:[[[1,3,2,2,3],3,4],[[2,2,2],3,4],[[0,0,0,0],6,0],[[9],0,18],[[],0,3],[[1,1,3,3],4,4],[[1,5,9],0,4]]
  },
  {
    id:'unique-run',topic:'window',level:2,time:'O(n)',
    name:['互不重复的播放列表','A playlist without repeats'],
    prompt:['歌曲编号按播放顺序排列。求最长连续片段的长度，片段中每首歌最多出现一次。空列表返回 0。',
      'Track IDs are in playback order. Find the length of the longest contiguous segment that plays each track at most once. An empty playlist scores 0.'],
    hint:['保存每首歌上次出现的下标。重复时，左界移动到原左界和上次下标加一中的较大值。',
      'Store the last index of each track. On a repeat, move the left edge to the larger of its current position and one past the previous index.'],
    examples:[[[2,5,2,7,3],4],[[1,2,2,1],2],[[],0],[[1,1,1],1],[[4,2,1,3],4],[[9,8,9,9,7],2]]
  },
  {
    id:'boat-count',topic:'window',level:2,time:'O(n log n)',
    name:['两人一船','Two seats per boat'],
    prompt:['一条船最多坐两人，载重上限为 k。每个人的体重为正且不超过 k。可以重新安排搭配，求运完所有人最少需要几条船。',
      'A boat takes at most two passengers with a combined weight of at most k. Each passenger weighs between 1 and k. Rearrange the passengers to use the fewest boats.'],
    hint:['先排序，每轮安排最重的人上船。若最轻的人也能同行，就同时移动两个指针。',
      'Sort the weights. Seat the heaviest remaining passenger, then add the lightest if they fit. Move both pointers when they share a boat.'],
    examples:[[[3,2,2,1],3,3],[[3,1,2,2],2,4],[[1,1,1],2,2],[[],0,5],[[5,5,5],3,5],[[4,2,3,1,1,1],3,5]]
  },
  {
    id:'balanced-stream',topic:'stack',level:1,time:'O(n)',
    name:['归档前的撤销','Undo before archiving'],
    prompt:['正数表示一次入账，0 表示撤销最近一笔仍有效的入账。没有可撤销的记录时忽略 0。返回最终的有效总金额。',
      'A positive value records a deposit. A zero undoes the most recent active deposit. Ignore zero if there is nothing to undo. Return the final active total.'],
    hint:['将有效金额压入栈，撤销时先检查栈是否为空。最后累加栈里的数。',
      'Push each deposit onto a stack. Check that the stack has an item before popping it. Sum what remains.'],
    examples:[[[4,3,0,8],12],[[0,1,0,0],0],[[4,0,5,0,2],2],[[7],7],[[],0],[[4,3,9,0,0],4]]
  },
  {
    id:'next-higher',topic:'stack',level:2,time:'O(n)',
    name:['等下一次升温','Waiting for warmer weather'],
    prompt:['对每一天，算出要等几天才会出现严格更高的温度。以后都没有更高温度的日子记 0。返回所有等待天数之和。',
      'For each day count how many days pass before a strictly warmer day. Count 0 if it never gets warmer. Return the sum of all waiting times.'],
    hint:['栈里放还在等待的日期下标。当今天比栈顶那天暖时，弹出下标并把间隔加入总数。',
      'Keep indices of days still waiting. While today is warmer than the top day, pop it and add the distance to the total.'],
    examples:[[[2,1,3],3],[[1,1,2],3],[[5,4,3],0],[[1,2,3,4],3],[[4,3,2,5],6],[[],0],[[1,3,2,4],4]]
  },
  {
    id:'pack-limit',topic:'search',level:3,time:'O(n log(S + 2))',
    name:['按顺序分批','Shipping in order'],
    prompt:['按给定顺序将正整数重量拆成至多 k 个连续批次，k 为正数。最重批次的总重量最小能是多少？空数组返回 0。S 表示总重量。',
      'Divide positive weights in their given order into at most k contiguous batches, with k positive. Minimize the heaviest batch total. Return 0 for no items. S is the total weight.'],
    hint:['在最大单件重量和总重量之间二分。给定上限时，尽量往当前批次装，统计需要几批。',
      'Search between the largest weight and the total. For each limit, pack each batch as fully as you can and count the batches needed.'],
    examples:[[[7,2,5,10,8],18,2],[[1,2,3,4,5],6,3],[[9],9,4],[[8,1,1],10,1],[[],0,1],[[2,2,2,2,2],6,2]]
  },
  {
    id:'peak-profit',topic:'scan',level:1,time:'O(n)',
    name:['只交易一次','One trade'],
    prompt:['给出每天的价格。先买入再在更晚的一天卖出，最多交易一次。返回最高收益。如果没有盈利机会，返回 0。',
      'Buy on one day and sell on a later day. Given daily prices, return the largest profit from at most one trade. Return 0 if no trade pays.'],
    hint:['记下此前最低价。用今天的价格减去它，看看能否刷新最高收益。',
      'Keep the lowest price seen so far. Compare today’s price minus that low to the best profit so far.'],
    examples:[[[7,1,5,3,6,4],5],[[9,7,4],0],[[6],0],[[],0],[[2,2,2],0],[[3,8,1,4],5]]
  },
  {
    id:'exact-sum',topic:'hash',level:3,time:'O(n)',
    name:['账本里的连续区间','Ledger intervals'],
    prompt:['账本有收入、支出和零金额记录。求总和恰好为 k 的非空连续区间数量。相互重叠的区间也要计入。',
      'A ledger has positive, negative and zero entries. Count nonempty contiguous intervals whose sum equals k. Overlapping intervals count separately.'],
    hint:['前缀和为 s 时，需要找出以前有多少个 s − k。初始把前缀和 0 的次数记作 1。',
      'For a running sum s, count earlier occurrences of s − k. Start with one occurrence of zero for intervals that begin at the first entry.'],
    examples:[[[1,2,1,2],3,3],[[0,0,0],6,0],[[1,-1,1],3,1],[[],0,0],[[-2,0,-2],4,-2],[[2,3],0,6]]
  },
  {
    id:'best-segment',topic:'dp',level:2,time:'O(n)',
    name:['最赚钱的一段','Best trading stretch'],
    prompt:['每个数是当天的净收益。必须选一段非空的连续日期，返回能得到的最大总收益。只有输入为空时允许选空段并返回 0。',
      'Each entry is a daily net gain. Choose a nonempty stretch of consecutive days with the largest total and return that total. Only an empty input permits an empty stretch worth 0.'],
    hint:['以今天结束的最佳区间，只有从今天重新开始和续上昨天两种选择。全为负数时也要选一天。',
      'The best stretch ending today either starts today or extends yesterday’s stretch. With all losses you must still pick a day.'],
    examples:[[[2,-5,4,-1,3],6],[[-5,-2,-7],-2],[[0],0],[[],0],[[3,2,1],6],[[5,-3,5,-12,6],7]]
  },
  {
    id:'spaced-picks',topic:'dp',level:2,time:'O(n)',
    name:['隔场听讲','Talks with breaks'],
    prompt:['每场讲座有一个非负兴趣分。听完一场至少要休息一场，可以跳过任意场次。求能获得的最大总分。',
      'Every talk has a nonnegative interest score. After attending a talk, skip at least the next one. You can skip as many as you like. Return the highest total score.'],
    hint:['保留前一场和前两场结束时的最优总分。参加当前场需要在前两场的结果上加分。',
      'Keep the best totals through one and two talks ago. Attending now adds the current score to the older total.'],
    examples:[[[4,5,4],8],[[2,7,9,3,1],12],[[0,0],0],[[],0],[[6],6],[[5,1,1,5],10]]
  },
  {
    id:'fewest-coins',topic:'dp',level:3,time:'O(n × k)',
    name:['最少兑换枚数','Fewest coins'],
    prompt:['给出正整数面额，每种硬币可无限使用。求组成金额 k 所需的最少枚数。k 为非负整数，正好凑出 0 元需要 0 枚，无法凑出时返回 -1。',
      'Each positive denomination is available in unlimited quantities. Return the fewest coins that make the nonnegative amount k exactly. Zero costs no coins. Return -1 if the amount is unreachable.'],
    hint:['设 dp[0] 为 0，用 k + 1 标记暂时不可达。按金额从小到大尝试最后一枚硬币，留意贪心选择大面额可能多用一枚。',
      'Set dp[0] to 0 and mark unknown amounts with k + 1. Work upwards, trying each coin as the final one. Taking the largest first can cost an extra coin.'],
    examples:[[[1,3,4],2,6],[[2,4],-1,7],[[5],0,0],[[], -1,1],[[],0,0],[[1,2,5],3,11],[[2,3,7],2,14]]
  }
];

const worked: Record<string,Pair> = {
  'net-change':['先算 4 − 1 得到 3，再加 3。','Start with 4 − 1, then add 3.'],
  uptime:['0 把记录分成长度 2 和 3 的两段。','The zero splits the log into runs of two and three.'],
  'first-repeat':['第二个 4 的下标是 2，早于第二个 9。','The second 4 at index 2 comes before the second 9.'],
  'best-hour':['三个窗口的总量依次为 10、9、7。','Window totals in order are 10, 9 and 7.'],
  'lower-bound':['两个 4 位于下标 1 和 2，要取靠左的 1。','The two fours are at indices 1 and 2. Choose the left one.'],
  'pair-count':['下标对为 (0,1)、(0,4)、(2,3)。','Index pairs are (0,1), (0,4) and (2,3).'],
  'unique-run':['遇到第二个 2 后，保留 [5,2,7,3]。','After the second 2, keep [5,2,7,3].'],
  'boat-count':['3 单独乘船，2 和 1 同船，另一位 2 单独乘船。','Seat 3 alone, pair 2 with 1, then seat the other 2 alone.'],
  'balanced-stream':['0 撤销 3，剩下 4 和 8。','Zero undoes the 3, leaving 4 and 8.'],
  'next-higher':['三个位置的等待时间是 2、1、0。','Wait times are 2, 1 and 0.'],
  'pack-limit':['分为 [7,2,5] 与 [10,8]。若上限降到 17，后两件必须拆开，至少要三批。','Use [7,2,5] and [10,8]. At 17 the final two have to split, forcing three batches.'],
  'peak-profit':['在 1 买入，之后在 6 卖出。','Buy at 1 and sell later at 6.'],
  'exact-sum':['三个相邻数对都凑成 3。','All three adjacent pairs sum to 3.'],
  'best-segment':['保留连续片段 [4,−1,3]。','Keep [4,−1,3] together.'],
  'spaced-picks':['取首尾两场，4 + 4 大于中间一场的 5。','Take both ends. Their 4 + 4 beats the middle 5.'],
  'fewest-coins':['用 3 + 3 只需两枚。先拿 4 则还要两枚 1。','Use 3 + 3. Starting with 4 costs two more coins of 1.']
};

const oldCosts: Record<string,string> = {
  'first-repeat':'hash', 'pair-count':'hash', 'unique-run':'hash','exact-sum':'hash','boat-count':'sort',
  'balanced-stream':'stack','next-higher':'stack','fewest-coins':'capacitydp'
};
type Table = Record<string,string[]>;
const { queries, stages, costs, inputs }: {queries:Table,stages:Table,costs:Table,inputs:Table} = catalog;
const records = catalog.exercises as [string,string,Example[],number[],Pair,Pair][];
const cat = (s: string) => s as keyof typeof topics;
const order = (s: string) => 'O(' + s + ')';
const sizes = (s: string) => s.replaceAll(/\bn\b/g,'m');

function localize(zh: boolean) {
  const i = zh ? 0 : 1;
  const t = (a:string,b:string) => zh ? a : b;
  const original = bank.map(p => {
    const cost = costs[oldCosts[p.id] ?? 'scan'];
    let reason = cost[2+i];
    if (p.id === 'pack-limit') reason = t('S 是总重量。每次二分扫描所有货物，只需记录当前重量和批数。','S is the total weight. Each probe scans the loads, retaining only counters and the current weight.');
    if (p.id === 'lower-bound') reason = t('每步把待查区间至少减半，只存两个边界和中点。','Halve the remaining interval each step, storing two bounds and a midpoint.');
    return { ...p, worked:worked[p.id][i], domain:'', query:'', stage:'', trace:[] as number[], secondary:p.topic,
      text:p.prompt[i], brief:p.prompt[i], guide:p.hint[i], steps:[p.hint[i]], rule:'',
      space:order(cost[1]), reason, stringInput:false };
  });
  const additions = records.map(([query, stage, examples, trace, proof, name]) => {
    const q = queries[query], s = stages[stage];
    const kind = s?.[3] ?? 'ints';
    const selected = costs[q[2]], initial = s && costs[s[2]];
    const topic = cat(s ? s[0] : q[0]), secondary = cat(q[0]);
    const level = Math.max(+q[1], s ? +s[1] : 1, s && +s[1] >= 2 && +q[1] >= 2 ? 3 : 1) as 1|2|3;
    const domain = s ? s[4+i] : '';
    const first = s ? s[6+i] : '';
    const text = s ? first + '\n' + q[5+i] : q[5+i];
    const rule = [
      t('输入长度 n 为 0 到 100。','Input length n ranges from 0 to 100.'),
      catalog.matrices.includes(kind) ? t('正方形矩阵按行展开，n 是格数，编号从 0 开始。','The square matrix is flattened row by row. Count all cells in n. Indices start at zero.') : '',
      inputs[kind][i], examples[0][2] !== undefined ? '1 ≤ k ≤ 12.' : ''
    ].filter(Boolean).join(' ');
    const steps = s ? [s[8+i],q[7+i]] : [q[7+i]];
    const time = initial ? order(initial[0] + ' + ' + sizes(selected[0])) : order(selected[0]);
    const space = initial ? order(initial[1] + (selected[1]==='1'?'':' + ' + sizes(selected[1]))) : order(selected[1]);
    const reason = initial ? [t('n 是原输入长度，m 是中间序列长度。','n counts input entries and m counts intermediate entries.'),
      initial[2+i], sizes(selected[2+i])].join(' ') : selected[2+i];
    return {id:stage ? stage + '-' + query : query, query, stage, name, text, brief:q[5+i],
      rule, domain, steps, worked:proof[i], guide:steps.join(' '), time, space, reason, trace,
      stringInput:catalog.strings.includes(kind), examples, topic, secondary, level};
  });
  return [...original, ...additions].map((p, index) => ({
    ...p, title: String(index + 1).padStart(3,'0') + '   ' + p.name[i],
    primary:topics[p.topic][i], category:[...new Set([p.topic,p.secondary])].map(k=>topics[k][i]).join(' · '),
    difficulty:t('入门 进阶 挑战','Easy Medium Hard').split(' ')[p.level - 1]
  }));
}

export const problemCount = bank.length + records.length;
export const pageSize = 20;
export function problems(zh: boolean) {
  return localize(zh);
}
export type Challenge = ReturnType<typeof problems>[number];
// Resolve known topic names in either language without rewriting a free-text query.
const topicKeys = new Map<string, keyof typeof topics>();
for (const key of Object.keys(topics) as (keyof typeof topics)[]) {
  for (const name of topics[key]) topicKeys.set(name.toLowerCase(), key);
}
const sliding = new Set(['best-hour','unique-run','nearpairs','variety','atmost','light','cover','bounded']);
const windowTerms = ['滑动窗口','滑窗','sliding window','sliding windows'];
export function problemKeywords(p:Challenge) {
  return [...topics[p.topic],...topics[p.secondary],...(sliding.has(p.query || p.id) ? windowTerms : [])];
}
function keywordMatch(p:Challenge, term:string) {
  if (!term) return true;
  if (/^\d{1,3}$/.test(term)) return Number(p.title.slice(0,3)) === Number(term);
  const topic=topicKeys.get(term);
  if (topic) return p.topic===topic || p.secondary===topic;
  if (windowTerms.includes(term)) return sliding.has(p.query || p.id);
  return [p.title,...p.name,p.domain,...topics[p.topic],...topics[p.secondary],p.text,p.id].join(' ').toLowerCase().includes(term);
}
export function matchesProblem(p:Challenge, filters:URLSearchParams) {
  const topic = filters.get('topic'), level = filters.get('level'), track = filters.get('track');
  const needle = (filters.get('q') ?? '').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
  return (!topic || p.topic === topic || p.secondary === topic) &&
    (!level || String(p.level) === level) &&
    (!track || (track === 'applied') === !!p.stage) &&
    keywordMatch(p,needle);
}

export function args([a, , k]: Example) {
  return JSON.stringify(a) + (k === undefined ? '' : ', ' + k);
}

export function template(p: Challenge, mode: Mode) {
  const k = p.examples[0][2] !== undefined;
  const params = 'values' + (k ? ', k' : '');
  if (mode === 'py') return 'def solve(' + params + '):\n    return 0';
  if (mode === 'java') return 'import java.util.*;\n\nclass Solution {\n    static int solve(' + (p.stringInput ? 'String' : 'int[]') + ' values' +
    (k ? ', int k' : '') + ') {\n        return 0;\n    }\n}';
  return 'function solve(' + (mode === 'ts' ? (p.stringInput ? 'values: string' : 'values: number[]') + (k ? ', k: number' : '') + '): number' :
    params + ')') + ' {\n  return 0;\n}';
}

// The harness passes only arguments. Expected results stay in the parent page.
export function withTests(source: string, p: Challenge, mode: Mode) {
  const calls = p.examples.map(example => {
    if (mode === 'java') {
      const [a,,k] = example;
      const values = (typeof a === 'string' ? JSON.stringify(a) : 'new int[]{' + a.join(',') + '}') + (k === undefined ? '' : ', ' + k);
      return '    System.out.println(Solution.solve(' + values + '));';
    }
    return (mode === 'py' ? 'print' : 'console.log') + '(solve(' + args(example) + '))';
  }).join('\n');
  return source + '\n\n' + (mode === 'java' ?
    'class Main {\n  public static void main(String[] args) {\n' + calls + '\n  }\n}' : calls);
}

export const progressKey = 'sakura:algorithms:v1';
export function solved(key=progressKey) {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    const wanted = new Set(Array.isArray(ids) ? ids : []);
    const known = bank.map(p=>p.id).concat(records.map(([q,s])=>s ? s+'-'+q : q));
    return new Set(known.filter(id=>wanted.has(id)));
  } catch { return new Set<string>(); }
}
