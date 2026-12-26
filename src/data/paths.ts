export type Step = {
  id:string; title:string; task:string; check:string; href:string;
  lab?:string; article?:string; topic?:string; stage?:string; code?:string
};
export type Path = {
  id:string; name:string; icon:string; level:string; title:string; intro:string;
  steps:Step[]; next:string; nextLabel:string
};

// All addresses here are relative to the current language. Step IDs outlive their order.
export function paths(zh:boolean):Path[] {
  const t=(a:string,b:string)=>zh?a:b;
  return [
    {
      id:'ai', name:t('初识 AI','AI basics'), icon:'sparkles', level:t('零基础 · 不用编程','No code needed'),
      title:t('AI 的回答，哪一句能信？','Which parts of an AI answer can I trust?'),
      intro:t('从一封催办邮件开始。用页面上的样例和滑块就能完成三步，不用注册 AI 服务。','Start with an email. The examples and sliders on these pages are all you need. No AI account required.'),
      steps:[
        {id:'mail',title:t('把邮件变成待办表','Turn an email into a task list'),href:'blog/ai-prompt-acceptance/',
          task:t('提示词就是你交给助手的要求。遮住答案，找找谁答应了周五交货，再看表格怎么填。','A prompt tells the assistant what to do. Before reading the sample table, find who promised delivery on Friday.'),
          check:t('没人答应。能指出“等答复”和“已确认”差在哪。','Nobody did. You can explain why Friday is still tentative.')},
        {id:'window',title:t('给回答留点地方','Leave room for an answer'),href:'blog/ai-context-and-examples/',lab:'#experiment',
          task:t('模型一次能读写的材料有上限。把示例调到 160 个词元，再缩短原始材料，找到刚好装下的位置。','A model can only process so much text at once. Set the example to 160 tokens and shorten the source until it fits.'),
          check:t('原始材料最多 3040 个词元。你能算出预留的回答占了多少。','The source fits at 3,040 tokens. You can account for the 512 reserved for the reply.')},
        {id:'rates',title:t('找出漏掉的那笔运费','Spot the missing shipping charge'),href:'blog/ai-search-to-answer/',lab:'#retrieval',
          task:t('先找材料、再拿材料回答，这种做法叫 RAG。把候选数从 2 拖到 4，看看哪条证据最后才进来。','Retrieval-augmented generation (RAG) finds material before answering. Move the passage count from 2 to 4 and watch which evidence comes in last.'),
          check:t('能找出偏远地区附加费，也能解释为什么四条结果里仍有两条用不上。','You can point to the surcharge and explain why two of the four results are still irrelevant.')}
      ],next:'learn/#coding',nextLabel:t('第一次写代码','Try your first program')
    },
    {
      id:'coding',name:t('编程起步','First code'),icon:'code-xml',level:t('入门 · Python','Beginner · Python'),
      title:t('写下第一行，看看电脑怎么算','See what one line of code can do'),
      intro:t('打开练习，保留函数开头那一行。把下面的代码放进函数里，行首保留四个空格，点击运行。先猜一个结果，再看测试。','Keep the function header in the editor. Replace its body with the lines below, indented by four spaces. Predict the result, then press Run.'),
      steps:[
        {id:'net-change',href:'ai/lab/code/#net-change/py',title:t('书架多了几本书？','Count the books'),
          task:t('把每次变化放在列表里。加四本、拿走一本、再加三本。sum 把整列数加起来，return 把答案交回去。','A list stores each change. Add four, remove one, add three. sum adds up the list. return hands back the result.'),
          code:'    return sum(values)',check:t('得到 6。再看空列表为什么是 0。','Expect 6. Check why an empty list gives 0.')},
        {id:'uptime',href:'ai/lab/code/#uptime/py',title:t('断线以后，从头计数','Start again after an outage'),
          task:t('for 每次取出一分钟。看到 1 就加一，看到 0 就清零。best 留住到目前为止最长的一段。','The loop reads one minute at a time. A 1 extends the run. A 0 resets it. best remembers the longest run so far.'),
          code:'    run = best = 0\n    for minute in values:\n        run = run + 1 if minute == 1 else 0\n        best = max(best, run)\n    return best',
          check:t('最后三分钟都在线。把更新 best 的行移到循环外，哪组测试先失败？','The final three minutes are online. Which test breaks if you update best only after the loop?')},
        {id:'first-repeat',href:'ai/lab/code/#first-repeat/py',title:t('自己找出第一次重复','Find the first repeat yourself'),
          task:t('换你来写。用 seen = set() 建一个空集合。遍历编号时先用 in 查有没有见过，再用 add 记下新编号。','Your turn. Start with seen = set(). For each ID, check membership with in before using add to remember it.'),
          check:t('能区分重复的编号和它出现的位置。想不通时先看提示，再展开参考解。','You return a position, not the repeated ID. Try the hint before opening the solution.')}
      ],next:'learn/#practice',nextLabel:t('开始 AI 专项','Start AI practice')
    },
    {
      id:'science',name:t('生活实验','Everyday labs'),icon:'flask-conical',level:t('零基础 · 动手试','No code needed'),
      title:t('给手机里的三个现象做实验','Try three experiments about your phone'),
      intro:t('先猜，再动一个滑块。一次只改一个数，更容易看出是哪个条件在起作用。','Make a prediction. Change one slider at a time so you can tell what made the difference.'),
      steps:[
        {id:'gps',href:'blog/gps-four-satellites/',lab:'#experiment',title:t('断网还能定位吗？','Can GPS work offline?'),
          task:t('在街道模型里，先调两侧共同多算的距离，再让右边单独多绕一点路。','Change the shared error on both sides of the street. Then add a detour on the right.'),
          check:t('能说明为什么只有第二次改变了估计位置。','Explain why only the second change moves the estimate.')},
        {id:'photo',href:'blog/pixels-and-photo-size/',lab:'#experiment',title:t('照片宽高各砍一半','Halve both image dimensions'),
          task:t('保持每像素字节数不变，将宽高比例调到 50%。记录像素缓冲的大小。','Leave bytes per pixel alone. Set the dimensions to 50% and note the size of the pixel buffer.'),
          check:t('像素数只剩四分之一。别拿这个比例直接预测压缩文件大小。','Pixel count falls to a quarter. The compressed file size may scale differently.')},
        {id:'resize',href:'tool/lab/#image',title:t('拿一张照片验证','Try an actual image'),
          task:t('选一张没有私人信息的图片，记下原尺寸，在本机缩小后下载，比较处理前后的文件大小。','Choose a nonprivate image, note its dimensions, resize it locally and compare the downloaded file with the original.'),
          check:t('能指出宽、高和文件体积各自变了多少。','Describe the changes in width, height and file size separately.')}
      ],next:'tool/',nextLabel:t('看看其他工具','Explore the toolbox')
    },
    {
      id:'reading',name:t('共读与讨论','Read together'),icon:'book-open',level:t('短篇 · 可对照原文','Short reads'),
      title:t('挑一个细节，跟作者唱唱反调','Pick a detail and challenge a reading'),
      intro:t('先读正文，再展开自己的想法。可以只写给自己看，也可以到原文下和别人聊聊。','Read the story before the commentary. Keep your take private or discuss it under the original.'),
      steps:[
        {id:'rabbit',href:'reading/13-shouzhudaitu/',title:t('兔子只来过一次','The rabbit came just once'),
          task:t('先站在农夫这边，替他找个愿意等下去的理由。再读《守株待兔》的末句。','Make the farmer’s case for waiting by the tree. Then reread the last line.'),
          check:t('你能说出他打算拿什么换第二只兔子。','Name what he gives up for a chance at a second rabbit.')},
        {id:'father',href:'reading/20-fathers-back/',title:t('读《背影》，先不说感动','Watch the father cross the tracks'),
          task:t('圈出父亲买橘子时的一个动作。删掉这个动作再读一遍，哪里变了？','Find one movement as the father goes to buy oranges. Read the passage without it. What changes?'),
          check:t('能用文中一个动作支撑自己的判断。','Back your reading with a single movement from the text.')},
        {id:'kong',href:'reading/231-kong-yiji/',lab:'#reading-question',title:t('谁在笑孔乙己？','Who laughs at Kong Yiji?'),
          task:t('找出两处笑声，看看是谁在笑。写一句自己的判断，给不同意你的人留一个可以回答的问题。','Find two moments of laughter and name the people involved. Write your take and a question someone who disagrees can answer.'),
          check:t('在文末看过另一种读法，能指出自己赞同或保留意见的地方。','Compare your take with the reflection. Where do you agree or differ?')}
      ],next:'reading/',nextLabel:t('回到阅读室','Browse the reading room')
    }
  ];
}
