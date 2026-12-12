---
title: "dspy 3.2.0 · clients.configure_cache adds the named parameter restrict_pickle"
description: "Comparing the 3.1.3 and 3.2.0 Python distributions reveals a change to clients.configure_cache. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://pypi.org/project/dspy/3.2.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.1.3 和 3.2.0 两份 Python 发行文件，clients.configure_cache 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.1.3 with 3.2.0

Compare the signature of `dspy.clients.configure_cache` in 3.1.3 and 3.2.0. Start with the arguments your application passes by name.

- New named parameters · `restrict_pickle`, `safe_types`

## Inspect both wheels

The comparison uses `dspy-3.1.3-py3-none-any.whl` and `dspy-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl" "dspy.clients.configure_cache"
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl" "dspy.clients.configure_cache"
```

[PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files) · [PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files)

## A regression check for your project

Take a working 3.1.3 call to `configure_cache` and repeat it on 3.2.0 with the same arguments. Then pass `restrict_pickle` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.2.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `restrict_pickle` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `configure_cache` use when you omit `restrict_pickle` in 3.2.0? Which observable result would you compare with 3.1.3?
