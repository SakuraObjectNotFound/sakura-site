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
updatedDate: 2026-12-12
---

## Comparing 2.31.0 with 3.0.0

Compare the signature of `haystack.logging.configure_logging` in 2.31.0 and 3.0.0. Start with the arguments your application passes by name.

- New named parameters · `logger_name`, `propagate`, `configure_structlog`

## Inspect both wheels

The comparison uses `haystack_ai-2.31.0-py3-none-any.whl` and `haystack_ai-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.0-py3-none-any.whl" "haystack.logging.configure_logging"
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.logging.configure_logging"
```

[PyPI · 2.31.0 · 2026-07-08](https://pypi.org/project/haystack-ai/2.31.0/#files) · [PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files)

## A regression check for your project

Take a working 2.31.0 call to `configure_logging` and repeat it on 3.0.0 with the same arguments. Then pass `logger_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `logger_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `configure_logging` use when you omit `logger_name` in 3.0.0? Which observable result would you compare with 2.31.0?
