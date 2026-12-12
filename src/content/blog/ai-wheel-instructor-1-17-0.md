---
title: "instructor 1.17.0 · cache.load_cached_response adds the named parameter context"
description: "Comparing the 1.16.0 and 1.17.0 Python distributions reveals a change to cache.load_cached_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/instructor/1.17.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 的 1.16.0 和 1.17.0 两份 Python 发行文件，cache.load_cached_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.16.0 with 1.17.0

Compare the signature of `instructor.cache.load_cached_response` in 1.16.0 and 1.17.0. Start with the arguments your application passes by name.

- New named parameters · `context`, `strict`

## Inspect both wheels

The comparison uses `instructor-1.16.0-py3-none-any.whl` and `instructor-1.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.16.0-py3-none-any.whl" "instructor.cache.load_cached_response"
python inspect_ai_wheel.py "instructor-1.17.0-py3-none-any.whl" "instructor.cache.load_cached_response"
```

[PyPI · 1.16.0 · 2026-08-27](https://pypi.org/project/instructor/1.16.0/#files) · [PyPI · 1.17.0 · 2026-09-09](https://pypi.org/project/instructor/1.17.0/#files)

## A regression check for your project

Take a working 1.16.0 call to `load_cached_response` and repeat it on 1.17.0 with the same arguments. Then pass `context` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.17.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `context` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_cached_response` use when you omit `context` in 1.17.0? Which observable result would you compare with 1.16.0?
