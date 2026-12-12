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
updatedDate: 2026-12-12
---

## Comparing 3.12.1 with 3.13.0

Compare the signature of `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` in 3.12.1 and 3.13.0. Start with the arguments your application passes by name.

- New named parameters · `fetch_trace_fields`

## Inspect both wheels

The comparison uses `langfuse-3.12.1-py3-none-any.whl` and `langfuse-3.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-3.12.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-3.13.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 3.12.1 · 2026-01-27](https://pypi.org/project/langfuse/3.12.1/#files) · [PyPI · 3.13.0 · 2026-02-06](https://pypi.org/project/langfuse/3.13.0/#files)

## A regression check for your project

Take a working 3.12.1 call to `run_async` and repeat it on 3.13.0 with the same arguments. Then pass `fetch_trace_fields` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.13.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `fetch_trace_fields` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `run_async` use when you omit `fetch_trace_fields` in 3.13.0? Which observable result would you compare with 3.12.1?
