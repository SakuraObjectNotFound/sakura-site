---
category: technology
weight: 1
titleEn: "Freehand: The Bitter Lesson Comes to Agent Harnesses"
titleZh: "Freehand：智能体框架中的苦涩教训"
descriptionEn: "Does an agent editing its own history keep the filename that explains a failed test? Start with a missing fixture."
descriptionZh: "让助手自己整理工作记忆，能否留住失败日志里的关键文件名？从一个缺失的样例开始。"
bylineEn: "Zezi Zeng, Yuke Zhao, Muzhao Tian and coauthors · arXiv preprint"
bylineZh: "Zezi Zeng、Yuke Zhao、Muzhao Tian 等 · arXiv 预印本"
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
questionEn: "If an agent decides when to run tests, which check would you still require on every change?"
questionZh: "同一项修改，若助手能自己选择何时跑测试，你会保留哪一条强制执行的检查？"
publicDomain: false
---

## The question behind the paper

A coding agent works through a loop: it receives a task, chooses an action, observes the result, and decides what to do next. Its harness shapes that loop. It can prescribe a workflow, expose tools, limit command time, compress the conversation, and report resource use. Each choice influences the model before it has inspected the task.

The [second version of the Freehand paper](https://arxiv.org/html/2612.02442) asks what happens when more of these decisions return to the model. That question matters because a coding task can change direction after a test fails or a build reveals a hidden dependency. A fixed plan may fit a familiar problem and add friction to an unusual one.

## Three controls in Freehand

Freehand uses a short description of its runtime, a shell interface, and a visible status line. The model chooses how to break down work and when to run a command. It can also edit its conversation record, which gives it a direct way to condense old output on long tasks.

These controls change who manages strategy, action, and working memory. The model decides when a script would help, which output deserves attention, and when earlier context has become noise. That flexibility gives the model more operational responsibility. A sound evaluation should measure task quality alongside cost, runtime, recovery, and the visibility of risky actions.

## Reading the results

The authors compare Freehand with established harnesses across software, science, and computer-use benchmarks. The [revised abstract](https://arxiv.org/abs/2612.02442v2) reports that Freehand outscored the model providers’ own harnesses in all 11 tests with three frontier model families, at lower average cost. With less capable models, the providers’ harnesses won instead. The results support a focused conclusion: harness design changes performance and operating cost, even when the underlying model stays fixed.

The paper's results depend on benchmark tasks, model versions, tool access, timeout rules, pricing, and scoring. A team should reproduce the comparison with its own repository and controls. A benchmark average can identify a promising design; it cannot predict every workflow in production.

## Let a failed test change the route

Give two coding assistants the same small project. A missing local fixture makes the test command fail before the underlying business bug can surface. Hold the model, permissions and time budget fixed. In one run prescribe the steps. In the other let the assistant decide when to inspect the fixture directory.

Log the next three actions after the first failure. Did it look up the filename in the error? Could it restore the fixture from the project instructions? Did it return to the original test command? Check the diff to rule out a pass achieved by removing a test.

I would keep a copy of the context just before the assistant retries the failing test in the second run. An assistant that drops the missing filename while tidying its history may have to rediscover a clue it already had.
