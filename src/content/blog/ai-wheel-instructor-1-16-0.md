---
title: "instructor 1.16.0 · Response.create adds the named parameter token_budget"
description: "Comparing the 1.15.4 and 1.16.0 Python distributions reveals a change to Response.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/instructor/1.16.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 的 1.15.4 和 1.16.0 两份 Python 发行文件，Response.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.4 with 1.16.0

Compare the signature of `instructor.v2.core.client.Response.create` in 1.15.4 and 1.16.0. Start with the arguments your application passes by name.

- New named parameters · `token_budget`

## Inspect both wheels

The comparison uses `instructor-1.15.4-py3-none-any.whl` and `instructor-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.15.4-py3-none-any.whl" "instructor.v2.core.client.Response.create"
python inspect_ai_wheel.py "instructor-1.16.0-py3-none-any.whl" "instructor.v2.core.client.Response.create"
```

[PyPI · 1.15.4 · 2026-06-28](https://pypi.org/project/instructor/1.15.4/#files) · [PyPI · 1.16.0 · 2026-08-27](https://pypi.org/project/instructor/1.16.0/#files)

## A regression check for your project

Take a working 1.15.4 call to `create` and repeat it on 1.16.0 with the same arguments. Then pass `token_budget` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.16.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `token_budget` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `token_budget` in 1.16.0? Which observable result would you compare with 1.15.4?
