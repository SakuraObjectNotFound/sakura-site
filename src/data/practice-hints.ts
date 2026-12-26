// Use language-neutral questions. A learner can ask for a clue without seeing a line of the patch.
const prompts:Record<string,[string,string]>={
  cosine:['把两条射线画在同一张方格纸上。横、纵两个分量缩放的倍数一样吗？','Draw both rays on one grid. Did you scale both components by the same factor?'],
  topk:['比较两张分数不同的票。比较函数返回负数时，谁会排在前面？','Compare two tickets. Which goes first when the comparison is negative?'],
  softmax:['先认清原分数、温度、概率。哪一个量应该在所有候选之间共享？','Separate scores, temperature and probabilities. Which quantity is shared across candidates?'],
  recall:['如果又找回一条无关资料，原本要找的那批资料会变多吗？注意列表和集合读数量的写法。','If you retrieve an irrelevant item, does your required set grow? Lists and sets may count items differently.'],
  'context-fit':['把窗口画成一排座位，按用途分成四段。原稿很短时，需要删去负数个词吗？','Partition the window into four groups of seats. Can a short source require a negative cut?'],
  budget:['先算一份请求。给输入和输出各留一行，看看单价的分母是什么。','Price a single request on two lines. What unit is each rate quoted in?'],
  throughput:['把两轮画到同一条时间线上。哪一轮占用的时间长？','Put both rounds on one timeline. Which occupied more time?'],
  'token-time':['两台机器各画一条时间轴。读入和生成分别占几秒？','Draw a timeline for each machine. How many seconds does each phase take?'],
  catalog:['明确标了样本、明确没标样本、压根没这个字段。把三类各试一次。','Try three cases separately. The flag can be on, off or absent.'],
  'unique-hits':['同一篇文章占两个位置，展示位和独立证据各消耗几个？','A document appears twice. Count the slots used and the distinct pieces of evidence.'],
  'reciprocal-rank':['第一位在数组里的下标是多少？如果看到 Infinity，回去看第一项的分母。','What index represents first place? If you see Infinity, inspect the first denominator.'],
  'rank-fusion':['一份文档只出现在一张榜上，另一张榜应该贡献多少？','A document appears in just one ranking. What should the other ranking contribute?'],
  'threshold-cost':['选一行得分与阈值相等的数据，算算它被分到两边各有什么代价。','Take a score exactly on the threshold. What does putting it on each side cost?'],
  'paired-pass':['把两列对齐。把 00、01、10、11 分别归到三个篮子里。','Line up the columns. Sort 00, 01, 10 and 11 into three buckets.'],
  'field-check':['一张表少了整列，一张表有列没填。哪一个判断会把它们混在一起？','One sheet lacks a column and another has an empty cell. What kind of check would confuse them?'],
  receipt:['先画出结果对象的边框。边框都没有时，能读里面的字段吗？','Draw the result as a box. Can you read a field when the box is missing?'],
  retry:['只画一个订单。把所有重试次数设成零，数数第一次请求还在不在。','Sketch a single order. With every retry limit set to zero, is the original call still there?'],
};
export function practiceHint(id:string,zh:boolean) {
  return prompts[id]?.[zh?0:1];
}
