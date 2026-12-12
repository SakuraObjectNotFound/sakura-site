---
title: "pydantic-graph 2.81.0 · GraphBuilder.join adds the named parameter takes_ctx"
description: "Comparing the 1.107.12 and 2.81.0 Python distributions reveals a change to GraphBuilder.join. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-graph/2.81.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-graph 的 1.107.12 和 2.81.0 两份 Python 发行文件，GraphBuilder.join 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.107.12 with 2.81.0

Compare the signature of `pydantic_graph.graph_builder.GraphBuilder.join` in 1.107.12 and 2.81.0. Start with the arguments your application passes by name.

- New named parameters · `takes_ctx`

## Inspect both wheels

The comparison uses `pydantic_graph-1.107.12-py3-none-any.whl` and `pydantic_graph-2.81.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.12-py3-none-any.whl" "pydantic_graph.graph_builder.GraphBuilder.join"
python inspect_ai_wheel.py "pydantic_graph-2.81.0-py3-none-any.whl" "pydantic_graph.graph_builder.GraphBuilder.join"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-graph/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-graph/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `join` and repeat it on 2.81.0 with the same arguments. Then pass `takes_ctx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `takes_ctx` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `join` use when you omit `takes_ctx` in 2.81.0? Which observable result would you compare with 1.107.12?
