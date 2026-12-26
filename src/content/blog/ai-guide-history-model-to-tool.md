---
title: "From Transformers to tool use, through one leave request"
description: "“Can I take Friday off?” follows four milestones from Transformers to tools. When can the model understand you, and when can it check your leave?"
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "history"}
tags: ["AI Guide", "AI foundations"]
featured: false
updatedDate: "2026-12-26"
draft: false
summaryZh: "「周五能请假吗？」一句话从 Transformer 问到工具调用。看看模型什么时候读懂了你，什么时候才查得到假期余额。"
---
“Can I take Friday off as paid leave?”

Suppose the assistant replies, “Yes, you have three days left.” Separate those two claims. Who looked up the three days? Who approved Friday off? With only the opening question in view, the assistant has no evidence for either one.

Try this on paper with a calendar, two pages from a fictional handbook and a simulated lookup. Cover the materials below. Each time you uncover one, revise the answer.

## Put Friday on the calendar

Today is Wednesday. The speaker adds, “I mean the day after tomorrow. I’ll apply today.” Now you know the date, how much time they want off and when they plan to apply. The calendar has one more detail in small print. Thursday is a holiday.

The 2017 Transformer paper introduced an architecture built around attention. Here’s a small reading problem to keep in mind. Which earlier words do you need to connect to “the day after tomorrow” to work out the date? Resolving that reference still leaves the company handbook and the employee’s account out of view.

## Turn the pages one at a time

The 2020 RAG paper used retrieved material during generation. You get to pick the evidence. Is Wednesday too late to apply?

- Page 4 says, “Apply for paid leave at least two days in advance.”
- Page 9 says, “Count backwards in working days, skipping holidays. Exclude the day of leave. Applications are due by the second working day before it.”

Page 4 alone lets you quote “two days.” It leaves the counting rule open. Add page 9 and count backwards from Friday. Skip the holiday on Thursday. Wednesday is the first working day and Tuesday is the second. Under these practice rules the deadline was Tuesday, so Wednesday is late. Assume Tuesday and Wednesday are both working days.

Erase the holiday and count again. Thursday now counts as day one and Wednesday makes the deadline. Which square on the calendar changed the answer?

## Your colleague wants a three-line reply

The 2022 InstructGPT paper studied how demonstrations and human feedback affect instruction following. Try giving the assistant this writing instruction.

> Use one line each for the conclusion, the evidence and what’s missing. Cite handbook pages. Leave personal details open until you can look them up.

Put Thursday’s holiday back. Compare your draft with this one.

> **Conclusion**　The usual deadline for taking this Friday off has passed.
>
> **Evidence**　Pages 4 and 9 require two working days’ notice. Thursday is a holiday, so the deadline was Tuesday.
>
> **Missing**　We haven’t checked your balance. Neither page says whether late applications are possible.

## A lookup returns three days. Which line changes?

MCP, introduced in 2024, supplies a common protocol for connecting applications to data and tools. In this exercise the tool can only read a leave balance. The service has checked that this employee can see their own account. Put the simulated result next to your draft. It reads “Paid leave available, 3 days.”

The last line can now say, “You have three days left. We still need to check whether you can apply late.” The deadline in line one stands. The lookup contains no application or approval. Taking the day off still requires the company’s leave process.

Cover the four dates in the history and trace each part of the reply backwards. Friday came from the conversation, Tuesday from the handbook and calendar, the three lines from a writing instruction, and the three days from an authorised lookup. Circle any claim you can’t trace.

## Sources

- [Attention Is All You Need · 2017-06-12](https://arxiv.org/abs/1706.03762)
- [Training language models to follow instructions with human feedback · 2022-03-04](https://arxiv.org/abs/2203.02155)
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · 2020-05-22](https://arxiv.org/abs/2005.11401)
- [Introducing the Model Context Protocol · 2024-11-25](https://www.anthropic.com/news/model-context-protocol)
- [More guides on this topic](/ai/guides/#history)

## Reflections

When I see “three days left,” the word I most want to cross out is “Yes.” That slip of paper arrived last and looks wonderfully official. I can turn it over as many times as I like. It doesn’t even mention Friday.

## A question to consider

Suppose the balance lookup times out. Your colleague still needs to know whether there’s time to apply today. Which sentence of your draft can you keep, and how would you rewrite the last line?
