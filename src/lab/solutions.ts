import snippets from './references.json';
import { template, type Challenge, type Mode } from './problems';

// Bodies use the same signatures as the starter code. Loading a solution never edits the draft.
const bodies: Record<string, [string,string,string]> = {
  'net-change': [
    `return sum(values)`,
    `int total = 0;
for (int change : values) total += change;
return total;`,
    `return values.reduce((total, change) => total + change, 0);`
  ],
  uptime: [
    `best = run = 0
for value in values:
    run = run + 1 if value == 1 else 0
    best = max(best, run)
return best`,
    `int best = 0, run = 0;
for (int value : values) {
    run = value == 1 ? run + 1 : 0;
    best = Math.max(best, run);
}
return best;`,
    `let best = 0, run = 0;
for (const value of values) {
  run = value === 1 ? run + 1 : 0;
  best = Math.max(best, run);
}
return best;`
  ],
  'first-repeat': [
    `seen = set()
for i, value in enumerate(values):
    if value in seen:
        return i
    seen.add(value)
return -1`,
    `Set<Integer> seen = new HashSet<>();
for (int i = 0; i < values.length; i++) {
    if (!seen.add(values[i])) return i;
}
return -1;`,
    `const seen = new Set();
for (let i = 0; i < values.length; i++) {
  if (seen.has(values[i])) return i;
  seen.add(values[i]);
}
return -1;`
  ],
  'best-hour': [
    `if len(values) < k:
    return 0
best = current = sum(values[i] for i in range(k))
for i in range(k, len(values)):
    current += values[i] - values[i - k]
    best = max(best, current)
return best`,
    `int best = 0, total = 0;
for (int i = 0; i < values.length; i++) {
    total += values[i];
    if (i >= k) total -= values[i - k];
    if (i >= k - 1) best = Math.max(best, total);
}
return best;`,
    `let best = 0, total = 0;
for (let i = 0; i < values.length; i++) {
  total += values[i];
  if (i >= k) total -= values[i - k];
  if (i >= k - 1) best = Math.max(best, total);
}
return best;`
  ],
  'lower-bound': [
    `lo, hi = 0, len(values)
while lo < hi:
    mid = (lo + hi) // 2
    if values[mid] < k:
        lo = mid + 1
    else:
        hi = mid
return lo`,
    `int lo = 0, hi = values.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (values[mid] < k) lo = mid + 1;
    else hi = mid;
}
return lo;`,
    `let lo = 0, hi = values.length;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (values[mid] < k) lo = mid + 1;
  else hi = mid;
}
return lo;`
  ],
  'pair-count': [
    `freq = {}
pairs = 0
for x in values:
    pairs += freq.get(k - x, 0)
    freq[x] = freq.get(x, 0) + 1
return pairs`,
    `Map<Integer, Integer> freq = new HashMap<>();
int pairs = 0;
for (int x : values) {
    pairs += freq.getOrDefault(k - x, 0);
    freq.put(x, freq.getOrDefault(x, 0) + 1);
}
return pairs;`,
    `const freq = new Map();
let pairs = 0;
for (const x of values) {
  pairs += freq.get(k - x) ?? 0;
  freq.set(x, (freq.get(x) ?? 0) + 1);
}
return pairs;`
  ],
  'unique-run': [
    `last = {}
left = best = 0
for i, x in enumerate(values):
    left = max(left, last.get(x, -1) + 1)
    last[x] = i
    best = max(best, i - left + 1)
return best`,
    `Map<Integer, Integer> last = new HashMap<>();
int left = 0, best = 0;
for (int i = 0; i < values.length; i++) {
    int x = values[i];
    left = Math.max(left, last.getOrDefault(x, -1) + 1);
    last.put(x, i);
    best = Math.max(best, i - left + 1);
}
return best;`,
    `const last = new Map();
let left = 0, best = 0;
for (let i = 0; i < values.length; i++) {
  const x = values[i];
  left = Math.max(left, (last.get(x) ?? -1) + 1);
  last.set(x, i);
  best = Math.max(best, i - left + 1);
}
return best;`
  ],
  'boat-count': [
    `weights = sorted(values)
left, right = 0, len(weights) - 1
boats = 0
while left <= right:
    if left < right and weights[left] + weights[right] <= k:
        left += 1
    right -= 1
    boats += 1
return boats`,
    `Arrays.sort(values);
int left = 0, right = values.length - 1, boats = 0;
while (left <= right) {
    if (left < right && values[left] + values[right] <= k) left++;
    right--;
    boats++;
}
return boats;`,
    `const a = [...values].sort((a, b) => a - b);
let left = 0, right = a.length - 1, boats = 0;
while (left <= right) {
  if (left < right && a[left] + a[right] <= k) left++;
  right--;
  boats++;
}
return boats;`
  ],
  'balanced-stream': [
    `stack = []
for amount in values:
    if amount:
        stack.append(amount)
    elif stack:
        stack.pop()
return sum(stack)`,
    `int[] stack = new int[values.length];
int top = 0, total = 0;
for (int amount : values) {
    if (amount > 0) {
        stack[top++] = amount;
        total += amount;
    } else if (top > 0) {
        total -= stack[--top];
    }
}
return total;`,
    `const stack = [];
for (const amount of values) {
  if (amount > 0) stack.push(amount);
  else stack.pop();
}
return stack.reduce((sum, x) => sum + x, 0);`
  ],
  'next-higher': [
    `stack = []
days = 0
for i, t in enumerate(values):
    while stack and values[stack[-1]] < t:
        days += i - stack.pop()
    stack.append(i)
return days`,
    `int[] stack = new int[values.length];
int top = 0, days = 0;
for (int i = 0; i < values.length; i++) {
    while (top > 0 && values[stack[top - 1]] < values[i]) {
        days += i - stack[--top];
    }
    stack[top++] = i;
}
return days;`,
    `const stack = [];
let days = 0;
for (let i = 0; i < values.length; i++) {
  while (stack.length && values[stack[stack.length - 1]] < values[i]) {
    days += i - Number(stack.pop());
  }
  stack.push(i);
}
return days;`
  ],
  'pack-limit': [
    `lo, hi = max(values, default=0), sum(values)
while lo < hi:
    limit = (lo + hi) // 2
    batches, total = 1, 0
    for weight in values:
        if total + weight > limit:
            batches += 1
            total = 0
        total += weight
    if batches <= k:
        hi = limit
    else:
        lo = limit + 1
return lo`,
    `int lo = 0, hi = 0;
for (int x : values) {
    lo = Math.max(lo, x);
    hi += x;
}
while (lo < hi) {
    int limit = lo + (hi - lo) / 2;
    int batches = 1, total = 0;
    for (int x : values) {
        if (total + x > limit) {
            batches++;
            total = 0;
        }
        total += x;
    }
    if (batches <= k) hi = limit;
    else lo = limit + 1;
}
return lo;`,
    `let lo = 0, hi = 0;
for (const x of values) {
  lo = Math.max(lo, x);
  hi += x;
}
while (lo < hi) {
  const limit = Math.floor((lo + hi) / 2);
  let batches = 1, total = 0;
  for (const x of values) {
    if (total + x > limit) {
      batches++;
      total = 0;
    }
    total += x;
  }
  if (batches <= k) hi = limit;
  else lo = limit + 1;
}
return lo;`
  ],
  'peak-profit': [
    `low, best = float("inf"), 0
for price in values:
    low = min(low, price)
    best = max(best, price - low)
return best`,
    `int low = Integer.MAX_VALUE, best = 0;
for (int price : values) {
    low = Math.min(low, price);
    best = Math.max(best, price - low);
}
return best;`,
    `let low = Infinity, best = 0;
for (const price of values) {
  low = Math.min(low, price);
  best = Math.max(best, price - low);
}
return best;`
  ],
  'exact-sum': [
    `freq = {0: 1}
total = count = 0
for x in values:
    total += x
    count += freq.get(total - k, 0)
    freq[total] = freq.get(total, 0) + 1
return count`,
    `Map<Integer, Integer> freq = new HashMap<>();
freq.put(0, 1);
int total = 0, count = 0;
for (int x : values) {
    total += x;
    count += freq.getOrDefault(total - k, 0);
    freq.put(total, freq.getOrDefault(total, 0) + 1);
}
return count;`,
    `const freq = new Map([[0, 1]]);
let total = 0, count = 0;
for (const x of values) {
  total += x;
  count += freq.get(total - k) ?? 0;
  freq.set(total, (freq.get(total) ?? 0) + 1);
}
return count;`
  ],
  'best-segment': [
    `if not values:
    return 0
ending = best = values[0]
for i in range(1, len(values)):
    x = values[i]
    ending = max(x, ending + x)
    best = max(best, ending)
return best`,
    `if (values.length == 0) return 0;
int ending = values[0], best = ending;
for (int i = 1; i < values.length; i++) {
    ending = Math.max(values[i], ending + values[i]);
    best = Math.max(best, ending);
}
return best;`,
    `if (values.length === 0) return 0;
let ending = values[0], best = ending;
for (let i = 1; i < values.length; i++) {
  ending = Math.max(values[i], ending + values[i]);
  best = Math.max(best, ending);
}
return best;`
  ],
  'spaced-picks': [
    `older = best = 0
for score in values:
    older, best = best, max(best, older + score)
return best`,
    `int older = 0, best = 0;
for (int score : values) {
    int next = Math.max(best, older + score);
    older = best;
    best = next;
}
return best;`,
    `let older = 0, best = 0;
for (const score of values) {
  [older, best] = [best, Math.max(best, older + score)];
}
return best;`
  ],
  'fewest-coins': [
    `dp = [0] + [k + 1] * k
for amount in range(1, k + 1):
    for coin in values:
        if coin <= amount:
            dp[amount] = min(dp[amount], dp[amount - coin] + 1)
return dp[k] if dp[k] <= k else -1`,
    `int[] dp = new int[k + 1];
Arrays.fill(dp, k + 1);
dp[0] = 0;
for (int i = 1; i <= k; i++) {
    for (int coin : values) {
        if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
}
return dp[k] <= k ? dp[k] : -1;`,
    `const dp = Array(k + 1).fill(k + 1);
dp[0] = 0;
for (let i = 1; i <= k; i++) {
  for (const coin of values) {
    if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
  }
}
return dp[k] <= k ? dp[k] : -1;`
  ]
};

