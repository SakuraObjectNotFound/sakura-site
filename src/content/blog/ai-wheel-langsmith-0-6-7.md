---
title: "langsmith 0.6.7 · Client.create_feedback adds the named parameter session_id"
description: "Comparing the 0.6.6 and 0.6.7 Python distributions reveals a change to Client.create_feedback. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/langsmith/0.6.7/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.6.6 和 0.6.7 两份 Python 发行文件，Client.create_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.6.6 with 0.6.7

Compare the signature of `langsmith.client.Client.create_feedback` in 0.6.6 and 0.6.7. Start with the arguments your application passes by name.

- New named parameters · `session_id`, `start_time`

## Inspect both wheels

The comparison uses `langsmith-0.6.6-py3-none-any.whl` and `langsmith-0.6.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.6.6-py3-none-any.whl" "langsmith.client.Client.create_feedback"
python inspect_ai_wheel.py "langsmith-0.6.7-py3-none-any.whl" "langsmith.client.Client.create_feedback"
```

[PyPI · 0.6.6 · 2026-01-27](https://pypi.org/project/langsmith/0.6.6/#files) · [PyPI · 0.6.7 · 2026-01-31](https://pypi.org/project/langsmith/0.6.7/#files)

## A regression check for your project

Take a working 0.6.6 call to `create_feedback` and repeat it on 0.6.7 with the same arguments. Then pass `session_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.7.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `session_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_feedback` use when you omit `session_id` in 0.6.7? Which observable result would you compare with 0.6.6?
