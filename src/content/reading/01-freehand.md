---
category: technology
weight: 1
titleEn: "Freehand: The Bitter Lesson Comes to Agent Harnesses"
titleZh: "Freehand：智能体框架中的苦涩教训"
descriptionEn: "Does a coding agent need another manual? Freehand puts tools, context rules and the bill on the same desk."
descriptionZh: "给编码智能体多塞一份说明书，它就更会写代码吗？Freehand 把工具、上下文和账单一起摊开。"
bylineEn: "Microsoft Research authors · arXiv preprint"
bylineZh: "微软研究院作者 · arXiv 预印本"
signalEn: "Revised research · 9 Dec 2026"
signalZh: "近期研究 · 2026-12-09 修订"
sourceLabelEn: "Read the paper on arXiv"
sourceLabelZh: "阅读 arXiv 论文"
sourceUrl: "https://arxiv.org/html/2612.02442"
sourceDate: "1 Dec 2026 · rev. 9 Dec 2026"
readBasisEn: "Version 2 of the full paper; results apply to the task sets, models, and harness configurations tested by the authors."
readBasisZh: "依据论文第二版；结果适用于作者测试的任务集、模型和框架配置。"
authorNoteEn: "The paper made me look at an agent harness as a set of decisions about control: which tools the model can call, how it carries context forward, and how it sees the cost of each move. Those choices belong in an evaluation plan alongside the model itself. I would reproduce one representative workflow before generalizing the paper’s averages to a production codebase."
authorNoteZh: "这篇论文让我把智能体框架看成一组控制权设计：模型能调用哪些工具、怎样延续上下文、每一步的成本怎样呈现。这些因素应和模型本身一起进入评估计划。我会先在一个有代表性的工作流上复现，再把论文中的平均结果用于判断生产代码库。"
questionEn: "Which decision in your coding-agent setup should belong to the model, and which should remain a fixed rule?"
questionZh: "在你的编码智能体配置里，哪些决策适合交给模型，哪些适合设为固定规则？"
publicDomain: false
---

## The question behind the paper

A coding agent works through a loop: it receives a task, chooses an action, observes the result, and decides what to do next. Its harness shapes that loop. It can prescribe a workflow, expose tools, limit command time, compress the conversation, and report resource use. Each choice influences the model before it has inspected the task.

The [second version of the Freehand paper](https://arxiv.org/html/2612.02442) asks what happens when more of these decisions return to the model. That question matters because a coding task can change direction after a test fails or a build reveals a hidden dependency. A fixed plan may fit a familiar problem and add friction to an unusual one.

## Three controls in Freehand

Freehand uses a short description of its runtime, a shell interface, and a visible status line. The model chooses how to break down work and when to run a command. It can also edit its conversation record, which gives it a direct way to condense old output on long tasks.

These controls change who manages strategy, action, and working memory. The model decides when a script would help, which output deserves attention, and when earlier context has become noise. That flexibility gives the model more operational responsibility. A sound evaluation should measure task quality alongside cost, runtime, recovery, and the visibility of risky actions.

## Reading the results

The authors compare Freehand with established harnesses across software, science, and computer-use benchmarks. Their December revision reports higher scores and lower per-task costs for Freehand across the evaluated settings. The results support a focused conclusion: harness design changes performance and operating cost, even when the underlying model stays fixed.

The paper's results depend on benchmark tasks, model versions, tool access, timeout rules, pricing, and scoring. A team should reproduce the comparison with its own repository and controls. A benchmark average can identify a promising design; it cannot predict every workflow in production.

## A practical evaluation

Choose one workflow that matters to the team, then record a baseline with the current agent. Keep the model, task set, and verification steps fixed. Change one harness choice at a time: tool inventory, context handling, or progress feedback. Track completed tasks, review corrections, time, token cost, and unsafe actions.

The useful result may be a division of responsibility. Stable safety boundaries can remain explicit. The model can choose a route within those boundaries. This makes the design question concrete: which decisions need a rule, and which decisions benefit from task-specific judgment?