function compiled(p: Challenge, mode: Mode) {
  const sources: Record<string,string[]> = snippets;
  const column = {py:0,java:1,js:2,ts:3}[mode];
  let source = sources[p.query][column];
  if (p.stage) {
    const k = p.examples[0][2] !== undefined;
    const call = 'evaluate(prepare(values)' + (k ? ', k' : '') + ')';
    const entry = template(p,mode).replace('return 0', 'return ' + call);
    const methods = [sources[p.stage][column], source.replace('solve(', 'evaluate(')];
    if (mode === 'java') {
      const helpers = methods.join('\n\n').split('\n').map(s => s ? '    '+s : '').join('\n');
      return entry.slice(0,-2) + '\n\n' + helpers + '\n}';
    }
    source = [...methods,entry].join('\n\n');
  }
  if (mode === 'java') return 'import java.util.*;\n\nclass Solution {\n    ' + source.replaceAll('\n','\n    ') + '\n}';
  return source;
}

export function usage(p:Challenge, mode:Mode, source:string, zh:boolean) {
  const pick = (cn:string, en:string) => zh ? cn : en;
  const label = {py:'Python', java:'Java', js:'JavaScript', ts:'TypeScript'}[mode];
  const note = (python:string,java:string,script:string) => label + ' · ' +
    (mode==='py' ? python : mode==='java' ? java : script);
  if (p.stringInput) return note(
    pick('用 ord 读取单个字符的编码。','Use ord to read one character code.'),
    pick('用 length() 和 charAt(i) 遍历 String。','Use length() and charAt(i) on the String.'),
    pick('输入只含 ASCII 字符，可以按下标调用 charCodeAt。','Input is ASCII, so charCodeAt uses the same indices as the exercise.'));
  if (/HashMap|new Map|\.get\(/.test(source)) return note(
    pick('用 dict.get 给首次出现的键提供初值。','Use dict.get to handle a key on its first appearance.'),
    pick('用 Integer 作为映射键，查值时注意不存在的键。','Use Integer keys and handle missing entries explicitly.'),
    pick('用 Map 存数值键，读取时区分 0 和 undefined。','Use numeric Map keys and distinguish zero from undefined.'));
  if (source.includes('sort')) return note(
    pick('sorted 会返回新列表。','sorted produces a fresh list.'),
    pick('Arrays.sort 会修改传入的数组。','Arrays.sort modifies its argument in place.'),
    pick('sort 要传数值比较器，避免按字符串顺序排列。','Give sort a numeric comparator to avoid lexicographic order.'));
  if (p.stage) return note(
    pick('先单独调用 prepare，对照样例再把列表交给 evaluate。','Test prepare against the intermediate list before calling evaluate.'),
    pick('可以用 Arrays.toString 查看 prepare 产生的数组，提交前去掉调试输出。','Inspect prepare with Arrays.toString and remove debug output before checking.'),
    pick('先检查 prepare 返回的数组，再跟踪 evaluate 的下标变化。','Check the array from prepare before tracing indices in evaluate.'));
  return note(
    pick('range 的右端不包含在遍历范围内。','The stop index of range is exclusive.'),
    pick('本题结果在 int 范围内。扩展数据范围时要检查中间运算是否溢出。','The result fits int here. Check intermediate values before using larger inputs.'),
    pick('用 number 计算本题整数，按位运算会将操作数转成 32 位整数。','Use number for these integers. Bitwise operators convert their operands to 32-bit integers.'));
}

export function solution(p: Challenge, mode: Mode) {
  if (p.query) return compiled(p, mode);
  const column = mode === 'py' ? 0 : mode === 'java' ? 1 : 2;
  const indent = ['    ','        ','  '][column];
  let body = bodies[p.id][column].replaceAll('\n', '\n' + indent);
  if (mode === 'ts') body = body.replace('const stack = [];', 'const stack: number[] = [];');
  return template(p,mode).replace(/return 0;?/, () => body);
}
