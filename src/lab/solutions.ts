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
best = current = sum(values[:k])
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
for x in values[1:]:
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

export function solution(p: Challenge, mode: Mode) {
  const column = mode === 'py' ? 0 : mode === 'java' ? 1 : 2;
  const indent = ['    ','        ','  '][column];
  let body = bodies[p.id][column].replaceAll('\n', '\n' + indent);
  if (mode === 'ts') body = body.replace('const stack = [];', 'const stack: number[] = [];');
  return template(p,mode).replace(/return 0;?/, () => body);
}
