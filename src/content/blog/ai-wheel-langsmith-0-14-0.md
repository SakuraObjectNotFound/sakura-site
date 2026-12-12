---
title: "langsmith 0.14.0 · run_helpers.ensure_traceable adds the named parameter agent_id"
description: "Comparing the 0.13.0 and 0.14.0 Python distributions reveals a change to run_helpers.ensure_traceable. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langsmith/0.14.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.13.0 和 0.14.0 两份 Python 发行文件，run_helpers.ensure_traceable 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.13.0 with 0.14.0

Compare the signature of `langsmith.run_helpers.ensure_traceable` in 0.13.0 and 0.14.0. Start with the arguments your application passes by name.

- New named parameters · `agent_id`, `agent_environment`

## Inspect both wheels

The comparison uses `langsmith-0.13.0-py3-none-any.whl` and `langsmith-0.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.13.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
python inspect_ai_wheel.py "langsmith-0.14.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
```

[PyPI · 0.13.0 · 2026-09-18](https://pypi.org/project/langsmith/0.13.0/#files) · [PyPI · 0.14.0 · 2026-09-21](https://pypi.org/project/langsmith/0.14.0/#files)

## A regression check for your project

Take a working 0.13.0 call to `ensure_traceable` and repeat it on 0.14.0 with the same arguments. Then pass `agent_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.14.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `agent_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `ensure_traceable` use when you omit `agent_id` in 0.14.0? Which observable result would you compare with 0.13.0?
