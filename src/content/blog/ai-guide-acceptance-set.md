---
title: "Build a five-case acceptance set for a prompt you use every week"
description: "Give your prompt a five-question pop quiz. Keep the inputs and acceptance criteria so the next edit has to earn its grade too."
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "evaluation"}
tags: ["AI Guide", "Evaluation"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "别让提示词只会做那道背熟的例题。存下五个输入和验收条件，以后每改一次都能来场小测。"
---

## Who owns the task in each of four handovers?

The task is extracting ownership. Prepare A: Mei handles proofing; B: owner undecided; C: Zhao replaces Mei; D: Chen suggests Zhao, pending approval; E: A handles diagrams and B handles proofing. Write the key first: Mei, undecided, Zhao, unapproved proposal, and two distinct assignments.

## Try it

> Extract the task, current owner, status and supporting words for each note. Treat a suggestion as a proposal until approved. Keep separate rows for distinct tasks. Compare each result with the key and record the first difference for failures.

## Check the result

Run both prompt versions on all five cases before comparing them. If D improves while E collapses into one row, record the regression. Add a real miss to the working set and retain fresh material for the next review. Familiarity with these five cases says little about a new one.

## Sources

- [Anthropic · Agent evaluations · 2026-01-09](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [More guides on this topic](/ai/guides/#evaluation)

## Reflections

A useful test can be a single sentence because it asks one precise question: was the proposal approved?

## A question to consider

Which mistake would be most likely to return if you removed one test today?
