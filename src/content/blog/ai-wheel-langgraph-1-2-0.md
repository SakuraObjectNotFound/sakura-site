---
title: "langgraph 1.2.0 · func.task adds the named parameter timeout"
description: "Comparing the 1.1.10 and 1.2.0 Python distributions reveals a change to func.task. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langgraph/1.2.0/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 的 1.1.10 和 1.2.0 两份 Python 发行文件，func.task 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.1.10 with 1.2.0

Compare the signature of `langgraph.func.task` in 1.1.10 and 1.2.0. Start with the arguments your application passes by name.

- New named parameters · `timeout`

## Inspect both wheels

The comparison uses `langgraph-1.1.10-py3-none-any.whl` and `langgraph-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.1.10-py3-none-any.whl" "langgraph.func.task"
python inspect_ai_wheel.py "langgraph-1.2.0-py3-none-any.whl" "langgraph.func.task"
```

[PyPI · 1.1.10 · 2026-04-27](https://pypi.org/project/langgraph/1.1.10/#files) · [PyPI · 1.2.0 · 2026-05-12](https://pypi.org/project/langgraph/1.2.0/#files)

## A regression check for your project

Take a working 1.1.10 call to `task` and repeat it on 1.2.0 with the same arguments. Then pass `timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `timeout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `task` use when you omit `timeout` in 1.2.0? Which observable result would you compare with 1.1.10?
