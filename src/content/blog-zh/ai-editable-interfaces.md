---
title: "AI 做出的表格和小应用，交给下一位同事还能用吗"
description: "从可改的公式到可恢复的交互状态，给生成界面设计第二次使用测试。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI 资讯", "OpenAI", "Google", "AI Research", "AI News"]
draft: false
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/", "publisher": "Google"}
---
让 AI 做一张按部门汇总支出的图表。第一版里只有两笔支出，图上合计 100 元。接手的人问了句“我们刚退了一笔，在哪儿填？”这时才看得出交付给他的是一张图，还是一张能继续记账的表。

给接手的人一张小账单。记录 E1 是设计部支出 80 元，E2 是运营部支出 20 元。支出记正，退款记负。只让他做三件事。

1. 录入设计部的退款 R1，金额 −15 元。设计部应剩 65 元，合计 85 元。
2. 把设计部改名为视觉部。约定历史账目也跟着改名。原来的 80 和 −15 应在同一组，旧部门不再单列。
3. 保存并刷新。清掉全部筛选后仍有三笔，R1 只出现一次，合计还是 85 元。

这张账单和下面的练习由本站设计。小标题里的日期对应 2026 年的产品公告与论文，实际能打开哪些功能，还要看自己的账号。

<span id="case-ai-desk-excel-beta-formulas"></span>

## 03-05 · ChatGPT for Excel 开始测试，工作簿里的公式也需要验收

OpenAI 公布 ChatGPT for Excel 测试版，支持直接在工作簿中创建、修改和分析表格。对维护报表的人来说，变化在于建议可以落到实际单元格上。 [OpenAI · 2026-03-05](https://openai.com/index/chatgpt-for-excel/)

**把第二项数量从 3 改成 4**

复制一份练习表。A 列填单价 10、20，B 列填数量 2、3。请助手算总金额，先用纸笔对一遍，10 × 2 + 20 × 3 = 80。把第二行的 3 改成 4，合计应当多一件的价钱，变成 100。若还显示 80，点开合计格，看看里面是写死的 80，还是一条引用了数量格的公式。

<span id="case-ai-desk-sheets-canvas"></span>

## 08-13 · Google Sheets 推出可交互的 Canvas，原表仍是核对起点

Google 公布 Sheets canvas，使用者可以描述想要的界面，从表中数据生成交互应用。公告列出了当时的英文及账户范围，适用资格以各自账户为准。 [Google · 2026-08-13](https://blog.google/products-and-platforms/products/workspace/sheets-canvas-for-google-sheets-spreadsheets/)

**两位同名来宾**

给活动做座位表时，先在测试表放入两位同名来宾，另给各自不同的报名编号。拖动其中一人到另一桌，再回到原表，按编号检查两条记录。用姓名当唯一标识的界面，很容易在同名时改错行。

<span id="case-ai-desk-business-agent-minis"></span>

## 12-09 · Google 展示面向团队的 minis，重复工作如何交接

Google 在扩展企业版 Gemini agent 时预览了称作 minis 的专用助手，列举入职流程、每周销售进展和发布准备等任务。公告区分了个人使用与团队协作的场景。 [Google · 2026-12-09](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)

**重放上周的周报**

每周进展汇报是个容易看清边界的例子。先选一份获准共享的状态表，写明谁维护、何时截止、谁审核初稿。测试时故意留一项状态为空，观察助手能否把它留给负责人确认。一个固定的复核人能决定这份报告何时值得交给全组。

<span id="case-ai-desk-playground-game-prototype"></span>

## 10-07 · Google 发布 Playground 实验平台，用游戏规则检验提示词

Google 推出实验性平台 Playground，使用者可以用文字描述创建游戏、试玩和分享。一个小型计分游戏适合观察文字要求怎样变成可操作的行为。 [Google · 2026-10-07](https://blog.google/innovation-and-ai/technology/ai/playground-experimental-gaming-platform/)

**蓝、灰、蓝之后**

试着把需求写成三条：“点蓝块加一分，点灰块不计分，达到 30 分就结束这一局。”试玩时依次点蓝、灰、蓝，核对分数是否为 1、1、2。继续点蓝块，直到分数从 29 变成 30，这一局就该结束了。再点一次蓝块，核对这次额外点击前后的分数是否都停在 30。

<span id="case-ai-research-2602-09856"></span>

## 02-10 · Code2World 把下一屏写成可渲染的代码

Code2World 用可渲染的代码表示界面变化。把弹窗的外观和它截住下一次点击的能力分别打分，截图只能回答前一个问题。

**把按钮上的两个字换成长句**

做一张订单页，点“退货”后弹出确认框。先对照预测画面检查订单号和按钮，再把按钮文案换成“确认退回这两件商品”。

用同一段预测代码分别显示 360 像素和 1024 像素宽的页面。看按钮能否完整显示长句，弹窗有没有挡住总价。若页面能交互，在测试页上点一下弹窗外原订单的按钮，检查背后的订单有没有跟着动。最后把两件商品改成一件。如果按钮还写着“两件”，就回去查按钮文案从哪里取数。

[Code2World: A GUI World Model via Renderable Code Generation · arXiv v1 · 2026-02-10](https://arxiv.org/abs/2602.09856v1)

## 读后有感

视觉部多了 15 元，运营部少了 15 元。一加，正好 85。我差点就替这张表签了字。幸亏运营部那 20 元从头到尾没叫人动过。真要我去跟他们解释，总不能说，你们少的那笔，隔壁替你们留着呢。

## 思考

刷新后，原表里的 R1 仍是视觉部退款 15 元，图表却显示视觉部 80、运营部 5。把部门名改回设计部再刷新一次，哪两处值得并排看？
