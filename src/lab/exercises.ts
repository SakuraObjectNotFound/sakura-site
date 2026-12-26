export function exercises(zh:boolean, ts:boolean) {
  const t = (a:string, b:string) => zh ? a : b;
  const number = ts ? ': number' : '';
  const vector = ts ? ': number[]' : '';
  return [
    {
      id:'cosine', title:t('01   向量相似度','01   Cosine similarity'),
      prompt:t('先运行，再把 b 改成 [3, 4]。长度不同的两个向量，方向相同时相似度是多少？','Run this once. Change b to [3, 4]. What happens when two vectors point the same way but have different lengths?'),
      code:`const a${vector} = [6, 8];
const b${vector} = [4, 3];

const dot = a.reduce(
  (sum, x, i) => sum + x * b[i], 0
);
const norm = (v${vector}) => Math.hypot(...v);
const score = dot / (norm(a) * norm(b));

console.log(score.toFixed(3));`,
      target:'1.000',
      hint:t('点积是 50，两个向量的长度分别为 10 和 5。试着把 b 反向，再观察符号。','The dot product is 50 and the lengths are 10 and 5. Reverse b and watch the sign.'),
    },
    {
      id:'topk', article:'ai-search-to-answer', title:t('02   检索 Top-K','02   Top-K retrieval'),
      prompt:t('检索结果顺序反了。调整比较函数，让得分最高的两条排在前面。','The ranking is backwards. Fix the comparator to keep the two highest scoring documents.'),
      code:`const docs = [
  {id: "A", score: 0.66},
  {id: "B", score: 0.91},
  {id: "C", score: 0.82}
];
const k${number} = 2;
const best = docs
  .sort((a, b) => a.score - b.score)
  .slice(0, k);

console.log(best.map(d => d.id).join(", "));`,
      target:'B, C', hint:t('比较函数返回负数时，a 排在 b 前。试试 b.score - a.score。','A negative result sorts a ahead of b. Try b.score - a.score.'),
    },
    {
      id:'softmax', title:t('03   采样温度','03   Temperature'),
      prompt:t('先比较三个候选的概率。将温度从 1 降到 0.5，观察第一项的变化。','Compare the probabilities. Reduce the temperature from 1 to 0.5 and watch the first candidate.'),
      code:`const logits${vector} = [3, 2, 1];
const temperature${number} = 1;
const max = Math.max(...logits);
const weights = logits.map(x =>
  Math.exp((x - max) / temperature)
);
const sum = weights.reduce((a, b) => a + b);
console.log(weights.map(w =>
  (w / sum).toFixed(3)
).join(", "));`,
      target:'0.867, 0.117, 0.016', hint:t('温度越低，分数差异放得越大。只改 temperature，保留减最大值的步骤。','A lower temperature magnifies score differences. Keep the subtraction of the maximum in place.'),
    },
    {
      id:'recall', article:'ai-search-to-answer', title:t('04   召回率','04   Recall'),
      prompt:t('标准答案有 4 条。当前公式算的是精确率。改一处分母，求出召回率。','There are four relevant items. The current formula gives precision. Change the denominator to calculate recall.'),
      code:`const expected = new Set(["A","B","C","D"]);
const retrieved = ["A","F","D"];
const hits = retrieved.filter(id =>
  expected.has(id)
).length;
const recall${number} = hits / retrieved.length;
console.log((100 * recall).toFixed(1) + "%");`,
      target:'50.0%',hint:t('找回了 A 和 D。召回率的分母取标准答案集合的大小 expected.size。','A and D were found. Divide by expected.size to measure recall.'),
    },
    {
      id:'budget', title:t('05   请求成本','05   Request cost'),
      prompt:t('按示例单价估算 100 次请求的费用。每百万输入 token 2 美元，输出 8 美元。','Estimate the cost of 100 requests at example rates of USD 2 per million input tokens and USD 8 per million output tokens.'),
      code:`const inputTokens${number} = 4000;
const outputTokens${number} = 500;
const calls${number} = 1;
const usd = calls * (
  inputTokens * 2 + outputTokens * 8
) / 1_000_000;
console.log(usd.toFixed(2));`,
      target:'1.20',hint:t('把 calls 改成 100。每次输入花 0.008 美元，输出花 0.004 美元。','Change calls to 100. Each request costs USD 0.008 for input and USD 0.004 for output.'),
    },
    {
      id:'throughput', article:'java-draft-token-ledger',
      title:t('06   推理吞吐量','06   Token throughput'),
      prompt:t('两轮推理分别用时 25 和 75 毫秒。直接平均两轮的速度会高估吞吐量。改写 rate，算出整段每秒交付的词元数。',
        'Two rounds take 25 and 75 ms. Averaging their speeds overstates throughput. Rewrite rate to measure tokens delivered per second over the whole run.'),
      code:`const tokens${vector} = [5, 2];
const ms${vector} = [25, 75];
const total = (xs${vector}) =>
  xs.reduce((sum, x) => sum + x, 0);

const rate = 1000 * (
  tokens[0] / ms[0] + tokens[1] / ms[1]
) / 2;
console.log(rate.toFixed(1) + " tok/s");`,
      target:'70.0 tok/s',
      hint:t('100 毫秒交付了 7 个词元。先分别求和，再用 1000 * total(tokens) / total(ms) 换算到一秒。',
        'The two rounds deliver 7 tokens in 100 ms. Sum each array first, then convert to seconds with 1000 * total(tokens) / total(ms).'),
    },
    {
      id:'receipt', article:'java-mcp-task-receipt',
      title:t('07   MCP 任务回执','07   MCP receipts'),
      prompt:t('三次调用都已完成。先检查结果是否存在，再识别工具报告的错误。只有剩下的回执能进入文件检查。',
        'Three calls have completed. Check for a missing result first, then for a tool error. Only the remaining receipt should reach file inspection.'),
      code:`const receipts = [
  {status: "completed", result: {isError: true}},
  {status: "completed", result: {}},
  {status: "completed", result: null}
];

for (const r of receipts) {
  console.log("INSPECT");
}`,
      target:'TOOL_ERROR\nINSPECT\nCHECK',
      hint:t('在循环中用 if 和 else if 分支。r.result 为空时输出 CHECK，r.result.isError 为 true 时输出 TOOL_ERROR。每次循环只输出一行。',
        'Use if and else if inside the loop. Print CHECK for a missing r.result and TOOL_ERROR for r.result.isError === true. Print one line per receipt.'),
    },
    {
      id:'catalog', article:'search-index-refresh-redirect',
      title:t('08   筛选索引目录','08   Index a catalogue'),
      prompt:t('比较样本只有参数，文章才有正文。排除 record 为 true 的条目，保留省略该字段的旧文章，按目录顺序打印编号。',
        'Comparison samples hold parameters. Exclude entries with record === true. Keep older articles with no flag and print IDs in catalogue order.'),
      code:`const entries = [
  {id: "intro"},
  {id: "sample", record: true},
  {id: "guide", record: false}
];

const pages = entries.filter(
  row => row.record === false
);
console.log(pages.map(p => p.id).join(", "));`,
      target:'intro, guide',
      hint:t('没有 record 字段时，读到的是 undefined。试试 row.record !== true，再给 intro 显式加上 false 比较两次输出。',
        'A missing flag reads as undefined. Try row.record !== true. Then add an explicit false to intro and compare the two outputs.'),
    },
    {
      id:'retry', article:'java-retry-capacity',
      title:t('09   重试次数上限','09   Retry limits'),
      prompt:t('40 个订单各查一次库存。工作流和客户端各能重试两次。假设每次都失败，分别求两层重试和仅工作流重试时的调用上限。',
        'Each of 40 orders needs one lookup. Both the workflow and client allow two retries. Count calls if every attempt fails, first with both layers retrying and then with only the workflow retrying.'),
      code:`const orders${number} = 40;
const maxCalls = (
  workflowRetries${number}, clientRetries${number}
) => orders * (workflowRetries + clientRetries);

console.log(maxCalls(2, 2));
console.log(maxCalls(2, 0));`,
      target:'360\n120',
      hint:t('每一层还有一次初始调用。工作流的每次尝试都会启动新一轮客户端调用，两层的尝试次数要相乘。',
        'Count one initial attempt at each layer. Each workflow attempt starts a fresh set of client calls, so multiply the two attempt counts.'),
    },
    {
      id:'scratch', title:t('自由编程','Scratchpad'),
      prompt:t('写一段同步代码，用 console.log 输出。切换练习时会在本页保留编辑内容。','Write synchronous code and log the output. Edits stay on this page as you switch exercises.'),
      code:`const square = (n${number}) => n * n;
console.log([1, 2, 3].map(square));`,
      target:'',hint:'',
    }
  ];
}
