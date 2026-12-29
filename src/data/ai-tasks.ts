// The article and its hands-on step use the same example.
export function aiTasks(zh:boolean) {
  const t=(cn:string,en:string)=>zh?cn:en;
  return [
    {
      id:'everyday',name:t('日常办公','Office'),slug:'ai-prompt-acceptance',lab:'mail-lab',
      title:t('周五交货，能写进日历了吗？','Can Friday’s delivery go on the calendar?'),
      idea:t('两封邮件只改了一句话。给每封邮件标出交货状态，圈出让你改判的原话。','One sentence changes. Label the delivery status in each email and find the words that changed your decision.'),
      steps:[t('区分事实和推断','Spot assumptions'),t('核对两封邮件','Check two emails'),t('核对交货状态','Check the delivery status')],
      question:t('两封邮件都有“周五”。哪一封能排期？','Both emails mention Friday. Which one justifies scheduling the delivery?'),
      answer:t('第一封还在等印刷厂答复，周五待确认。第二封有了书面确认，才能排期。','The printer has not replied in the first email. Only the second gives written confirmation.'),
      more:'lab/#quiz-separate-shape-evidence',extra:t('选做 · 邮件没写负责人怎么办？','Optional · What if the owner is missing?')
    },
    {
      id:'product',name:t('产品','Product'),slug:'ai-search-to-answer',lab:'retrieval',
      title:t('查到现行运费，报价还漏了什么？','Why is the current shipping rate not enough?'),
      idea:t('把候选数从 2 调到 4，记下哪一次取回了两条计费依据。','Change the passage count from 2 to 4. Note when both pieces of evidence appear.'),
      steps:[t('理解 RAG','Understand RAG'),t('调整候选数','Change retrieval depth'),t('核对附加费','Check the surcharge')],
      question:t('取回三条资料时，能给偏远地区报价吗？','Can you quote delivery to a remote area with three passages?'),
      answer:t('还不能。第 2 条是现行运费，第 3 条只是公司简介。附加费排在第 4，取到它才有完整依据。','No. Passage 2 gives the rate and 3 describes the company. The remote area surcharge appears only in passage 4.'),
      more:'lab/#quiz-ranking-by-hand',extra:t('选做 · 换一组数据算排名','Optional · Score a different ranking')
    },
    {
      id:'development',name:t('开发','Developer'),slug:'langchain4j-mcp-unfinished-list',lab:'article-exercise',
      title:t('查不到续借工具，应该移除按钮吗？','Should a missing tool hide the Renew button?'),
      idea:t('给工具清单的第二页换三种回包。判断该重试、隐藏入口，还是检查借阅资格。','Try three replies for page two. Decide when to retry, hide the action or check eligibility.'),
      steps:[t('读懂工具清单','Read the tool list'),t('模拟第二页','Simulate page two'),t('核对续借结论','Review the renewal decision')],
      question:t('第一页没有续借工具。第二页超时、末页为空、找到工具时，按钮各该怎么办？','Page one has no renewal tool. What should the button do after a timeout, an empty final page or a match?'),
      answer:t('超时表示清单未读完，保留重试。末页为空且前面没找到，才可隐藏入口。找到工具后还要检查这本书能否续借。','A timeout leaves the list incomplete. Offer a retry. Hide the action after a final empty page with no earlier match. A match still needs an eligibility check.'),
      more:'roles/#role-java-integrator',extra:t('拓展 · 换用库存案例检查后端交付物','Further practice · Review a stock lookup')
    },
    {
      id:'editorial',name:t('内容编辑','Editor'),slug:'ai-joint-review',lab:'experiment',
      title:t('80 人填了问卷，能写成 80 人要补货吗？','Did all 80 respondents request a restock?'),
      idea:t('对照问卷和库存卡，再用 15 人、预留 4 件试一次。写一句可以核实的发货说明。','Check the survey and stock cards. Try 15 customers and 4 reserved units, then write a claim you can verify.'),
      steps:[t('核对问卷原表','Read the survey'),t('试算可发货数量','Check available stock'),t('核对发货说明','Review the wording')],
      question:t('“80 人要求补货，今天全部发货。”哪两处需要改？','“All 80 requested a restock and all orders ship today.” Which two claims need editing?'),
      answer:t('80 人答卷，15 人希望补货，实际下单数未知。12 件已预留 4 件，最多还能发 8 件，不能承诺全部发货。','Of 80 respondents, 15 requested a restock. Orders are unknown. Four of 12 units are reserved, leaving at most eight available.'),
      more:'roles/#role-editor-evidence',extra:t('拓展 · 编辑交付清单','Further practice · Editorial checklist')
    }
  ];
}
