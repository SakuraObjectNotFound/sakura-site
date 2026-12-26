import type { Path } from './paths';

export const codeStepKey = 'sakura:code-steps:v1';

// The bank counts problems. A language course counts passes in that language.
// Legacy bank results have no language, so leave them in the bank.
export function codeSteps(key=codeStepKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? '[]');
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
          topic:'blog/trace-a-loop/',article:t('变量和返回值','Variables and returns'),
          task:t('先原样运行。每条记录都是书架上的一次变化，正数是还书，负数是借走。在纸上逐笔更新余额，再核对程序最后交回的数。','Run it unchanged. A positive entry is a return, a negative entry is a loan. Trace the balance on paper and compare it with what the function hands back.'),
         starter:'int total = 0;\nfor (int change : values) {\n    total = total + change;\n}\nreturn 0;',
          check:t('借走的比还的多，结果会是什么符号？没有一笔记录，程序还会经过循环体吗？','What sign do you expect if loans exceed returns? Does an empty log ever enter the loop?')},
        {id:'uptime',href:'ai/lab/code/?path=java#uptime/java',title:t('断线后，最长纪录还在吗？','Does the record survive an outage?'),
          topic:'blog/record-and-reset/',article:t('当前值和纪录','Current streaks and records'),
          task:t('每分钟一个数，1 在线，0 断开。试跑后找一组中途断开的记录。屏幕要显示整天最长的连续在线时长，单位是分钟。','Read a minute at a time. A 1 means online and a 0 means offline. Find a test with an outage in the middle. Report the longest uninterrupted stretch of the day in minutes.'),
         starter:'int run = 0, best = 0;\nfor (int value : values) {\n    if (value == 1) run++;\n    else run = 0;\n    best = Math.max(best, run);\n}\nreturn run;',
          check:t('在纸上把最后一分钟改成断开。前面已经创下的纪录会变吗？','Imagine an outage in the final minute. What happens to a record set earlier?')},
        {id:'first-repeat',href:'ai/lab/code/?path=java#first-repeat/java',title:t('找到第二次刷卡的位置','Find the first repeat'),
          topic:'blog/set-and-position/',article:t('HashSet 与位置','HashSet and position'),
          task:t('每次刷卡记一个编号。找出最早出现重复的那次刷卡，交回它的位置，位置从 0 开始。全都不同，交回 −1。','Log one ID per tap. Return the zero-based position of the first tap whose ID has appeared before. Return −1 if every ID is unique.'),
         starter:'Set<Integer> seen = new HashSet<>();\nfor (int i = 0; i < values.length; i++) {\n    int id = values[i];\n    seen.add(id);\n}\nreturn -1;',
          check:t('试试三张不同的卡。如果程序说头一张就重复了，检查名单在什么时候改动。','Imagine three different cards. If even the first looks familiar, check when the list of IDs changes.')}
      ],next:'learn/#ai',nextLabel:t('初识 AI · 不用写代码','Explore AI without code')
    },
    {
      id:'coding',name:t('Python 起步','Python basics'),icon:'code-xml',level:t('入门 · Python','Beginner · Python'),
      title:t('写下第一行，看看电脑怎么算','See what one line of code can do'),
      intro:t('打开练习，保留函数开头那一行。选中原来的整行 return 0，连开头的空格一起替换。函数里第一层缩进四个空格，点击运行。先猜一个结果，再看测试。','Keep the function header in the editor. Replace the whole return 0 line, including its leading spaces. Indent the first level by four spaces. Predict the result, then press Run.'),
      steps:[
        {id:'net-change',href:'ai/lab/code/?path=coding#net-change/py',title:t('书架多了几本书？','Count the books'),
          topic:'blog/trace-a-loop/',article:t('缩进、变量和返回值','Indentation and returns'),
          task:t('列表里每个数只代表一次变化。还书为正，借走为负。今天书架净增了几本？先算一遍，注意空列表。','Each entry records a change. Returns are positive, loans negative. Work out how many books the shelf gained. Include an empty day.'),
          check:t('把两笔记录的次序颠倒，总数应当变吗？如果只算到第一笔，检查缩进。','Would swapping two entries change the total? If only the first counts, check indentation.')},
        {id:'uptime',href:'ai/lab/code/?path=coding#uptime/py',title:t('断线以后，从头计数','Start again after an outage'),
          topic:'blog/record-and-reset/',article:t('循环和条件判断','Loops and conditions'),
          task:t('列表里每分钟记一笔，1 在线，0 断开。找一天中最长的连续在线时间。只有最后一分钟才断网，能抹掉一上午的成绩吗？','Each minute is a 1 for online or a 0 for offline. Find the longest uninterrupted run. Can an outage in the final minute erase an entire morning?'),
          check:t('在纸上试试两段一样长的记录。再把最后的一段缩短一分钟。','Sketch two stretches of equal length. Then shorten the second one by a minute.')},
        {id:'first-repeat',href:'ai/lab/code/?path=coding#first-repeat/py',title:t('自己找出第一次重复','Find the first repeat yourself'),
          topic:'blog/set-and-position/',article:t('Python set、add 和 enumerate','Python set, add and enumerate'),
          task:t('卡号可以很大，也可能是负数。找出最早重复的那次刷卡，交回从 0 算起的位置。如果每张卡只刷了一次，交回 −1。只读一遍列表。','IDs can be large or negative. Find the first repeated tap and return its position counting from zero. Return −1 if each card was used only once. Read the list once.'),
          check:t('如果有十万张不同的卡，每来一张就把前面的名单从头翻一遍，要查多少次？','With a hundred thousand distinct IDs, how much work would it take to reread the entire list for each tap?')}
      ],next:'learn/#practice',nextLabel:t('开始 AI 专项','Start AI practice')
    },
  ];
}
