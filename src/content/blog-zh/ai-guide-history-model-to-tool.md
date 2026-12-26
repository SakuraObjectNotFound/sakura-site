---
title: "从 Transformer 到工具调用：同一个请假问题，四种能力"
description: "「周五能请假吗？」一句话从 Transformer 问到工具调用。看看模型什么时候读懂了你，什么时候才查得到假期余额。"
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "history"}
tags: ["AI 教程", "AI 基础"]
featured: false
updatedDate: "2026-12-26"
draft: false
---

## 从词的预测到一次工具调用

2017 年的 Transformer 论文提出以注意力为核心的架构。2020 年的 RAG 工作把检索到的外部材料用于生成。2022 年的 InstructGPT 论文研究示范与人类反馈怎样影响指令遵循。2024 年公布的 MCP 则为应用连接数据和工具提供通用协议。这些工作关注系统里的不同环节，今天可以同时出现。

## 试着这样做

> 画四个格子：文字理解、制度证据、回复格式、个人余额。问题是“我周五能请假吗”。把“带薪假需提前两天申请”和“练习余额 3 天”放到合适的格子，然后写出还要问使用者的一件事。

## 怎样检查结果

先问“你指的是哪一天的周五，准备哪天提交申请？”制度放进证据格，个人余额来自获准的业务查询，回复可按“结论、依据、缺项”组织。还要查清提前两天按工作日还是自然日计算。即使模型把句子读得很顺，一个真实批准动作仍须走公司的审批流程。

## 参考资料

- [Attention Is All You Need · 2017-06-12](https://arxiv.org/abs/1706.03762)
- [Training language models to follow instructions with human feedback · 2022-03-04](https://arxiv.org/abs/2203.02155)
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · 2020-05-22](https://arxiv.org/abs/2005.11401)
- [Introducing the Model Context Protocol · 2024-11-25](https://www.anthropic.com/news/model-context-protocol)
- [同主题教程](/zh/ai/guides/#history)

## 读后有感

拿“周五能请假吗”来填这四个格子，我很容易先盯住余额那格。练习里明明还剩三天，可我连哪一个周五都没问清。手册上那句“提前两天”也得多读一行。至于最后能不能休，还得等审批人点头。

## 思考

周三提交、周五请假，周四恰好是假日。余额还有三天，你得再从手册里找到怎样一句话，才能判断申请有没有交晚？
