---
title: "Build a five-case acceptance set for a prompt you use every week"
description: "Save five inputs and expected conditions so each wording change has a repeatable check. Allow varied prose while verifying facts and status."
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "evaluation"}
tags: ["AI Guide", "Evaluation"]
featured: false
draft: false
summaryZh: "保存五个输入及预期条件，让每一次改提示词都有可以复跑的检查。答案措辞可以不同，事实和状态要对得上。"
---

Archive date 2026-11-26. First published here on 2026-12-12.

## Prepare the exercise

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
