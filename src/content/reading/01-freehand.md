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
authorNoteEn: "Give me a screenful of red text to condense and I’ll probably write “test data missing.” Sounds useful. Which file? Ah. I cut the path because it was so long. Give the agent a say in what it keeps and I’d like to see which of us kicks that habit first."
authorNoteZh: "要是让我给一屏红字写摘要，我十有八九会写“缺少测试数据”。看着挺像那么回事。再问我缺哪个文件呢？得，刚才嫌它太长，把路径删了。我倒想看看，允许助手自己收拾记忆以后，这个毛病咱俩谁先改掉。"
questionEn: "There’s room for either the original failure log or the full diff of the latest edit. Which would you carry into the next round?"
questionZh: "上下文只够留一份，第一次失败的原始输出和最近一次改动的完整差异，你会把哪份交给下一轮？"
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
