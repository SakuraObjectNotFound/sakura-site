---
title: "deepeval 3.8.3 · context.update_current_trace adds the named parameter test_case_id"
description: "Comparing the 3.8.2 and 3.8.3 Python distributions reveals a change to context.update_current_trace. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/deepeval/3.8.3/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.8.2 和 3.8.3 两份 Python 发行文件，context.update_current_trace 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `deepeval.tracing.context.update_current_trace` shows the following differences.

- New named parameters · `test_case_id`

## How to check the evidence

The comparison uses `deepeval-3.8.2-py3-none-any.whl` and `deepeval-3.8.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-3.8.2-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
python inspect_ai_wheel.py "deepeval-3.8.3-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
```

[PyPI · 3.8.2 · 2026-01-29](https://pypi.org/project/deepeval/3.8.2/#files) · [PyPI · 3.8.3 · 2026-01-31](https://pypi.org/project/deepeval/3.8.3/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `test_case_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
