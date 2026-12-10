---
category: technology
weight: 2
titleEn: "HarnessTax: How Much Does the Harness Matter for Coding Agents?"
titleZh: "HarnessTax：编码智能体的运行框架有多重要？"
descriptionEn: "A December 2026 study that measures how production coding-agent harnesses and their components affect cost and success."
descriptionZh: "2026 年 12 月发布的研究，测量生产级编码智能体框架及其组件对成本和成功率的影响。"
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
authorNoteEn: "The useful question here is the size of the harness tax: how much time, money, and reliability change when a model works inside a particular system. I like that the study separates the full harness from individual components. That gives engineering teams a route to test their own tool loop, context handling, and recovery behavior one piece at a time."
authorNoteZh: "这项研究提出一个实用问题：运行框架会带来多少时间、费用和可靠性变化？我关注到它把完整框架与单个组件分开研究。工程团队可以据此逐项评估自己的工具循环、上下文管理和失败恢复方式。"
questionEn: "If you removed one layer from your coding-agent setup, which result would you measure first: cost, completion rate, or recovery time?"
questionZh: "如果从你的编码智能体配置中移除一个环节，你会先测量成本、完成率还是恢复时间？"
publicDomain: false
---

## The work around a model call

A coding agent sends more than a user's request to a model. Each turn can also include system instructions, tool descriptions, earlier conversation, and command output. The harness decides which material to send and which actions the model can take. Those choices can add useful capabilities, as well as tokens, latency, and extra steps.

The [HarnessTax study](https://arxiv.org/abs/2612.05657) measures these effects across eight models, three production harnesses, and four benchmarks. The authors compare cost with task success, then vary individual components to isolate their effects. This design helps separate a product's overall behavior from the contribution of one feature.

## Cost and success can move separately

In the tested settings, harness choice often changed cost more than success rate. One example compares Claude Code with Pi on Terminal-Bench 4.0: Claude Code used about 2.1 times the cost. Success rates showed no statistically detectable difference in that comparison. The paper also reports a Codex subagent configuration that increased cost on Terminal-Bench 2.0 while success remained similar.

These examples describe specific models and test sets. An image-heavy workflow may benefit from a feature that a shell benchmark never uses. A low-cost setup may also shift more review work to developers. Cost per accepted task gives a clearer comparison than cost per model call.

## Where the harness tax accumulates

The study points to repeated system prompts, tool definitions, and growing context as sources of expense. Tool descriptions consume input even when a model never calls those tools. Old logs may be sent again after their immediate value has passed. Parallel agents add calls and context; they can shorten a task when its parts divide cleanly.

Teams can measure input and output tokens per task, repeated context, tool-call count, retries, wall-clock time, and accepted completion. A component-level experiment can then show whether an added tool or subagent changes results enough to justify its cost.

## Reproducing the comparison

Use a fixed task set and a common verifier. Record the model version, reasoning setting, harness release, tool permissions, and pricing. Run repeated trials to capture variation. Report success and cost together, then inspect cases where the harness changed what the model could do.

This turns “Which agent is best?” into a question a team can answer for its own work. A small tool set may suit short maintenance tasks. A richer setup may help with visual input, delegation, or long experiments. Measure the configuration against the work the team runs.
