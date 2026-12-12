---
title: "haystack-ai 3.0.0 · logging.configure_logging adds the named parameter logger_name"
description: "Comparing the 2.31.0 and 3.0.0 Python distributions reveals a change to logging.configure_logging. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/haystack-ai/3.0.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.31.0 和 3.0.0 两份 Python 发行文件，logging.configure_logging 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `haystack.logging.configure_logging` shows the following differences.

- New named parameters · `logger_name`, `propagate`, `configure_structlog`

## How to check the evidence

The comparison uses `haystack_ai-2.31.0-py3-none-any.whl` and `haystack_ai-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.0-py3-none-any.whl" "haystack.logging.configure_logging"
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.logging.configure_logging"
```

[PyPI · 2.31.0 · 2026-07-08](https://pypi.org/project/haystack-ai/2.31.0/#files) · [PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `logger_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
