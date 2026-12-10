---
category: technology
weight: 1
titleEn: "Freehand: The Bitter Lesson Comes to Agent Harnesses"
titleZh: "Freehand：智能体框架中的苦涩教训"
descriptionEn: "A December 2026 study of how coding-agent tools, context rules, and cost feedback shape task outcomes."
descriptionZh: "2026 年 12 月的研究，比较编码智能体的工具、上下文规则与成本反馈如何影响任务结果。"
bylineEn: "Microsoft Research authors · arXiv preprint"
bylineZh: "微软研究院作者 · arXiv 预印本"
signalEn: "New research · 1 Dec 2026"
signalZh: "近期研究 · 2026-12-01 发布"
sourceLabelEn: "Read the paper on arXiv"
sourceLabelZh: "阅读 arXiv 论文"
sourceUrl: "https://arxiv.org/html/2612.02442"
sourceDate: "2026-12-01"
readBasisEn: "Full paper and project page; results apply to the tested task sets, models, and harness configurations."
readBasisZh: "依据论文全文与项目页；结果适用于论文测试的任务集、模型和框架配置。"
authorNoteEn: "The paper made me look at an agent harness as a set of decisions about control: which tools the model can call, how it carries context forward, and how it sees the cost of each move. Those choices belong in an evaluation plan alongside the model itself. I would reproduce one representative workflow before generalizing the paper’s averages to a production codebase."
authorNoteZh: "这篇论文让我把智能体框架看成一组控制权设计：模型能调用哪些工具、怎样延续上下文、每一步的成本怎样呈现。这些因素应和模型本身一起进入评估计划。我会先在一个有代表性的工作流上复现，再把论文中的平均结果用于判断生产代码库。"
questionEn: "Which decision in your coding-agent setup should belong to the model, and which should remain a fixed rule?"
questionZh: "在你的编码智能体配置里，哪些决策适合交给模型，哪些适合设为固定规则？"
publicDomain: false
---

## 中文摘要

论文提出 Freehand，让编码智能体通过 shell 使用工具，把记忆保存为可编辑文件，并查看成本反馈。作者在五类任务和三种前沿模型系列上比较框架表现，同时分析专用工具、提示规则与上下文策略。论文报告，Freehand 在所测配置中取得更高的平均任务分数和更低的平均成本；预设框架对不同能力模型的作用也有差异。

## English summary

Freehand gives coding agents a shell, editable files for memory, and feedback about cost. The authors compare harnesses across five task domains and three frontier model families, then study the effects of tools, prompt rules, and context strategies. They report higher average task scores and lower average costs for Freehand in the configurations they tested. Preset harnesses also affect models with different capabilities in different ways.

## 阅读依据

- 选题信号：论文于 2026 年 12 月初发布，讨论编码智能体的工具和运行框架。
- 证据范围：论文摘要、全文实验与微软项目页。
- 需要关注的边界：基准、模型版本、任务成功判定和成本口径都会影响结果。论文网页与项目页对成本变化的汇总数字使用不同口径，引用时应回到对应表格和版本。

## Reading basis

- Selection signal: the paper appeared in early December 2026 and studies the tools and runtime of coding agents.
- Evidence: the abstract, experiments, and Microsoft project page.
- Scope: benchmarks, model versions, success criteria, and cost accounting affect the results. The paper and project page summarize cost changes with different figures, so a quotation should identify the relevant version and calculation.

## English learning

| Expression | 中文意思 | Example |
|---|---|---|
| agent harness | 智能体运行框架 | The harness controls tool access and context. |
| cost feedback | 成本反馈 | The agent receives cost feedback after each step. |
| task domain | 任务领域 | The study covers five task domains. |

