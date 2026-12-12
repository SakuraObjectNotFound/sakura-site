---
title: "langgraph 1.2.11 · StateGraph.add_node adds the named parameter trace_policy"
description: "Comparing the 1.2.10 and 1.2.11 Python distributions reveals a change to StateGraph.add_node. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/langgraph/1.2.11/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 的 1.2.10 和 1.2.11 两份 Python 发行文件，StateGraph.add_node 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.10 with 1.2.11

Compare the signature of `langgraph.graph.state.StateGraph.add_node` in 1.2.10 and 1.2.11. Start with the arguments your application passes by name.

- New named parameters · `trace_policy`

## Inspect both wheels

The comparison uses `langgraph-1.2.10-py3-none-any.whl` and `langgraph-1.2.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.2.10-py3-none-any.whl" "langgraph.graph.state.StateGraph.add_node"
python inspect_ai_wheel.py "langgraph-1.2.11-py3-none-any.whl" "langgraph.graph.state.StateGraph.add_node"
```

[PyPI · 1.2.10 · 2026-07-28](https://pypi.org/project/langgraph/1.2.10/#files) · [PyPI · 1.2.11 · 2026-08-11](https://pypi.org/project/langgraph/1.2.11/#files)

## A regression check for your project

Take a working 1.2.10 call to `add_node` and repeat it on 1.2.11 with the same arguments. Then pass `trace_policy` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.11.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `trace_policy` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `add_node` use when you omit `trace_policy` in 1.2.11? Which observable result would you compare with 1.2.10?
