---
title: "unstructured-client 0.44.1 · retries.retry_with_backoff adds the named parameter min_attempts"
description: "Comparing the 0.44.0 and 0.44.1 Python distributions reveals a change to retries.retry_with_backoff. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/unstructured-client/0.44.1/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 unstructured-client 的 0.44.0 和 0.44.1 两份 Python 发行文件，retries.retry_with_backoff 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.44.0 with 0.44.1

Compare the signature of `unstructured_client.utils.retries.retry_with_backoff` in 0.44.0 and 0.44.1. Start with the arguments your application passes by name.

- New named parameters · `min_attempts`, `absolute_max_elapsed_time_ms`

## Inspect both wheels

The comparison uses `unstructured_client-0.44.0-py3-none-any.whl` and `unstructured_client-0.44.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unstructured_client-0.44.0-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
python inspect_ai_wheel.py "unstructured_client-0.44.1-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
```

[PyPI · 0.44.0 · 2026-05-07](https://pypi.org/project/unstructured-client/0.44.0/#files) · [PyPI · 0.44.1 · 2026-05-27](https://pypi.org/project/unstructured-client/0.44.1/#files)

## A regression check for your project

Take a working 0.44.0 call to `retry_with_backoff` and repeat it on 0.44.1 with the same arguments. Then pass `min_attempts` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.44.1.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `min_attempts` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `retry_with_backoff` use when you omit `min_attempts` in 0.44.1? Which observable result would you compare with 0.44.0?
