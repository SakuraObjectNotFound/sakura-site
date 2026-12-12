---
title: "strands-agents 1.56.0 · streaming.stream_messages adds the named parameter agent_metadata"
description: "Comparing the 1.55.1 and 1.56.0 Python distributions reveals a change to streaming.stream_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/strands-agents/1.56.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 的 1.55.1 和 1.56.0 两份 Python 发行文件，streaming.stream_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `strands.event_loop.streaming.stream_messages` shows the following differences.

- New named parameters · `agent_metadata`

## How to check the evidence

The comparison uses `strands_agents-1.55.1-py3-none-any.whl` and `strands_agents-1.56.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.55.1-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
python inspect_ai_wheel.py "strands_agents-1.56.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
```

[PyPI · 1.55.1 · 2026-09-09](https://pypi.org/project/strands-agents/1.55.1/#files) · [PyPI · 1.56.0 · 2026-09-15](https://pypi.org/project/strands-agents/1.56.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `agent_metadata` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
