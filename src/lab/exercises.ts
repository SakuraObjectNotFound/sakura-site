// The starter and the reference share their inputs and output formatting.
export function exercises(zh:boolean, ts:boolean, reference=false) {
  const t = (a:string, b:string) => zh ? a : b;
  const pick = (starter:string, answer:string) => reference ? answer : starter;
  const number = ts ? ': number' : '';
  const vector = ts ? ': number[]' : '';
  const basics = t('基础计算','Fundamentals');
  const inference = t('推理预算','Inference budgets');
  const retrieval = t('证据检索','Evidence retrieval');
  const quality = t('质量与可靠性','Quality and reliability');
  return [
    {
      id:'cosine', article:'java-embedding-ingest', stage:basics, title:t('向量相似度','Cosine similarity'),
      goal:t('用余弦相似度比较两个非零向量的方向。','Compare the directions of two nonzero vectors using cosine similarity.'),
      boundary:t('把 b 改成 [-3, -4]，相似度应为 -1.000。零向量没有方向，需在除法前单独处理。','With b set to [-3, -4], expect -1.000. Guard against a zero vector before dividing.'),
      prompt:t('先运行，再把 b 改成 [3, 4]。长度不同的两个向量，方向相同时相似度是多少？','Run this once. Change b to [3, 4]. What happens when two vectors point the same way but have different lengths?'),
      code:`const a${vector} = [6, 8];
const b${vector} = ${pick('[4, 3]', '[3, 4]')};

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
      id:'topk', article:'ai-search-to-answer', stage:basics, title:t('检索 Top-K','Top-K retrieval'),
      goal:t('先按分数降序排序，再截取检索结果。','Rank by descending score before taking the first results.'),
      boundary:t('把 A 的分数改成 0.91。同分时保留原顺序，前两条应为 A, B。','Set A to 0.91. Preserve input order on ties and expect A, B.'),
      prompt:t('检索结果顺序反了。调整比较函数，让得分最高的两条排在前面。','The ranking is backwards. Fix the comparator to keep the two highest scoring documents.'),
      code:`const docs = [
  {id: "A", score: 0.66},
  {id: "B", score: 0.91},
  {id: "C", score: 0.82}
];
const k${number} = 2;
const best = docs
  .sort((a, b) => ${pick('a.score - b.score','b.score - a.score')})
  .slice(0, k);

console.log(best.map(d => d.id).join(", "));`,
      target:'B, C', hint:t('比较函数返回负数时，a 排在 b 前。试试 b.score - a.score。','A negative result sorts a ahead of b. Try b.score - a.score.'),
    },
    {
      id:'softmax', article:'field-notes-ai-onnx', stage:basics, title:t('采样温度','Temperature'),
      goal:t('用 Softmax 将分数转换成概率，比较两种正温度。','Convert scores to probabilities with softmax at two positive temperatures.'),
      boundary:t('三个分数都设为 3 时，各项都应显示 0.333。温度必须大于零。','With three scores of 3, each probability should display as 0.333. Keep temperature positive.'),
      prompt:t('先比较三个候选的概率。将温度从 1 降到 0.5，观察第一项的变化。','Compare the probabilities. Reduce the temperature from 1 to 0.5 and watch the first candidate.'),
      code:`const logits${vector} = [3, 2, 1];
const temperature${number} = ${pick('1','0.5')};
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
      id:'recall', article:'java-retrieval-evaluation', stage:basics, title:t('召回率','Recall'),
      goal:t('分清找回了多少相关材料和返回的材料中有多少相关。','Distinguish coverage of relevant items from precision among retrieved items.'),
      boundary:t('只找回 F 时应为 0.0%。本题的相关集合非空，返回的编号互不重复。','Retrieving only F gives 0.0%. This exercise assumes distinct results and a nonempty relevant set.'),
      prompt:t('标准答案有 4 条。当前公式算的是精确率。改一处分母，求出召回率。','There are four relevant items. The current formula gives precision. Change the denominator to calculate recall.'),
      code:`const expected = new Set(["A","B","C","D"]);
const retrieved = ["A","F","D"];
const hits = retrieved.filter(id =>
  expected.has(id)
).length;
const recall${number} = hits / ${pick('retrieved.length','expected.size')};
console.log((100 * recall).toFixed(1) + "%");`,
      target:'50.0%',hint:t('找回了 A 和 D。召回率的分母取标准答案集合的大小 expected.size。','A and D were found. Divide by expected.size to measure recall.'),
    },
    {
      id:'context-fit', article:'ai-context-and-examples', stage:inference, title:t('上下文还能放多少','Fit the context window'),
      goal:t('为输出、指令和示例预留位置，算出原稿最少要删多少词元。','Reserve room for output, instructions and an example before trimming the source.'),
      prompt:t('上限 4096，输出预留 512，指令占 384，另加一份 160 词元的示例。修正循环，逐行输出四份原稿各需删去的词元数。','The limit is 4096 tokens. Reserve 512 for output and 384 for instructions. Include a 160-token example. Fix the loop to print how many tokens to trim from each source.'),
      code:`const available = 4096 - 512 - 384;
const example = 160;
for (const size of [2800, 3040, 3041, 3200]) {
  const excess = ${pick('size', 'size + example')} - available;
  console.log(Math.max(0, excess));
}`,
      target:'0\n0\n1\n160',
      hint:t('原稿和示例合用 3200 个位置。两者加起来还没填满时，删去的数量应为 0。','The source and example share 3200 tokens. A combined size below the limit requires no trimming.'),
      boundary:t('把示例长度改为 0，四份原稿都能放下。','Set the example length to zero. All four sources should fit.'),
    },
    {
      id:'budget', article:'field-notes-ai-catalog', stage:inference, title:t('请求成本','Request cost'),
      goal:t('先分别计算输入费和输出费，再估算整批调用的成本。','Price input and output separately before estimating a batch.'),
      boundary:t('保持 100 次调用，输出词元改成 0，仍有 0.80 美元的输入费。','Keep 100 calls and set output tokens to 0. The input still costs USD 0.80.'),
      prompt:t('按示例单价估算 100 次请求的费用。每百万输入 token 2 美元，输出 8 美元。','Estimate the cost of 100 requests at example rates of USD 2 per million input tokens and USD 8 per million output tokens.'),
      code:`const inputTokens${number} = 4000;
const outputTokens${number} = 500;
const calls${number} = ${pick('1','100')};
const usd = calls * (
  inputTokens * 2 + outputTokens * 8
) / 1_000_000;
console.log(usd.toFixed(2));`,
      target:'1.20',hint:t('把 calls 改成 100。每次输入花 0.008 美元，输出花 0.004 美元。','Change calls to 100. Each request costs USD 0.008 for input and USD 0.004 for output.'),
    },
    {
      id:'throughput', article:'java-draft-token-ledger', stage:inference,
      title:t('推理吞吐量','Token throughput'),
      goal:t('用总用时计算连续两轮推理的交付速度。','Measure delivery across two consecutive rounds using total elapsed time.'),
      boundary:t('令第二轮交付 0 个词元但仍耗时 75 毫秒，整体速度应为 50.0 tok/s。','Let round two return zero tokens in 75 ms. The overall rate should be 50.0 tok/s.'),
      prompt:t('两轮推理分别用时 25 和 75 毫秒。直接平均两轮的速度会高估吞吐量。改写 rate，算出整段每秒交付的词元数。',
        'Two rounds take 25 and 75 ms. Averaging their speeds overstates throughput. Rewrite rate to measure tokens delivered per second over the whole run.'),
      code:`const tokens${vector} = [5, 2];
const ms${vector} = [25, 75];
const total = (xs${vector}) =>
  xs.reduce((sum, x) => sum + x, 0);

const rate = 1000 * ${pick('(\n  tokens[0] / ms[0] + tokens[1] / ms[1]\n) / 2', 'total(tokens) / total(ms)')};
console.log(rate.toFixed(1) + " tok/s");`,
      target:'70.0 tok/s',
      hint:t('100 毫秒交付了 7 个词元。先分别求和，再用 1000 * total(tokens) / total(ms) 换算到一秒。',
        'The two rounds deliver 7 tokens in 100 ms. Sum each array first, then convert to seconds with 1000 * total(tokens) / total(ms).'),
    },
    {
      id:'token-time', article:'llm-prefill-decode-crossing', stage:inference, title:t('推理耗时交点','Latency crossover'),
      goal:t('合并读取输入和生成输出的耗时，找出两台机器打平的输入长度。','Combine input and generation time to find where two machines tie.'),
      prompt:t('A 每秒读入 400、生成 80 个词元，B 每秒读入 1000、生成 40 个。每次固定生成 120 个。补齐两行耗时公式，逐行输出更快的机器，同速输出 TIE。','A reads 400 and generates 80 tokens per second. B reads 1000 and generates 40. Each generates 120 tokens. Complete both timings and print the faster machine or TIE for each input.'),
      code:`const output = 120;
for (const n of [100, 1000, 2000]) {
  const a = n / 400${pick('', ' + output / 80')};
  const b = n / 1000${pick('', ' + output / 40')};
  console.log(a === b ? "TIE" : a < b ? "A" : "B");
}`,
      target:'A\nTIE\nB',
      hint:t('每阶段耗时等于词元数除以每秒速率。读入 1000 个时，A 花 2.5 + 1.5 秒，B 花 1 + 3 秒。','Divide tokens by tokens per second for each phase. For 1000 input tokens, A takes 2.5 + 1.5 seconds and B takes 1 + 3.'),
      boundary:t('将输出加倍到 240。输入为 2000 时，两台都应花 8 秒。','Double the output to 240. For an input of 2000, both machines should take eight seconds.'),
    },
    {
      id:'catalog', article:'search-index-refresh-redirect', stage:retrieval,
      title:t('筛选索引目录','Index a catalogue'),
      goal:t('根据元数据筛选可检索的文章，兼容缺少标记的旧条目。','Filter articles for indexing while preserving older entries with missing metadata.'),
      boundary:t('将 guide 标成样本，目录应只留下 intro。','Mark guide as a sample. Only intro should remain.'),
      prompt:t('比较样本只有参数，文章才有正文。排除 record 为 true 的条目，保留省略该字段的旧文章，按目录顺序打印编号。',
        'Comparison samples hold parameters. Exclude entries with record === true. Keep older articles with no flag and print IDs in catalogue order.'),
      code:`const entries = [
  {id: "intro"},
  {id: "sample", record: true},
  {id: "guide", record: false}
];

const pages = entries.filter(
  row => row.record ${pick('=== false','!== true')}
);
console.log(pages.map(p => p.id).join(", "));`,
      target:'intro, guide',
      hint:t('没有 record 字段时，读到的是 undefined。试试 row.record !== true，再给 intro 显式加上 false 比较两次输出。',
        'A missing flag reads as undefined. Try row.record !== true. Then add an explicit false to intro and compare the two outputs.'),
    },
    {
      id:'unique-hits', article:'evaluate-rag-retrieval-and-answers', stage:retrieval,
      title:t('去重后数命中','Count distinct hits'),
      goal:t('重复段落占用检索名额，却不能提供第二份证据。','Repeated passages take up slots without supplying new evidence.'),
      prompt:t('答案需要 A 和 B。对前 1、3、4 条结果分别统计找回了几种所需材料。先截取，再去重，逐行打印数量。','The answer needs A and B. For the first 1, 3 and 4 results, print the number of distinct required items found. Apply the cutoff before deduplication.'),
      code:`const required = new Set(["A", "B"]);
const ranking = ["X", "A", "A", "B"];
for (const k of [1, 3, 4]) {
  const hits = ranking.slice(0, k)
    .filter(id => required.has(id));
  console.log(${pick('hits.length', 'new Set(hits).size')});
}`,
      target:'0\n1\n2',
      hint:t('前三条里两个 A 只计一次，B 还在截断范围外。用集合保存命中的编号。','The first three contain two copies of A and no B. Count IDs in a set.'),
      boundary:t('把最后的 B 也换成 A，三行应为 0、1、1。','Replace the last B with A. Expect 0, 1, 1.'),
    },
    {
      id:'reciprocal-rank', article:'ai-lab-ranking-by-hand', stage:retrieval,
      title:t('首条命中与 MRR','First hit and MRR'),
      goal:t('用首条相关结果的位置评估读者要翻多久。','Measure how far a reader must scan to find the first relevant result.'),
      prompt:t('三道题都只找 A，各看前三条。把命中得分改为名次的倒数，第一名得 1 分。未命中得 0 分，仍计入平均值。先打印各题得分，最后打印 MRR。','For each query, look for A in the first three results. Score the first hit as one divided by its rank, starting at 1. Count misses as zero in the average. Print each score and then MRR.'),
      code:`const rankings = [
  ["X", "A", "A"],
  ["A", "Y", "X"],
  ["X", "Y", "Z", "A"]
];
let sum = 0;
for (const row of rankings) {
  const i = row.slice(0, 3).indexOf("A");
  const score = i < 0 ? 0 : ${pick('1', '1 / (i + 1)')};
  console.log(score.toFixed(3));
  sum += score;
}
console.log((sum / rankings.length).toFixed(3));`,
      target:'0.500\n1.000\n0.000\n0.500',
      hint:t('下标从 0 开始，名次从 1 开始。最后一组的 A 排在第四，不得分。','Add one to the zero-based index. A at rank four in the last group earns no credit.'),
      boundary:t('最后一组把 Z 换成 A，第三题得 0.333，平均得 0.611。','Replace Z with A in the last group. The third score becomes 0.333 and the average becomes 0.611.'),
    },
    {
      id:'rank-fusion', article:'bilingual-search-lab', stage:retrieval,
      title:t('融合两路排名','Fuse two rankings'),
      goal:t('用倒数排名融合比较单路第一和两路第二。','Use reciprocal rank fusion to compare one first place with two second places.'),
      prompt:t('每行依次给出同一文档在词项检索和语义检索中的名次。名次从 1 开始，0 表示没出现。每次出现加 1/(60 + 名次)，缺席加 0。依次输出 A、B、C 的总分。','Each row gives the lexical and semantic ranks of one document. Ranks start at 1, with 0 indicating absence. Add 1/(60 + rank) for each appearance and zero otherwise. Print totals for A, B and C in order.'),
      code:`const ranks = [[1, 0], [2, 2], [0, 1]];
for (const row of ranks) {
  let score = 0;
  for (const rank of row) {
    ${pick('', 'if (rank > 0) ')}score += 1 / (60 + rank);
  }
  console.log(score.toFixed(5));
}`,
      target:'0.01639\n0.03226\n0.01639',
      hint:t('缺席的文档不能得到 1/60。B 在两路都排第二，得分为 2/62。','An absent document earns no 1/60 bonus. B ranks second twice and earns 2/62.'),
      boundary:t('再加一份两路均缺席的文档，得分应为 0.00000。','Add a document absent from both lists. Its total should be 0.00000.'),
    },
    {
      id:'threshold-cost', article:'java-classifier-operating-point', stage:quality,
      title:t('阈值与误判成本','Thresholds and error cost'),
      goal:t('用误报和漏报的不同代价比较两个阈值。','Compare thresholds with different costs for false alarms and missed positives.'),
      prompt:t('得分达到阈值就判为正例。误报一次损失 1，漏报一次损失 4。修复边界比较，输出阈值 0.5 和 0.4 各自的总损失。','Classify a score at or above the threshold as positive. A false alarm costs 1 and a missed positive costs 4. Fix the comparison and print the total cost at 0.5 and 0.4.'),
      code:`const scores = [0.8, 0.5, 0.4, 0.1];
const actual = [true, false, true, false];
for (const threshold of [0.5, 0.4]) {
  let cost = 0;
  scores.forEach((score, i) => {
    const predicted = score ${pick('>', '>=')} threshold;
    if (predicted !== actual[i]) cost += predicted ? 1 : 4;
  });
  console.log(cost);
}`,
      target:'5\n1',
      hint:t('阈值为 0.5 时，第二项是误报，第三项是漏报。降至 0.4 后只剩误报。','At 0.5, the second sample is a false alarm and the third is a miss. At 0.4, only the false alarm remains.'),
      boundary:t('把阈值设为 1，两个正例都漏掉，总损失为 8。','At a threshold of 1, both positives are missed and the cost is 8.'),
    },
    {
      id:'paired-pass', article:'bilingual-agent-paired-cases', stage:quality,
      title:t('双语成对验收','Paired language checks'),
      goal:t('用同一意图的两份结果区分双语通过、单语通过和双语失败。','Separate paired passes, one-language passes and paired failures on the same intents.'),
      prompt:t('两列按订单对齐，1 表示通过，0 表示失败。修正第一个条件，分别输出两种语言都通过、只有一种通过、都没通过的订单数。','The two lists share the same order IDs. A 1 means pass and 0 means fail. Fix the first condition. Print counts for both passing, exactly one passing and neither passing.'),
      code:`const zh = [1, 1, 0, 1, 0];
const en = [1, 1, 1, 0, 0];
let both = 0, one = 0, neither = 0;
for (let i = 0; i < zh.length; i++) {
  if (zh[i] === 1 ${pick('||', '&&')} en[i] === 1) both++;
  else if (zh[i] !== en[i]) one++;
  else neither++;
}
console.log(both);
console.log(one);
console.log(neither);`,
      target:'2\n2\n1',
      hint:t('两列同一行必须都是 1。所有订单只归入一类，三类合计应为 5。','Both entries in the row must be 1. Each order belongs to one category, so the counts sum to 5.'),
      boundary:t('把最后一行改为 1、0。此时三类依次为 2、3、0。','Change the last pair to 1, 0. Expect 2, 3, 0.'),
    },
    {
      id:'field-check', article:'ai-skill-to-arguments', stage:quality,
      title:t('缺字段和空值','Absent or null?'),
      goal:t('验证模型交来的结构化参数，分清缺字段、待指派和空字符串。','Validate structured arguments and distinguish missing fields, unassigned values and empty strings.'),
      prompt:t('owner 必填。缺字段输出 MISSING，显式空值输出 PENDING，空字符串输出 REVIEW，其余非空字符串输出 OK。按输入顺序逐行判定。','The owner field is required. Print MISSING for an absent key, PENDING for an explicit null, REVIEW for an empty string and OK for a nonempty string. Print one line per input.'),
      code:`const rows = [
  {}, {owner: null}, {owner: ""}, {owner: "Lin"}
];
for (const row of rows) {
  if (${pick('row.owner == null', '!Object.hasOwn(row, "owner")')}) console.log("MISSING");
  else if (row.owner === null) console.log("PENDING");
  else if (row.owner === "") console.log("REVIEW");
  else console.log("OK");
}`,
      target:'MISSING\nPENDING\nREVIEW\nOK',
      hint:t('先查对象本身是否有 owner 这个键，再查看值。OK 只代表格式通过，还需要核对姓名来源。','Check whether the object has its own owner key before examining the value. OK verifies the format only. Verify the name against its source.'),
      boundary:t('将 Lin 换成另一个非空名字，格式仍会通过。原文没有提到该人时，需另外报告证据不足。','Replace Lin with another nonempty name. The format still passes, even if the source gives no evidence for that name.'),
    },
    {
      id:'receipt', article:'java-mcp-task-receipt', stage:quality,
      title:t('MCP 任务回执','MCP receipts'),
      goal:t('把完成状态、工具结果和后续产物检查分开。','Separate task completion from tool results and artifact checks.'),
      boundary:t('把第二条的错误标记设为 true，前两条都应输出 TOOL_ERROR。','Mark the second result as an error. The first two lines should both read TOOL_ERROR.'),
      prompt:t('三次调用都已完成。先检查结果是否存在，再识别工具报告的错误。只有剩下的回执能进入文件检查。',
        'Three calls have completed. Check for a missing result first, then for a tool error. Only the remaining receipt should reach file inspection.'),
      code:`const receipts = [
  {status: "completed", result: {isError: true}},
  {status: "completed", result: {}},
  {status: "completed", result: null}
];

for (const r of receipts) {
  ${pick('console.log("INSPECT");','if (r.result === null) console.log("CHECK");\n  else if (r.result.isError === true) console.log("TOOL_ERROR");\n  else console.log("INSPECT");')}
}`,
      target:'TOOL_ERROR\nINSPECT\nCHECK',
      hint:t('在循环中用 if 和 else if 分支。r.result 为空时输出 CHECK，r.result.isError 为 true 时输出 TOOL_ERROR。每次循环只输出一行。',
        'Use if and else if inside the loop. Print CHECK for a missing r.result and TOOL_ERROR for r.result.isError === true. Print one line per receipt.'),
    },
    {
      id:'retry', article:'java-retry-capacity', stage:quality,
      title:t('重试次数上限','Retry limits'),
      goal:t('估算多层重试可能给上游带来的最大请求数。','Estimate the maximum upstream traffic from nested retries.'),
      boundary:t('两层都不重试时，每个订单仍查一次库存，应输出 40。','With no retries at either layer, each order still needs one check. Expect 40.'),
      prompt:t('40 个订单各查一次库存。工作流和客户端各能重试两次。假设每次都失败，分别求两层重试和仅工作流重试时的调用上限。',
        'Each of 40 orders needs one lookup. Both the workflow and client allow two retries. Count calls if every attempt fails, first with both layers retrying and then with only the workflow retrying.'),
      code:`const orders${number} = 40;
const maxCalls = (
  workflowRetries${number}, clientRetries${number}
) => orders * ${pick('(workflowRetries + clientRetries)','(workflowRetries + 1) * (clientRetries + 1)')};

console.log(maxCalls(2, 2));
console.log(maxCalls(2, 0));`,
      target:'360\n120',
      hint:t('每一层还有一次初始调用。工作流的每次尝试都会启动新一轮客户端调用，两层的尝试次数要相乘。',
        'Count one initial attempt at each layer. Each workflow attempt starts a fresh set of client calls, so multiply the two attempt counts.'),
    },
    {
      id:'scratch', title:t('自由编程','Scratchpad'), stage:'', goal:'', boundary:'',
      prompt:t('写一段同步代码，用 console.log 输出。切换练习时会在本页保留编辑内容。','Write synchronous code and log the output. Edits stay on this page as you switch exercises.'),
      code:`const square = (n${number}) => n * n;
console.log([1, 2, 3].map(square));`,
      target:'',hint:'',
    }
  ].map((task,i)=>({...task, title:task.target ? String(i+1).padStart(2,'0') + '   ' + task.title : task.title}));
}

export const aiProgressKey = 'sakura:ai-solved:v1';
export function passedExercises(): Set<string> {
  try {
    const saved:unknown = JSON.parse(localStorage.getItem(aiProgressKey) ?? '[]');
    if (!Array.isArray(saved)) return new Set();
    const ids = new Set(saved);
    return new Set(exercises(false,false).filter(q=>q.target && ids.has(q.id)).map(q=>q.id));
  } catch { return new Set(); }
}
