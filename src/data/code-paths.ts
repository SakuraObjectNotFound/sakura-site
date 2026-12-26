import type { Path } from './paths';

export const codeStepKey = 'sakura:code-steps:v1';

// The bank counts problems. A language course counts passes in that language.
// Legacy bank results have no language, so leave them in the bank.
export function codeSteps() {
  try {
    const raw = JSON.parse(localStorage.getItem(codeStepKey) ?? '[]');
    if (Array.isArray(raw)) return new Set<string>(raw.filter(v => typeof v === 'string'));
  } catch { /* The lab can still run with local storage disabled. */ }
  return new Set<string>();
}

export function codePaths(zh:boolean):Path[] {
  const t=(a:string,b:string)=>zh?a:b;
  return [
    {
      id:'java',name:t('Java 起步','Java basics'),icon:'code-xml',level:t('零基础 · 浏览器运行','No setup needed'),
      title:t('写一个会算账的书架','Teach a bookshelf to count'),
      intro:t('书架只记借了几本、还了几本。你来写几行 Java，算出今天多了几本。浏览器会替你编译和测试，先不用安装软件。','The shelf records books going in and out. Write a few lines of Java to count the difference. Your browser compiles and tests them for you.'),
      steps:[
        {id:'net-change',href:'ai/lab/code/?path=java#net-change/java',title:t('把每次借还加起来','Add up the changes'),
         task:t('先点运行。明明多了 6 本，怎么答了 0？int 表示整数，total 从 0 开始。for 每次从 values 取一个数叫 change，逐笔相加。最后一行 return 0; 却把 0 交了出去。换成 return total; 再运行。','Run it first. Six more books, yet the answer is zero. The integer total starts at 0. The for loop takes each change from values and adds it to total. But return 0; hands back zero. Replace it with return total; and run again.'),
         starter:'int total = 0;\nfor (int change : values) {\n    total = total + change;\n}\nreturn 0;',
         check:t('4、−1、3 让 total 依次变成 4、3、6。空书架记录没有一笔要加，回到初始值 0。六组都过才算完成。','With 4, −1 and 3 the total goes from 4 to 3 to 6. An empty log leaves the initial zero untouched. Check all six cases.')},
        {id:'uptime',href:'ai/lab/code/?path=java#uptime/java',title:t('断线后，最长纪录还在吗？','Does the record survive an outage?'),
         task:t('每分钟记一个数。if 判断它是否等于 1，在线就让 run 加一，断线就清零。Math.max 留下较大值。试跑后找 [1,1,0,1] 这一行。最后一段只有 1 分钟，你要交回哪一个变量才能保住之前的 2 分钟？','Each number is a minute. The if checks for 1. Add one to run while online, reset it on an outage. Math.max keeps the larger value. Run it and find [1,1,0,1]. The last run is just one minute. Which variable should you return to keep the earlier two?'),
         starter:'int run = 0, best = 0;\nfor (int value : values) {\n    if (value == 1) run++;\n    else run = 0;\n    best = Math.max(best, run);\n}\nreturn run;',
         check:t('把末行改成 return best;。即使最后一分钟断线，也不会抹掉前面最长的一段。','Return the record with return best; so even a final outage leaves the longest run intact.')},
        {id:'first-repeat',href:'ai/lab/code/?path=java#first-repeat/java',title:t('找到第二次刷卡的位置','Find the first repeat'),
         task:t('闸机收到 9、4、4、9。位置 i 从 0 数起，values[i] 是卡号。seen 是一份不记重号的名单。在 seen.add(id); 登记之前，用 seen.contains(id) 查一下。若已在名单中，立刻 return i;。没有重复才走到最后的 −1。','The gate reads 9, 4, 4, 9. Position i starts at 0 and values[i] is the card ID. The set seen keeps distinct IDs. Before seen.add(id); check seen.contains(id). If true, return i; immediately. Only reach −1 when all IDs are unique.'),
         starter:'Set<Integer> seen = new HashSet<>();\nfor (int i = 0; i < values.length; i++) {\n    int id = values[i];\n    seen.add(id);\n}\nreturn -1;',
         check:t('在登记前加 if (seen.contains(id)) return i;。第二个 4 在位置 2。若先登记再查，第一张卡就会被算作重复。','Insert if (seen.contains(id)) return i; before adding the ID. The second 4 is at position 2. If you add first, even the first card looks like a repeat.')}
      ],next:'learn/#ai',nextLabel:t('初识 AI · 不用写代码','Explore AI without code')
    },
    {
      id:'coding',name:t('Python 起步','Python basics'),icon:'code-xml',level:t('入门 · Python','Beginner · Python'),
      title:t('写下第一行，看看电脑怎么算','See what one line of code can do'),
      intro:t('打开练习，保留函数开头那一行。选中原来的整行 return 0，连开头的空格一起替换。函数里第一层缩进四个空格，点击运行。先猜一个结果，再看测试。','Keep the function header in the editor. Replace the whole return 0 line, including its leading spaces. Indent the first level by four spaces. Predict the result, then press Run.'),
      steps:[
        {id:'net-change',href:'ai/lab/code/?path=coding#net-change/py',title:t('书架多了几本书？','Count the books'),
          task:t('把每次变化放在列表里。加四本、拿走一本、再加三本。sum 把整列数加起来，return 把答案交回去。','A list stores each change. Add four, remove one, add three. sum adds up the list. return hands back the result.'),
          code:'    return sum(values)',check:t('得到 6。再看空列表为什么是 0。','Expect 6. Check why an empty list gives 0.')},
        {id:'uptime',href:'ai/lab/code/?path=coding#uptime/py',title:t('断线以后，从头计数','Start again after an outage'),
          task:t('for 每次取出一分钟。看到 1 就加一，看到 0 就清零。best 留住到目前为止最长的一段。','The loop reads one minute at a time. A 1 extends the run. A 0 resets it. best remembers the longest run so far.'),
          code:'    run = best = 0\n    for minute in values:\n        run = run + 1 if minute == 1 else 0\n        best = max(best, run)\n    return best',
          check:t('最后三分钟都在线。把更新 best 的行移到循环外，哪组测试先失败？','The final three minutes are online. Which test breaks if you update best only after the loop?')},
        {id:'first-repeat',href:'ai/lab/code/?path=coding#first-repeat/py',title:t('自己找出第一次重复','Find the first repeat yourself'),
          task:t('换你来写。用 seen = set() 建一个空集合。用 for i, x in enumerate(values): 同时取出位置 i 和编号 x。位置从 0 算起。先用 in 查有没有见过，再用 add 记下新编号。全都不同就返回 −1。','Your turn. Start with seen = set(). Use for i, x in enumerate(values): to get position i (starting at zero) and ID x. Check membership with in before using add. Return −1 if all IDs are unique.'),
          check:t('能区分重复的编号和它出现的位置。想不通时先看提示，再展开参考解。','You return a position, not the repeated ID. Try the hint before opening the solution.')}
      ],next:'learn/#practice',nextLabel:t('开始 AI 专项','Start AI practice')
    },
  ];
}
