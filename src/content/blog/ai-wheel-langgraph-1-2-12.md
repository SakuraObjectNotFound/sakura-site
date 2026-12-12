---
title: "langgraph 1.2.12 · types.interrupt adds the named parameter response_schema"
description: "Comparing the 1.2.11 and 1.2.12 Python distributions reveals a change to types.interrupt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langgraph/1.2.12/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 的 1.2.11 和 1.2.12 两份 Python 发行文件，types.interrupt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.11 with 1.2.12

Compare the signature of `langgraph.types.interrupt` in 1.2.11 and 1.2.12. Start with the arguments your application passes by name.

- New named parameters · `response_schema`

## Inspect both wheels

The comparison uses `langgraph-1.2.11-py3-none-any.whl` and `langgraph-1.2.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.2.11-py3-none-any.whl" "langgraph.types.interrupt"
python inspect_ai_wheel.py "langgraph-1.2.12-py3-none-any.whl" "langgraph.types.interrupt"
```

[PyPI · 1.2.11 · 2026-08-11](https://pypi.org/project/langgraph/1.2.11/#files) · [PyPI · 1.2.12 · 2026-09-21](https://pypi.org/project/langgraph/1.2.12/#files)

## A regression check for your project

Take a working 1.2.11 call to `interrupt` and repeat it on 1.2.12 with the same arguments. Then pass `response_schema` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.12.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `response_schema` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `interrupt` use when you omit `response_schema` in 1.2.12? Which observable result would you compare with 1.2.11?
