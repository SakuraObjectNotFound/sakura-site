---
title: "Downloads, rankings and productivity under six different lenses"
description: "Separate popularity, benchmark performance and delivery outcomes before a team chooses a model."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "Hugging Face", "Stanford HAI", "AI Research", "Anthropic"]
draft: false
summaryZh: "把流行程度、任务分数和真实交付分开，给团队选型保留可比较的数据。"
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://arxiv.org/abs/2609.11115v1", "publisher": "arXiv"}
---

Take a tool with ten thousand downloads and fifty internal testers. Twenty people deliver sixty drafts and forty-five pass review. Forty percent of testers delivered something. Seventy-five percent of drafts passed. Neither figure measures minutes saved. Write down the decision before selecting a denominator.

Section dates refer to the 2026 announcement or paper version. The exercises are our own proposals for testing the ideas on specific tasks.

<span id="case-ai-desk-open-model-downloads"></span>

## 08-14 · Reading model download counts in Hugging Face’s summer report

Hugging Face published a summer report covering developments from January to August. It tracks model and dataset repositories on the Hub and the concentration of downloads among a small share of repositories. [Hugging Face · 2026-08-14](https://huggingface.co/blog/state-of-open-models-summer-2026)

**Choose a support model**

A team choosing a model for Chinese support queries might use download counts to find candidates. Once shortlisted, inspect the model cards, licences and hardware requirements and run the same anonymised questions through each. Visibility belongs in discovery. Correct answers belong in the acceptance record.

<span id="case-ai-desk-reading-ai-index"></span>

## 04-13 · Reading Stanford’s AI Index one measure at a time

Stanford HAI published its account of the 2026 AI Index, covering capability, transparency, environmental costs and who benefits. A team considering adoption can turn those headings into separate questions. [Stanford HAI · 2026-04-13](https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report)

**Read one chart again**

Choose one chart for a team briefing. Write its year, denominator and unit alongside it. The share of organisations adopting a tool, the frequency of employee use and a model’s test accuracy answer different questions. Add one measure your team still needs to collect, such as the number of reports that passed review last week.

<span id="case-ai-research-2609-11115"></span>

## 09-10 · Using Benchmark Radar to trace a score to its test setup

Benchmark Radar collects evaluation records. At 80% on five and five hundred questions, correcting one mistake moves the scores by 20 and 0.2 percentage points respectively.

**Find the denominator behind a score**

For an 80% score, start by locating the question count. Sixteen correct answers out of twenty and 160 out of 200 produce the same percentage. Reclassify one correct answer as wrong in each set. The smaller set drops to 75%, the larger one to 79.5%.

Follow the citation to the dataset version, sampling method and retry count before putting two scores in the same comparison table. Leave gaps visible where the report omits a setting.

[Benchmark Radar: A Living Database and Search Engine for AI Benchmarks and Evaluation · arXiv v1 · 2026-09-10](https://arxiv.org/abs/2609.11115v1)

<span id="case-ai-desk-scoring-the-outcome"></span>

## 01-09 · Which part of an agent run should earn the score?

Anthropic published a guide to evaluating agents that distinguishes a task, an individual trial and the grader. For an assistant that uses tools, the resulting state of the work can be graded directly. [Anthropic · 2026-01-09](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

**Look up a repair ticket**

A colleague asks an assistant to record a repair. The assistant replies that the job is logged, but the test register contains zero tickets. A grader looking at the wording could pass the reply. Reading the register catches the omission. Repeating the request gives you a way to distinguish a dependable outcome from a lucky run.

<span id="case-ai-research-2608-24979"></span>

## 08-25 · FrontierChallenge scores what a research workflow delivers

FrontierChallenge examines research tasks. Ask a second reader to reproduce a result from an empty directory to find dependencies a screenshot conceals.

**Hand the result to a colleague**

Suppose a report gives a completion rate of 92%. Hand a colleague the raw table, filters, calculation script and chart. Ask them to reproduce the number in an empty directory.

Then add a duplicate row. With the deduplication key documented, the colleague should be able to predict whether the rate will change. That small edit tests whether the method travels with the result.

[FrontierChallenge: Evaluating Scientific Workflow Completion · arXiv v1 · 2026-08-25](https://arxiv.org/abs/2608.24979v1)

<span id="case-ai-desk-agents-work-study"></span>

## 06-25 · What a company’s own agent-usage report can tell another team

OpenAI described internal use of Codex across departments including legal and recruiting. Its usage data offers a case study of delegated work inside one organisation. [OpenAI · 2026-06-25](https://openai.com/index/how-agents-are-transforming-work/)

**Time five updates**

Take a weekly task such as turning five project updates into an agenda. Time preparation, waiting, review and rework separately. Record which decisions still belong to the owner. If usage subsequently rises, the team can tell whether delivery also arrived earlier.

## Reflection

Ten thousand downloads would look splendid on a poster. For the next funding decision I would ask what each of the 45 accepted drafts cost, including the work on the other 15. I have yet to see a line on a price list that says “Never mind those attempts.”

## A question to consider

An assignment fails on the first try and passes after five retries. How many attempts go on your cost sheet, and how many deliveries on your progress sheet?
