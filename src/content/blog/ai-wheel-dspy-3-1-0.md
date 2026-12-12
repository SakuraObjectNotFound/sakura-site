---
title: "dspy 3.1.0 · Cache.load_memory_cache adds the named parameter allow_pickle"
description: "Comparing the 3.0.4 and 3.1.0 Python distributions reveals a change to Cache.load_memory_cache. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://pypi.org/project/dspy/3.1.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.0.4 和 3.1.0 两份 Python 发行文件，Cache.load_memory_cache 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.0.4 with 3.1.0

Compare the signature of `dspy.clients.cache.Cache.load_memory_cache` in 3.0.4 and 3.1.0. Start with the arguments your application passes by name.

- New named parameters · `allow_pickle`

## Inspect both wheels

The comparison uses `dspy-3.0.4-py3-none-any.whl` and `dspy-3.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.0.4-py3-none-any.whl" "dspy.clients.cache.Cache.load_memory_cache"
python inspect_ai_wheel.py "dspy-3.1.0-py3-none-any.whl" "dspy.clients.cache.Cache.load_memory_cache"
```

[PyPI · 3.0.4 · 2025-11-10](https://pypi.org/project/dspy/3.0.4/#files) · [PyPI · 3.1.0 · 2026-01-06](https://pypi.org/project/dspy/3.1.0/#files)

## A regression check for your project

Take a working 3.0.4 call to `load_memory_cache` and repeat it on 3.1.0 with the same arguments. Then pass `allow_pickle` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.1.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `allow_pickle` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_memory_cache` use when you omit `allow_pickle` in 3.1.0? Which observable result would you compare with 3.0.4?
