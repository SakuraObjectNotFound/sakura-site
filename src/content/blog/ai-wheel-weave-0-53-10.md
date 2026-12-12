---
title: "weave 0.53.10 · agent_signal_filters.build_signal_filter_clause drops the named parameter conversation_col"
description: "Comparing the 0.53.9 and 0.53.10 Python distributions reveals a change to agent_signal_filters.build_signal_filter_clause. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/weave/0.53.10/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.53.9 和 0.53.10 两份 Python 发行文件，agent_signal_filters.build_signal_filter_clause 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause` shows the following differences.

- Names found only in the earlier definition · `conversation_col`

## How to check the evidence

The comparison uses `weave-0.53.9-py3-none-any.whl` and `weave-0.53.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.9-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
python inspect_ai_wheel.py "weave-0.53.10-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
```

[PyPI · 0.53.9 · 2026-09-10](https://pypi.org/project/weave/0.53.9/#files) · [PyPI · 0.53.10 · 2026-09-24](https://pypi.org/project/weave/0.53.10/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `conversation_col` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
