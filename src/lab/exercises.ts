export type ExerciseCheck = {call:string, target:string};

export function failedCheck(checks:ExerciseCheck[], outputs:string[] = []) {
  return checks.findIndex((check,i)=>outputs[i]?.replace(/\r\n/g,'\n').trim() !== check.target);
}

// Both versions include the visible sample call. The worker invokes the same solve
// function on fresh inputs after the sample passes, without inspecting the source.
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
      prompt:t('先运行，再把 b 改成 [3, 4]。示例中 a 的两个分量是 6 和 8。两个向量长度不同但方向相同，结果是多少？','Run this once. Change b to [3, 4]. For the sample vector a, what happens when both vectors point the same way but have different lengths?'),
      checks:[
        {call:'solve([-6, -8])', target:'-1.000'},
        {call:'solve([4, -3])', target:'0.000'}
      ],
      initial:'0.960',
      feedback:t('0.960 很接近 1，但 [4, 3] 和 [6, 8] 的两个分量并不成比例。试试把示例中 a 的每项减半，填到 b 里。',
        '0.960 is close to 1, but [4, 3] is not proportional to [6, 8]. Try halving both entries of the sample a to get b.'),
      code:`function solve(a${vector}) {
  const b${vector} = ${pick('[4, 3]', '[3, 4]')};

  const dot = a.reduce(
    (sum, x, i) => sum + x * b[i], 0
  );
  const norm = (v${vector}) => Math.hypot(...v);
  const score = dot / (norm(a) * norm(b));

  console.log(score.toFixed(3));
}

solve([6, 8]);`,
      target:'1.000',
      hint:t('改完 b 后，示例的点积是 50，两个向量的长度分别为 10 和 5。试着把 b 反向，再观察符号。','After changing b, the sample dot product is 50 and the lengths are 10 and 5. Reverse b and watch the sign.'),
    },
    {
      id:'topk', article:'ai-search-to-answer', stage:basics, title:t('检索 Top-K','Top-K retrieval'),
      goal:t('先按分数降序排序，再截取检索结果。','Rank by descending score before taking the first results.'),
      boundary:t('把 A 的分数改成 0.91。同分时保留原顺序，前两条应为 A, B。','Set A to 0.91. Preserve input order on ties and expect A, B.'),
      prompt:t('检索结果顺序反了。按得分从高到低取前 k 条，同分保留原顺序。示例取两条。','The ranking is backwards. Sort by descending score, preserve input order on ties and keep the top k documents. The example asks for two.'),
      checks:[
        {call:'solve([{id:"A", score:0.91}, {id:"B", score:0.91}, {id:"C", score:0.82}], 2)', target:'A, B'},
        {call:'solve([{id:"X", score:0.2}, {id:"Y", score:0.9}, {id:"Z", score:0.6}], 1)', target:'Y'}
      ],
      initial:'A, C',
      feedback:t('A 的分数最低，却排在了第一。比较 A 和 B 时，想把 A 排在后面，比较函数就要返回正数。',
        'A has the lowest score but comes first. The comparator must return a positive number for A versus B to put A after B.'),
      code:`function solve(docs${ts ? ": {id: string, score: number}[]" : ""}, k${number}) {
  const best = docs
    .sort((a, b) => ${pick('a.score - b.score','b.score - a.score')})
    .slice(0, k);

  console.log(best.map(d => d.id).join(", "));
}

solve([
  {id: "A", score: 0.66},
  {id: "B", score: 0.91},
  {id: "C", score: 0.82}
], 2);`,
      target:'B, C', hint:t('比较函数返回负数时，a 排在 b 前。试试 b.score - a.score。','A negative result sorts a ahead of b. Try b.score - a.score.'),
    },
    {
      id:'softmax', article:'field-notes-ai-onnx', stage:basics, title:t('采样温度','Temperature'),
      goal:t('用 Softmax 将分数转换成概率，比较两种正温度。','Convert scores to probabilities with softmax at two positive temperatures.'),
      boundary:t('三个分数都设为 3 时，各项都应显示 0.333。温度必须大于零。','With three scores of 3, each probability should display as 0.333. Keep temperature positive.'),
      prompt:t('先比较三个候选的概率。将温度从 1 降到 0.5，观察第一项的变化。','Compare the probabilities. Reduce the temperature from 1 to 0.5 and watch the first candidate.'),
      checks:[
        {call:'solve([3, 3, 3])', target:'0.333, 0.333, 0.333'},
        {call:'solve([1001, 1000])', target:'0.881, 0.119'}
      ],
      initial:'0.665, 0.245, 0.090',
      feedback:t('第一项现在约占 66.5%。把温度减半，两项之间的分差相当于放大到两倍。再看第一项占多少。',
        'The first candidate has about 66.5%. Halving the temperature doubles the gap between the scaled scores. Check its share again.'),
      code:`function solve(logits${vector}) {
  const temperature${number} = ${pick('1','0.5')};
  const max = Math.max(...logits);
  const weights = logits.map(x =>
    Math.exp((x - max) / temperature)
  );
  const sum = weights.reduce((a, b) => a + b);
  console.log(weights.map(w =>
    (w / sum).toFixed(3)
  ).join(", "));
}

solve([3, 2, 1]);`,
      target:'0.867, 0.117, 0.016', hint:t('温度越低，分数差异放得越大。只改 temperature，保留减最大值的步骤，以免较大的分数让指数运算溢出。','A lower temperature magnifies score differences. Keep subtracting the maximum to prevent overflow when scores are large.'),
    },
    {
      id:'recall', article:'java-retrieval-evaluation', stage:basics, title:t('召回率','Recall'),
      goal:t('分清找回了多少相关材料和返回的材料中有多少相关。','Distinguish coverage of relevant items from precision among retrieved items.'),
      boundary:t('只找回 F 时应为 0.0%。本题的相关集合非空，返回的编号互不重复。','Retrieving only F gives 0.0%. This exercise assumes distinct results and a nonempty relevant set.'),
      prompt:t('示例里有 4 条相关材料，返回 3 条，其中 2 条相关。当前公式算的是精确率。改一处分母，求出召回率。','The sample has four relevant items. Two of the three results are relevant. The current formula gives precision. Change the denominator to calculate recall.'),
      checks:[
        {call:'solve(new Set(["A","B"]), ["F"])', target:'0.0%'},
        {call:'solve(new Set(["A","B","C"]), ["B","F"])', target:'33.3%'}
      ],
      initial:'66.7%',
      feedback:t('找回的 3 条里有 2 条相关，2 ÷ 3 算的是精确率。算召回率时，相关但没找回的 B 和 C 也得计入分母。',
        'Two hits among three results gives precision. For recall the denominator must also include B and C, the relevant items you missed.'),
      code:`function solve(expected${ts ? ": Set<string>" : ""}, retrieved${ts ? ": string[]" : ""}) {
  const hits = retrieved.filter(id =>
    expected.has(id)
  ).length;
  const recall${number} = hits / ${pick('retrieved.length','expected.size')};
  console.log((100 * recall).toFixed(1) + "%");
}

solve(new Set(["A","B","C","D"]), ["A","F","D"]);`,
      target:'50.0%',hint:t('找回了 A 和 D。召回率的分母取标准答案集合的大小 expected.size。','A and D were found. Divide by expected.size to measure recall.'),
    },
    {
      id:'context-fit', article:'ai-context-and-examples', stage:inference, title:t('上下文还能放多少','Fit the context window'),
      goal:t('为输出、指令和示例预留位置，算出原稿最少要删多少词元。','Reserve room for output, instructions and an example before trimming the source.'),
      prompt:t('上限 4096，输出预留 512，指令占 384，还要计入示例长度，本次为 160 个词元。修正循环，逐行输出四份原稿各需删去的词元数。','The limit is 4096 tokens. Reserve 512 for output and 384 for instructions. Allow for the example length, 160 tokens in this run. Fix the loop to print how many tokens to trim from each source.'),
      checks:[
        {call:'solve(0)', target:'0\n0\n0\n0'},
        {call:'solve(161)', target:'0\n1\n2\n161'}
      ],
      initial:'0\n0\n0\n0',
      feedback:t('最后一份原稿刚好用满 3200 个位置，示例还得占 160 个。想想循环里还有哪个量没用上。',
        'The last source fills all 3,200 slots. The example still needs 160 more. Which value is missing from the loop?'),
      code:`function solve(example${number}) {
  const available = 4096 - 512 - 384;
  for (const size of [2800, 3040, 3041, 3200]) {
    const excess = ${pick('size', 'size + example')} - available;
    console.log(Math.max(0, excess));
  }
}

solve(160);`,
      target:'0\n0\n1\n160',
      hint:t('原稿和示例合用 3200 个位置。两者加起来还没填满时，删去的数量应为 0。','The source and example share 3200 tokens. A combined size below the limit requires no trimming.'),
      boundary:t('把示例长度改为 0，四份原稿都能放下。','Set the example length to zero. All four sources should fit.'),
    },
    {
      id:'budget', article:'field-notes-ai-catalog', stage:inference, title:t('请求成本','Request cost'),
      goal:t('先分别计算输入费和输出费，再估算整批调用的成本。','Price input and output separately before estimating a batch.'),
      boundary:t('保持 100 次调用，输出词元改成 0，仍有 0.80 美元的输入费。','Keep 100 calls and set output tokens to 0. The input still costs USD 0.80.'),
      prompt:t('按示例单价估算 100 次请求的费用。每百万输入 token 2 美元，输出 8 美元。','Estimate the cost of 100 requests at example rates of USD 2 per million input tokens and USD 8 per million output tokens.'),
      checks:[
        {call:'solve(4000, 0)', target:'0.80'},
        {call:'solve(1000, 1000)', target:'1.00'}
      ],
      initial:'0.01',
      feedback:t('当前结果是单次费用四舍五入后的值。先把未舍入的费用乘以请求次数，最后再保留两位小数。',
        'That is one request rounded to cents. Multiply the unrounded amount by the number of calls before rounding the total.'),
      code:`function solve(inputTokens${number}, outputTokens${number}) {
  const calls${number} = ${pick('1','100')};
  const usd = calls * (
    inputTokens * 2 + outputTokens * 8
  ) / 1_000_000;
  console.log(usd.toFixed(2));
}

solve(4000, 500);`,
      target:'1.20',hint:t('把 calls 改成 100。每次输入花 0.008 美元，输出花 0.004 美元。','Change calls to 100. Each request costs USD 0.008 for input and USD 0.004 for output.'),
    },
    {
      id:'throughput', article:'java-draft-token-ledger', stage:inference,
      title:t('推理吞吐量','Token throughput'),
      goal:t('用总用时计算连续两轮推理的交付速度。','Measure delivery across two consecutive rounds using total elapsed time.'),
      boundary:t('令第二轮交付 0 个词元但仍耗时 75 毫秒，整体速度应为 50.0 tok/s。','Let round two return zero tokens in 75 ms. The overall rate should be 50.0 tok/s.'),
      prompt:t('示例中两轮分别交付 5 个和 2 个词元，用时 25 和 75 毫秒。直接平均两轮的速度会高估吞吐量。改写 rate，算出整段每秒交付的词元数。',
        'The sample rounds deliver 5 tokens in 25 ms and 2 in 75 ms. Averaging their speeds overstates throughput. Rewrite rate to measure tokens delivered per second over the whole run.'),
      checks:[
        {call:'solve([5, 0], [25, 75])', target:'50.0 tok/s'},
        {call:'solve([1, 3], [80, 120])', target:'20.0 tok/s'}
      ],
      initial:'113.3 tok/s',
      feedback:t('快的那轮只用了 25 毫秒，直接平均却给了它一半权重。先把两轮看作一次交付，再算速度。',
        'The faster round lasted just 25 ms, but a simple average gives it half the weight. Treat both rounds as one delivery.'),
      code:`function solve(tokens${vector}, ms${vector}) {
  const total = (xs${vector}) =>
    xs.reduce((sum, x) => sum + x, 0);

  const rate = 1000 * ${pick('(\n    tokens[0] / ms[0] + tokens[1] / ms[1]\n  ) / 2', 'total(tokens) / total(ms)')};
  console.log(rate.toFixed(1) + " tok/s");
}

solve([5, 2], [25, 75]);`,
      target:'70.0 tok/s',
      hint:t('100 毫秒交付了 7 个词元。先分别求和，再用 1000 * total(tokens) / total(ms) 换算到一秒。',
        'The two rounds deliver 7 tokens in 100 ms. Sum each array first, then convert to seconds with 1000 * total(tokens) / total(ms).'),
    },
    {
      id:'token-time', article:'llm-prefill-decode-crossing', stage:inference, title:t('推理耗时交点','Latency crossover'),
      goal:t('合并读取输入和生成输出的耗时，找出两台机器打平的输入长度。','Combine input and generation time to find where two machines tie.'),
      prompt:t('A 每秒读入 400、生成 80 个词元，B 每秒读入 1000、生成 40 个。示例中每次生成 120 个。补齐两行耗时公式，逐行输出更快的机器，同速输出 TIE。','A reads 400 and generates 80 tokens per second. B reads 1000 and generates 40. The sample uses 120 output tokens per run. Complete both timings and print the faster machine or TIE for each input.'),
      checks:[
        {call:'solve(240)', target:'A\nA\nTIE'},
        {call:'solve(0)', target:'B\nB\nB'}
      ],
      initial:'B\nB\nB',
      feedback:t('B 每秒读取的词元更多，所以只算读入会让 B 全胜。生成同样的输出，哪台机器花的时间更少？',
        'B reads faster, so timing only input makes B win every round. Which machine takes less time to generate the same output?'),
      code:`function solve(output${number}) {
  for (const n of [100, 1000, 2000]) {
    const a = n / 400${pick('', ' + output / 80')};
    const b = n / 1000${pick('', ' + output / 40')};
    console.log(a === b ? "TIE" : a < b ? "A" : "B");
  }
}

solve(120);`,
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
      checks:[
        {call:'solve([{id:"intro"}, {id:"sample", record:true}, {id:"guide", record:true}])', target:'intro'},
        {call:'solve([{id:"C"}, {id:"B", record:false}, {id:"A"}])', target:'C, B, A'}
      ],
      initial:'guide',
      feedback:t('intro 没填 record。只接收明确填了 false 的记录，就把这篇旧文章也删掉了。',
        'The intro entry has no record flag. Requiring an explicit false also discards this older article.'),
      code:`function solve(
  entries${ts ? ": {id: string, record?: boolean}[]" : ""}
) {
  const pages = entries.filter(
    row => row.record ${pick('=== false','!== true')}
  );
  console.log(pages.map(p => p.id).join(", "));
}

solve([
  {id: "intro"},
  {id: "sample", record: true},
  {id: "guide", record: false}
]);`,
      target:'intro, guide',
      hint:t('没有 record 字段时，读到的是 undefined。试试 row.record !== true，再给 intro 显式加上 false 比较两次输出。',
        'A missing flag reads as undefined. Try row.record !== true. Then add an explicit false to intro and compare the two outputs.'),
    },
    {
      id:'unique-hits', article:'evaluate-rag-retrieval-and-answers', stage:retrieval,
      title:t('去重后数命中','Count distinct hits'),
      goal:t('重复段落占用检索名额，却不能提供第二份证据。','Repeated passages take up slots without supplying new evidence.'),
      prompt:t('答案需要 A 和 B。对前 1、3、4 条结果分别统计找回了几种所需材料。先截取，再去重，逐行打印数量。','The answer needs A and B. For the first 1, 3 and 4 results, print the number of distinct required items found. Apply the cutoff before deduplication.'),
      checks:[
        {call:'solve(["X", "A", "A", "A"])', target:'0\n1\n1'},
        {call:'solve(["B", "A", "B", "X"])', target:'1\n2\n2'}
      ],
      initial:'0\n2\n3',
      feedback:t('前三条是 X、A、A。只找到了 A 这一种证据，第二个 A 占了一个名额，不能再算一次。',
        'The first three results are X, A and A. Only A is relevant. The second copy uses a slot without adding evidence.'),
      code:`function solve(ranking${ts ? ": string[]" : ""}) {
  const required = new Set(["A", "B"]);
  for (const k of [1, 3, 4]) {
    const hits = ranking.slice(0, k)
      .filter(id => required.has(id));
    console.log(${pick('hits.length', 'new Set(hits).size')});
  }
}

solve(["X", "A", "A", "B"]);`,
      target:'0\n1\n2',
      hint:t('前三条里两个 A 只计一次，B 还在截断范围外。用集合保存命中的编号。','The first three contain two copies of A and no B. Count IDs in a set.'),
      boundary:t('把最后的 B 也换成 A，三行应为 0、1、1。','Replace the last B with A. Expect 0, 1, 1.'),
    },
    {
      id:'reciprocal-rank', article:'ai-lab-ranking-by-hand', stage:retrieval,
      title:t('首条命中与 MRR','First hit and MRR'),
      goal:t('用首条相关结果的位置评估读者要翻多久。','Measure how far a reader must scan to find the first relevant result.'),
      prompt:t('示例有三道题，都只找 A，各看前三条。把命中得分改为名次的倒数，第一名得 1 分。未命中得 0 分，仍计入平均值。先打印各题得分，最后打印 MRR。','For each query, look for A in the first three results. Score the first hit as one divided by its rank, starting at 1. Count misses as zero in the average. Print each score and then MRR.'),
      checks:[
        {call:'solve([["X","A","A"], ["A","Y","X"], ["X","Y","A","A"]])', target:'0.500\n1.000\n0.333\n0.611'},
        {call:'solve([["Y"], ["Y","A"]])', target:'0.000\n0.500\n0.250'}
      ],
      initial:'1.000\n1.000\n0.000\n0.667',
      feedback:t('第一组找到 A 要翻到第二条，第二组开头就是 A。现在它们都得了 1 分，名次还没起作用。',
        'The first query takes two results to find A. The next takes just one. Both score 1 because the current score ignores rank.'),
      code:`function solve(rankings${ts ? ": string[][]" : ""}) {
  let sum = 0;
  for (const row of rankings) {
    const i = row.slice(0, 3).indexOf("A");
    const score = i < 0 ? 0 : ${pick('1', '1 / (i + 1)')};
    console.log(score.toFixed(3));
    sum += score;
  }
  console.log((sum / rankings.length).toFixed(3));
}

solve([
  ["X", "A", "A"],
  ["A", "Y", "X"],
  ["X", "Y", "Z", "A"]
]);`,
      target:'0.500\n1.000\n0.000\n0.500',
      hint:t('下标从 0 开始，名次从 1 开始。最后一组的 A 排在第四，不得分。','Add one to the zero-based index. A at rank four in the last group earns no credit.'),
      boundary:t('最后一组把 Z 换成 A，第三题得 0.333，平均得 0.611。','Replace Z with A in the last group. The third score becomes 0.333 and the average becomes 0.611.'),
    },
    {
      id:'rank-fusion', article:'bilingual-search-lab', stage:retrieval,
      title:t('融合两路排名','Fuse two rankings'),
      goal:t('用倒数排名融合比较单路第一和两路第二。','Use reciprocal rank fusion to compare one first place with two second places.'),
      prompt:t('每行给出一份文档在词项检索和语义检索中的名次。名次从 1 开始，0 表示没出现。每次出现加 1/(60 + 名次)，缺席加 0。逐行输出总分。示例三行依次对应 A、B、C。','Each row gives the lexical and semantic ranks of one document. Ranks start at 1, with 0 indicating absence. Add 1/(60 + rank) for each appearance and zero otherwise. Print one total per row. In the sample, the rows represent A, B and C.'),
      checks:[
        {call:'solve([[0, 0]])', target:'0.00000'},
        {call:'solve([[3, 0], [1, 1]])', target:'0.01587\n0.03279'}
      ],
      initial:'0.03306\n0.03226\n0.03306',
      feedback:t('A 的第二个名次是 0，表示它在这一路没有出现。现在它却多拿了 1/60 分，甚至超过了 B。',
        'A has rank 0 in the second list, meaning it is absent. It gets an extra 1/60 anyway, enough to put it ahead of B.'),
      code:`function solve(ranks${ts ? ": number[][]" : ""}) {
  for (const row of ranks) {
    let score = 0;
    for (const rank of row) {
      ${pick('', 'if (rank > 0) ')}score += 1 / (60 + rank);
    }
    console.log(score.toFixed(5));
  }
}

solve([[1, 0], [2, 2], [0, 1]]);`,
      target:'0.01639\n0.03226\n0.01639',
      hint:t('缺席的文档不能得到 1/60。B 在两路都排第二，得分为 2/62。','An absent document earns no 1/60 bonus. B ranks second twice and earns 2/62.'),
      boundary:t('再加一份两路均缺席的文档，得分应为 0.00000。','Add a document absent from both lists. Its total should be 0.00000.'),
    },
    {
      id:'threshold-cost', article:'java-classifier-operating-point', stage:quality,
      title:t('阈值与误判成本','Thresholds and error cost'),
      goal:t('用误报和漏报的不同代价比较两个阈值。','Compare thresholds with different costs for false alarms and missed positives.'),
      prompt:t('得分达到阈值就判为正例。误报一次损失 1，漏报一次损失 4。修复边界比较，按顺序输出每个阈值的总损失。示例使用 0.5 和 0.4。','Classify a score at or above the threshold as positive. A false alarm costs 1 and a missed positive costs 4. Fix the comparison and print the cost at each threshold in order. The example uses 0.5 and 0.4.'),
      checks:[
        {call:'solve([1])', target:'8'},
        {call:'solve([0.8, 0.1])', target:'4\n2'}
      ],
      initial:'4\n5',
      feedback:t('得分正好是 0.5 时也应判为正例。第二项实际为负，漏算这次误报，第一行就少了 1。',
        'A score of exactly 0.5 counts as positive. The second item is actually negative. Missing that false alarm leaves the first total one point too low.'),
      code:`function solve(thresholds${vector}) {
  const scores = [0.8, 0.5, 0.4, 0.1];
  const actual = [true, false, true, false];
  for (const threshold of thresholds) {
    let cost = 0;
    scores.forEach((score, i) => {
      const predicted = score ${pick('>', '>=')} threshold;
      if (predicted !== actual[i]) cost += predicted ? 1 : 4;
    });
    console.log(cost);
  }
}

solve([0.5, 0.4]);`,
      target:'5\n1',
      hint:t('阈值为 0.5 时，第二项是误报，第三项是漏报。降至 0.4 后只剩误报。','At 0.5, the second sample is a false alarm and the third is a miss. At 0.4, only the false alarm remains.'),
      boundary:t('把阈值设为 1，两个正例都漏掉，总损失为 8。','At a threshold of 1, both positives are missed and the cost is 8.'),
    },
    {
      id:'paired-pass', article:'bilingual-agent-paired-cases', stage:quality,
      title:t('双语成对验收','Paired language checks'),
      goal:t('用同一意图的两份结果区分双语通过、单语通过和双语失败。','Separate paired passes, one-language passes and paired failures on the same intents.'),
      prompt:t('两列的同一位置对应同一笔订单。1 表示通过，0 表示失败。修正第一个条件，分别输出两种语言都通过、只有一种通过、都没通过的订单数。','The two lists share the same order IDs. A 1 means pass and 0 means fail. Fix the first condition. Print counts for both passing, exactly one passing and neither passing.'),
      checks:[
        {call:'solve([1, 1, 0, 1, 1], [1, 1, 1, 0, 0])', target:'2\n3\n0'},
        {call:'solve([0, 0, 1], [0, 1, 0])', target:'0\n2\n1'}
      ],
      initial:'4\n0\n1',
      feedback:t('第三行是 0 和 1。只通过一种语言，却进了第一类。第一条判断现在放过了哪些组合？',
        'The third pair is 0 and 1. Only one language passed, yet the first condition included it. Which pairs does that condition accept?'),
      code:`function solve(zh${vector}, en${vector}) {
  let both = 0, one = 0, neither = 0;
  for (let i = 0; i < zh.length; i++) {
    if (zh[i] === 1 ${pick('||', '&&')} en[i] === 1) both++;
    else if (zh[i] !== en[i]) one++;
    else neither++;
  }
  console.log(both);
  console.log(one);
  console.log(neither);
}

solve([1, 1, 0, 1, 0], [1, 1, 1, 0, 0]);`,
      target:'2\n2\n1',
      hint:t('两列同一行必须都是 1。所有订单只归入一类，三类合计应为 5。','Both entries in the row must be 1. Each order belongs to one category, so the counts sum to 5.'),
      boundary:t('把最后一行改为 1、0。此时三类依次为 2、3、0。','Change the last pair to 1, 0. Expect 2, 3, 0.'),
    },
    {
      id:'field-check', article:'ai-skill-to-arguments', stage:quality,
      title:t('缺字段和空值','Absent or null?'),
      goal:t('验证模型交来的结构化参数，分清缺字段、待指派和空字符串。','Validate structured arguments and distinguish missing fields, unassigned values and empty strings.'),
      prompt:t('owner 必填。缺字段输出 MISSING，显式空值输出 PENDING，空字符串输出 REVIEW，其余非空字符串输出 OK。按输入顺序逐行判定。','The owner field is required. Print MISSING for an absent key, PENDING for an explicit null, REVIEW for an empty string and OK for a nonempty string. Print one line per input.'),
      checks:[
        {call:'solve([{owner:"Mei"}, {}, {owner:null}])', target:'OK\nMISSING\nPENDING'},
        {call:'solve([{owner:""}, {owner:null}])', target:'REVIEW\nPENDING'}
      ],
      initial:'MISSING\nMISSING\nREVIEW\nOK',
      feedback:t('第二行有 owner，值为 null。第一条判断已经把它归到缺字段，后面的 PENDING 就没机会执行了。',
        'The second row has an owner key set to null. The first condition treats it as missing, so it never reaches PENDING.'),
      code:`function solve(
  rows${ts ? ": {owner?: string | null}[]" : ""}
) {
  for (const row of rows) {
    if (${pick('row.owner == null', '!Object.hasOwn(row, "owner")')}) console.log("MISSING");
    else if (row.owner === null) console.log("PENDING");
    else if (row.owner === "") console.log("REVIEW");
    else console.log("OK");
  }
}

solve([
  {}, {owner: null}, {owner: ""}, {owner: "Lin"}
]);`,
      target:'MISSING\nPENDING\nREVIEW\nOK',
      hint:t('先查对象本身是否有 owner 这个键，再查看值。OK 只代表格式通过，还需要核对姓名来源。','Check whether the object has its own owner key before examining the value. OK verifies the format only. Verify the name against its source.'),
      boundary:t('将 Lin 换成另一个非空名字，格式仍会通过。原文没有提到该人时，需另外报告证据不足。','Replace Lin with another nonempty name. The format still passes, even if the source gives no evidence for that name.'),
    },
    {
      id:'receipt', article:'java-mcp-task-receipt', stage:quality,
      title:t('MCP 任务回执','MCP receipts'),
      goal:t('把完成状态、工具结果和后续产物检查分开。','Separate task completion from tool results and artifact checks.'),
      boundary:t('把第二条的错误标记设为 true，前两条都应输出 TOOL_ERROR。','Mark the second result as an error. The first two lines should both read TOOL_ERROR.'),
      prompt:t('任务都已结束。没有结果输出 CHECK，工具报告错误输出 TOOL_ERROR，其余输出 INSPECT，表示可以接着检查文件。',
        'All tasks have ended. Print CHECK for a missing result, TOOL_ERROR for a reported error and INSPECT when you can proceed to file inspection.'),
      checks:[
        {call:'solve([{status:"completed", result:{isError:true}}, {status:"completed", result:{isError:true}}, {status:"completed", result:null}])', target:'TOOL_ERROR\nTOOL_ERROR\nCHECK'},
        {call:'solve([{status:"completed", result:null}, {status:"completed", result:{isError:false}}])', target:'CHECK\nINSPECT'}
      ],
      initial:'INSPECT\nINSPECT\nINSPECT',
      feedback:t('三个任务都结束了，但第一条明确报告错误，第三条连结果都没有。只有第二条可以接着检查文件。',
        'All tasks ended, but the first reports an error and the third has no result. Only the second is ready for file inspection.'),
      code:`function solve(
  receipts${ts ? ": {\n    status: string,\n    result: {isError?: boolean} | null\n  }[]" : ""}
) {
  for (const r of receipts) {
    ${pick('console.log("INSPECT");','if (r.result === null) console.log("CHECK");\n    else if (r.result.isError === true) console.log("TOOL_ERROR");\n    else console.log("INSPECT");')}
  }
}

solve([
  {status: "completed", result: {isError: true}},
  {status: "completed", result: {}},
  {status: "completed", result: null}
]);`,
      target:'TOOL_ERROR\nINSPECT\nCHECK',
      hint:t('在循环中用 if 和 else if 分支。r.result 为空时输出 CHECK，r.result.isError 为 true 时输出 TOOL_ERROR。每次循环只输出一行。',
        'Use if and else if inside the loop. Print CHECK for a missing r.result and TOOL_ERROR for r.result.isError === true. Print one line per receipt.'),
    },
    {
      id:'retry', article:'java-retry-capacity', stage:quality,
      title:t('重试次数上限','Retry limits'),
      goal:t('估算多层重试可能给上游带来的最大请求数。','Estimate the maximum upstream traffic from nested retries.'),
      boundary:t('两层都不重试时，每个订单仍查一次库存，应输出 40。','With no retries at either layer, each order still needs one check. Expect 40.'),
      prompt:t('每个订单都要查库存。两项重试上限依次对应工作流、客户端。假设每次都失败，逐组求调用次数。示例有 40 个订单，先算两层各重试两次，再算只有工作流重试两次。',
        'Each order needs one lookup. Each pair gives the workflow and client retry limits, in that order. Count calls if every attempt fails. For 40 orders, compare two retries at both layers with two retries at the workflow alone.'),
      checks:[
        {call:'solve(40, [[0, 0]])', target:'40'},
        {call:'solve(3, [[0, 2], [1, 3]])', target:'9\n24'}
      ],
      initial:'160\n80',
      feedback:t('先试两层都不重试。每个订单仍要查一次库存。再看工作流每次重来时，客户端能发几次请求。',
        'Try zero retries at both layers. Each order still needs one lookup. Now count how many calls the client can make for every workflow attempt.'),
      code:`function solve(orders${number}, limits${ts ? ": number[][]" : ""}) {
  const maxCalls = (
    workflowRetries${number}, clientRetries${number}
  ) => orders * ${pick('(workflowRetries + clientRetries)','(workflowRetries + 1) * (clientRetries + 1)')};

  for (const [workflow, client] of limits) {
    console.log(maxCalls(workflow, client));
  }
}

solve(40, [[2, 2], [2, 0]]);`,
      target:'360\n120',
      hint:t('每一层还有一次初始调用。工作流的每次尝试都会启动新一轮客户端调用，两层的尝试次数要相乘。',
        'Count one initial attempt at each layer. Each workflow attempt starts a fresh set of client calls, so multiply the two attempt counts.'),
    },
    {
      id:'scratch', checks:[], initial:'', feedback:'', title:t('自由编程','Scratchpad'), stage:'', goal:'', boundary:'',
      prompt:t('写一段同步代码，用 console.log 输出。切换练习时会在本页保留编辑内容。','Write synchronous code and log the output. Edits stay on this page as you switch exercises.'),
      code:`const square = (n${number}) => n * n;
console.log([1, 2, 3].map(square));`,
      target:'',hint:'',
    }
  ].map((task,i)=>({...task, title:task.target ? String(i+1).padStart(2,'0') + '   ' + task.title : task.title}));
}

export const aiProgressKey = 'sakura:ai-solved:v1';
export function passedExercises(key=aiProgressKey): Set<string> {
  try {
    const saved:unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(saved)) return new Set();
    const ids = new Set(saved);
    return new Set(exercises(false,false).filter(q=>q.target && ids.has(q.id)).map(q=>q.id));
  } catch { return new Set(); }
}
