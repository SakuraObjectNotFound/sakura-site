import { codePaths } from './code-paths';
export type Step = {
  id:string; title:string; task:string; check:string; href:string;
  lab?:string; article?:string; topic?:string; stage?:string; code?:string; starter?:string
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
        {id:'mail',title:t('把邮件变成待办表','Turn an email into a task list'),href:'blog/ai-prompt-acceptance/',lab:'#mail-lab',
          task:t('读第一封信，替周五交货选个状态。换第二封，找出让你改变判断的几个字。','Choose a status for Friday delivery. Switch to the second email and find the words that change your decision.'),
          check:t('第一封还在等印刷厂答复，第二封才有书面确认。两封邮件写的都是周五。','Both say Friday. The first is waiting for a reply. The second has written confirmation.')},
        {id:'window',title:t('给回答留点地方','Leave room for an answer'),href:'blog/ai-context-and-examples/',lab:'#experiment',
          task:t('词元是模型处理文字时用的小块。保持示例为 160，试着缩短原始材料，找到刚好装下的位置。','Tokens are chunks of text the model processes. Leave the example at 160 tokens. Shorten the source until it just fits.'),
          check:t('原始材料最多 3040 个词元。你能算出预留的回答占了多少。','The source fits at 3,040 tokens. You can account for the 512 reserved for the reply.')},
        {id:'rates',title:t('找出漏掉的那笔运费','Spot the missing shipping charge'),href:'blog/ai-search-to-answer/',lab:'#retrieval',
          task:t('先找材料、再拿材料回答，这种做法叫 RAG。把候选数从 2 拖到 4，看看哪条证据最后才进来。','Retrieval-augmented generation (RAG) finds material before answering. Move the passage count from 2 to 4 and watch which evidence comes in last.'),
          check:t('能找出偏远地区附加费，也能解释为什么四条结果里仍有两条用不上。','You can point to the surcharge and explain why two of the four results are still irrelevant.')}
      ],next:'learn/#practice',nextLabel:t('AI 专项练习 · 开始改代码','AI practice · Edit code')
    },
    ...codePaths(zh),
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
