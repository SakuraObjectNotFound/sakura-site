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
authorNoteEn: "Twenty-four yuan or thirty? Easy. Hang on. Who’s taking the eight tickets A left open? Oh, I am? Could I have those six yuan back for a minute? I’d like another word with B."
authorNoteZh: "二十四块对三十块，这还用比？等一下，甲剩的八张单子归谁？归我啊。劳驾，把刚才省下来的六块钱拿回来，我想跟乙再谈谈。"
questionEn: "B fixes the same twelve tickets as A. Neither fixes the two toughest ones. For six yuan more, B also takes care of six small jobs. I’ve got a stopwatch. What should I time to see if those six yuan were well spent?"
questionZh: "甲修好的十二张单子，乙也修好了。最费工的那两张，谁也没修好。乙多花六块，替我收拾了另外六个小毛病。想知道这钱花得值不值，拿个秒表来，该掐哪一段？"
publicDomain: false
---

## Two bills, 24 yuan and 30 yuan. Which is cheaper?

Give two coding assistants the same twenty tickets of similar difficulty. Each gets one attempt per ticket and can ask a model to edit code and run tests. Cover the last row of this made-up example.

| Measure | A | B |
| --- | ---: | ---: |
| Total cost | ¥24 | ¥30 |
| Cost per attempt | 24 ÷ 20 = ¥1.20 | 30 ÷ 20 = ¥1.50 |
| Accepted fixes | 12 | 18 |
| Cost per accepted fix | 24 ÷ 12 = ¥2 | 30 ÷ 18 ≈ ¥1.67 |

Uncover the last row. Nobody refunded a cent for the failed attempts. Dividing the same bills by the number of accepted fixes puts B ahead.

## The work around a model call

Who sends the previous error back to the model? Who decides whether a test can run next? The software making these decisions is the harness. It assembles a request from instructions, tool descriptions, earlier turns and command output. The model processes text in pieces called tokens. Send an old log on every turn and its tokens become input on every turn.

The [HarnessTax study](https://arxiv.org/abs/2612.05657) measures these effects across eight models, three production harnesses, and four benchmarks. The authors compare cost with task success, then vary individual components to isolate their effects. This design helps separate a product's overall behavior from the contribution of one feature.

## Cost and success can move separately

In the tested settings, harness choice often changed cost more than success rate. In one test with Claude Fable 5 on Terminal-Bench 4.0, Claude Code cost about 2.1 times as much as Pi. Success rates showed no statistically detectable difference in that comparison. The paper also reports a Codex subagent configuration that increased cost on Terminal-Bench 2.0 while success remained similar.

These examples describe specific models and test sets. An image-heavy workflow may benefit from a feature that a shell benchmark never uses. A low-cost setup may also shift more review work to developers. Cost per accepted task gives a clearer comparison than cost per model call.

## Where the harness tax accumulates

The study points to repeated system prompts, tool definitions, and growing context as sources of expense. Tool descriptions consume input even when a model never calls those tools. Old logs may be sent again after their immediate value has passed. Parallel agents add calls and context; they can shorten a task when its parts divide cleanly.

Return to the twenty tickets. For each one, keep a breakdown of input and output tokens, repeated material, tool calls, retries, elapsed time and the acceptance result.

Now take a ticket that only B solved and locate the first difference between the traces. If B caught an omission by running an extra test, itemise the cost of that tool output before deciding which parts of the prompt to trim.
