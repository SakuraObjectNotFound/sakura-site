---
title: "trulens-core 2.5.3 · trace_compression.compress_trace_for_feedback adds the named parameter preserve_plan"
description: "Comparing the 2.5.2 and 2.5.3 Python distributions reveals a change to trace_compression.compress_trace_for_feedback. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/trulens-core/2.5.3/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 trulens-core 的 2.5.2 和 2.5.3 两份 Python 发行文件，trace_compression.compress_trace_for_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `trulens.core.utils.trace_compression.compress_trace_for_feedback` shows the following differences.

- New named parameters · `preserve_plan`, `target_token_limit`

## How to check the evidence

The comparison uses `trulens_core-2.5.2-py3-none-any.whl` and `trulens_core-2.5.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.5.2-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
python inspect_ai_wheel.py "trulens_core-2.5.3-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
```

[PyPI · 2.5.2 · 2025-12-11](https://pypi.org/project/trulens-core/2.5.2/#files) · [PyPI · 2.5.3 · 2026-01-15](https://pypi.org/project/trulens-core/2.5.3/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `preserve_plan` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
