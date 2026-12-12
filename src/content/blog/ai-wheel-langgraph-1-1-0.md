---
title: "langgraph 1.1.0 · Pregel.stream adds the named parameter version"
description: "Comparing the 1.0.10 and 1.1.0 Python distributions reveals a change to Pregel.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langgraph/1.1.0/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 的 1.0.10 和 1.1.0 两份 Python 发行文件，Pregel.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langgraph.pregel.main.Pregel.stream` shows the following differences.

- New named parameters · `version`

## How to check the evidence

The comparison uses `langgraph-1.0.10-py3-none-any.whl` and `langgraph-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.0.10-py3-none-any.whl" "langgraph.pregel.main.Pregel.stream"
python inspect_ai_wheel.py "langgraph-1.1.0-py3-none-any.whl" "langgraph.pregel.main.Pregel.stream"
```

[PyPI · 1.0.10 · 2026-02-27](https://pypi.org/project/langgraph/1.0.10/#files) · [PyPI · 1.1.0 · 2026-03-10](https://pypi.org/project/langgraph/1.1.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `version` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
