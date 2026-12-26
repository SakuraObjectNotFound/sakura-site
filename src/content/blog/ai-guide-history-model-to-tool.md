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

## From predicting text to requesting a tool

The 2017 Transformer paper introduced an architecture built around attention. The 2020 RAG paper used retrieved external material during generation. The 2022 InstructGPT paper studied demonstrations and human feedback for instruction following. MCP, introduced in 2024, supplied a shared protocol for connecting applications to data and tools. These developments address different parts of a system that can coexist today.

## Try it

> Draw four boxes: interpreting the words, policy evidence, answer format and personal balance. The question is “Can I take Friday off?” Place “paid leave requires two days’ notice” and “sample balance: three days” into the appropriate boxes. Write down one fact you still need from the person asking.

## Check the result

Put the policy in the evidence box and source the balance from an authorised lookup. An answer can use conclusion, supporting text and missing facts as its format. Ask which Friday the user means and when they plan to submit the request. Check whether the policy counts business days or calendar days. The organisation’s approval process decides whether leave is granted.

## Sources

- [Attention Is All You Need · 2017-06-12](https://arxiv.org/abs/1706.03762)
- [Training language models to follow instructions with human feedback · 2022-03-04](https://arxiv.org/abs/2203.02155)
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · 2020-05-22](https://arxiv.org/abs/2005.11401)
- [Introducing the Model Context Protocol · 2024-11-25](https://www.anthropic.com/news/model-context-protocol)
- [More guides on this topic](/ai/guides/#history)

## Reflections

One question I like carrying through the history of AI is “Can I take Friday off?” At some point the assistant learns to ask which Friday. The handbook gives two days’ notice and an authorized balance check shows three days left in the example. Approval still needs someone empowered to give it.

## A question to consider

A holiday falls inside the two-day notice period. Would you first ask HR how to count those days or check how much leave you have left?
