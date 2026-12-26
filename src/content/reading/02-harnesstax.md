---
category: technology
weight: 2
titleEn: "HarnessTax: How Much Does the Harness Matter for Coding Agents?"
titleZh: "HarnessTax：编码智能体的运行框架有多重要？"
descriptionEn: "Twenty repair tickets and two denominators. A comparison by accepted fixes can reverse the ranking by cost per attempt."
descriptionZh: "二十张修复单，按尝试和验收分别算账。两种算法会让同一对框架交换位置。"
bylineEn: "Melissa Z. Pan, Shuo Yang, Negar Arabzadeh, Wei-Lin Chiang, Ion Stoica, and Matei Zaharia"
bylineZh: "Melissa Z. Pan、Shuo Yang、Negar Arabzadeh、Wei-Lin Chiang、Ion Stoica、Matei Zaharia"
signalEn: "New research · submitted 3 Dec 2026"
signalZh: "近期研究 · 2026-12-03 提交"
sourceLabelEn: "Read the paper on arXiv"
sourceLabelZh: "阅读 arXiv 论文"
sourceUrl: "https://arxiv.org/abs/2612.05657"
sourceDate: "2026-12-03"
readBasisEn: "Paper abstract and public research record; the record describes a systematic study of production harnesses and components."
readBasisZh: "依据论文摘要与公开记录；研究系统比较了生产级框架及其组件。"
authorNoteEn: "I nearly called twenty-four yuan a bargain. Then I counted the eight tickets A had left open. Who gets those? If they land on my desk, the extra six yuan for B starts looking quite reasonable. Funny how my arithmetic improves once I have to roll up my sleeves."
authorNoteZh: "甲只花了二十四块，我差点就替它报了喜。再数数，二十张单子还剩八张，谁接？轮到我接，乙多花的六块钱忽然就挺顺眼。账算到自己得卷袖子那一步，倒比看小数点后两位管用。"
questionEn: "Suppose B fixed all twelve tickets A handled successfully, plus six minor issues. Neither harness managed the two hardest tickets. Would you still put next month’s whole budget behind B?"
questionZh: "假定甲修好的十二张单子，乙也都修好了。乙多修的六张都是小毛病，最费工的两张谁也没拿下。下个月的预算还全给乙吗？"
publicDomain: false
---

## The work around a model call

A coding agent sends more than a user's request to a model. Each turn can also include system instructions, tool descriptions, earlier conversation, and command output. The harness decides which material to send and which actions the model can take. Those choices can add useful capabilities, as well as tokens, latency, and extra steps.

The [HarnessTax study](https://arxiv.org/abs/2612.05657) measures these effects across eight models, three production harnesses, and four benchmarks. The authors compare cost with task success, then vary individual components to isolate their effects. This design helps separate a product's overall behavior from the contribution of one feature.

## Cost and success can move separately

In the tested settings, harness choice often changed cost more than success rate. In one test with Claude Fable 5 on Terminal-Bench 4.0, Claude Code cost about 2.1 times as much as Pi. Success rates showed no statistically detectable difference in that comparison. The paper also reports a Codex subagent configuration that increased cost on Terminal-Bench 2.0 while success remained similar.

These examples describe specific models and test sets. An image-heavy workflow may benefit from a feature that a shell benchmark never uses. A low-cost setup may also shift more review work to developers. Cost per accepted task gives a clearer comparison than cost per model call.

## Where the harness tax accumulates

The study points to repeated system prompts, tool definitions, and growing context as sources of expense. Tool descriptions consume input even when a model never calls those tools. Old logs may be sent again after their immediate value has passed. Parallel agents add calls and context; they can shorten a task when its parts divide cleanly.

Teams can measure input and output tokens per task, repeated context, tool-call count, retries, wall-clock time, and accepted completion. A component-level experiment can then show whether an added tool or subagent changes results enough to justify its cost.

## Charge the failed runs to the experiment

Imagine a trial with twenty comparable repair tickets and one attempt per ticket for each harness. Harness A costs ¥24 and passes twelve tickets. Harness B costs ¥30 and passes eighteen. These are example figures.

Per attempt, A costs ¥1.20 against B’s ¥1.50. Divide by accepted repairs and the order reverses. A costs ¥2 per accepted ticket and B about ¥1.67. Keep the expense of failed runs in both numerators.

Now take a ticket that only B solved and locate the first difference between the traces. If B caught an omission by running an extra test, itemise the cost of that tool output before deciding which parts of the prompt to trim.
