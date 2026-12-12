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
      id:'topk', title:t('02   检索 Top-K','02   Top-K retrieval'),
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
      id:'recall', title:t('04   召回率','04   Recall'),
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
      id:'scratch', title:t('自由编程','Scratchpad'),
      prompt:t('写一段同步代码，用 console.log 输出。切换练习时会在本页保留编辑内容。','Write synchronous code and log the output. Edits stay on this page as you switch exercises.'),
      code:`const square = (n${number}) => n * n;
console.log([1, 2, 3].map(square));`,
      target:'',hint:'',
    }
  ];
}
