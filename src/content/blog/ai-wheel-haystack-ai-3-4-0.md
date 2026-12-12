---
title: "haystack-ai 3.4.0 · logging.patch_log_method_to_kwargs_only adds the named parameter default_exc_info"
description: "Comparing the 3.3.0 and 3.4.0 Python distributions reveals a change to logging.patch_log_method_to_kwargs_only. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/haystack-ai/3.4.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 3.3.0 和 3.4.0 两份 Python 发行文件，logging.patch_log_method_to_kwargs_only 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `haystack.logging.patch_log_method_to_kwargs_only` shows the following differences.

- New named parameters · `default_exc_info`

## How to check the evidence

The comparison uses `haystack_ai-3.3.0-py3-none-any.whl` and `haystack_ai-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-3.3.0-py3-none-any.whl" "haystack.logging.patch_log_method_to_kwargs_only"
python inspect_ai_wheel.py "haystack_ai-3.4.0-py3-none-any.whl" "haystack.logging.patch_log_method_to_kwargs_only"
```

[PyPI · 3.3.0 · 2026-10-01](https://pypi.org/project/haystack-ai/3.3.0/#files) · [PyPI · 3.4.0 · 2026-10-15](https://pypi.org/project/haystack-ai/3.4.0/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `default_exc_info` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
