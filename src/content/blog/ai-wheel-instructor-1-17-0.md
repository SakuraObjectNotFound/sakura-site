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

```shell
python inspect_ai_wheel.py "instructor-1.16.0-py3-none-any.whl" "instructor.cache.load_cached_response"
python inspect_ai_wheel.py "instructor-1.17.0-py3-none-any.whl" "instructor.cache.load_cached_response"
```

[PyPI · 1.16.0 · 2026-08-27](https://pypi.org/project/instructor/1.16.0/#files) · [PyPI · 1.17.0 · 2026-09-09](https://pypi.org/project/instructor/1.17.0/#files)

## A regression check for your project

Take a working 1.16.0 call to `load_cached_response` and repeat it on 1.17.0 with the same arguments. Then pass `context` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.17.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`instructor.cache.load_cached_response` gained `context` with a default in 1.17.0. I would first replay the call used in 1.16.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `instructor.cache.load_cached_response`? What test would tell you whether it still controls `context` after the move from 1.16.0 to 1.17.0?
