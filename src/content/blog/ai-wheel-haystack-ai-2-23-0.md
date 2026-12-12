---
title: "haystack-ai 2.23.0 · from_function.tool adds the named parameter outputs_to_string"
description: "Comparing the 2.22.0 and 2.23.0 Python distributions reveals a change to from_function.tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/haystack-ai/2.23.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.22.0 和 2.23.0 两份 Python 发行文件，from_function.tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.22.0 with 2.23.0

Compare the signature of `haystack.tools.from_function.tool` in 2.22.0 and 2.23.0. Start with the arguments your application passes by name.

- New named parameters · `outputs_to_string`

## Inspect both wheels

The comparison uses `haystack_ai-2.22.0-py3-none-any.whl` and `haystack_ai-2.23.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.22.0-py3-none-any.whl" "haystack.tools.from_function.tool"
python inspect_ai_wheel.py "haystack_ai-2.23.0-py3-none-any.whl" "haystack.tools.from_function.tool"
```

[PyPI · 2.22.0 · 2026-01-08](https://pypi.org/project/haystack-ai/2.22.0/#files) · [PyPI · 2.23.0 · 2026-01-27](https://pypi.org/project/haystack-ai/2.23.0/#files)

## A regression check for your project

Take a working 2.22.0 call to `tool` and repeat it on 2.23.0 with the same arguments. Then pass `outputs_to_string` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.23.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `outputs_to_string` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tool` use when you omit `outputs_to_string` in 2.23.0? Which observable result would you compare with 2.22.0?
