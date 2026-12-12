---
title: "langfuse 3.13.0 · BatchEvaluationRunner.run_async adds the named parameter fetch_trace_fields"
description: "Comparing the 3.12.1 and 3.13.0 Python distributions reveals a change to BatchEvaluationRunner.run_async. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/langfuse/3.13.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langfuse 的 3.12.1 和 3.13.0 两份 Python 发行文件，BatchEvaluationRunner.run_async 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` shows the following differences.

- New named parameters · `fetch_trace_fields`

## How to check the evidence

The comparison uses `langfuse-3.12.1-py3-none-any.whl` and `langfuse-3.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-3.12.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-3.13.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 3.12.1 · 2026-01-27](https://pypi.org/project/langfuse/3.12.1/#files) · [PyPI · 3.13.0 · 2026-02-06](https://pypi.org/project/langfuse/3.13.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `fetch_trace_fields` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
