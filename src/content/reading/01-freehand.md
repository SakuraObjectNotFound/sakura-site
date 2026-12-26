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
authorNoteEn: "Give me a screenful of red text to condense and I’ll probably write “test data missing.” Perfectly clear. Then it’s my turn to fix it. Hands on the keyboard, I have one question. Which file? I remember cutting that path myself because it took up so much room."
authorNoteZh: "给一屏红字写摘要，我十有八九会写“缺少测试数据”。挺明白的。轮到我接着修，手都搭上键盘了，缺哪个文件来着？刚才嫌那条路径占地方，亲手把它删了。"
questionEn: "The next agent can inspect the code changes but can’t reproduce the original failure. You can pass on just two lines of the log. Besides the missing path, what earns the other line?"
questionZh: "下一轮能看代码改动，却重跑不了第一次失败。原始日志只准带走两行，除了缺失文件的路径，另一行你留什么？"
publicDomain: false
---
## The question behind the paper

Two coding agents get the same bug report. Their first test runs both stop at a missing fixture, a sample file the test needs. Agent A runs the test again. Agent B looks up the setup instructions, prepares the fixture and reruns the original test. At last the bug you wanted fixed shows up.

Before scoring the models, check who chose that first retry. Perhaps A’s software automatically retries a failed command once. The program around a model that governs what it can do and what it gets to see is called a harness.

## Three controls in Freehand

The [second version of the Freehand paper](https://arxiv.org/html/2612.02442) gives the model a say in more of those decisions. It gets brief operating instructions, a shell for inspecting files and running commands, and a view of its current status. It can also edit its conversation history. Over a long job it has to decide which screens of output to discard and which lines to keep.

Suppose the only record of our first run now reads “tests failed.” The next round has lost the name of the file to look for. The freedom to edit a record comes with the job of deciding what matters in it.

## Reading the results

Across benchmarks in software, science and computer use, the [revised abstract](https://arxiv.org/abs/2612.02442v2) reports that Freehand beat the model providers’ harnesses in all 11 comparisons involving three frontier model families, at lower average cost. With less capable models, the providers’ harnesses came out ahead. Look for the kind of model your team actually uses before choosing a harness.

## Let a failed test change the route

The opening example is a thought experiment. To try it in your own project, start both runs with identical files and hold model version, permissions and time budget fixed. Give one run a prescribed sequence and let the agent in the other decide when to inspect the fixtures. Record the first three actions after each failure and compare what the model can still read before it retries.

Find the missing filename and check that both agents restored the same fixture. Then read the line in the test that compares the result with what you expect. Suppose the amount should be 12 and the program returns 11. That check is an assertion. Restoring the file lets you see the discrepancy at last. If the agent changes the expected amount to 11 too, every test may turn green. Is the ticket ready to close?
