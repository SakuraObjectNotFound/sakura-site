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
updatedDate: 2026-12-12
---

## Comparing 0.53.9 with 0.53.10

Compare the signature of `weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause` in 0.53.9 and 0.53.10. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `conversation_col`

## Inspect both wheels

The comparison uses `weave-0.53.9-py3-none-any.whl` and `weave-0.53.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.9-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
python inspect_ai_wheel.py "weave-0.53.10-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
```

[PyPI · 0.53.9 · 2026-09-10](https://pypi.org/project/weave/0.53.9/#files) · [PyPI · 0.53.10 · 2026-09-24](https://pypi.org/project/weave/0.53.10/#files)

## A regression check for your project

Search your call sites for `conversation_col`. Trace one value through the wrapper down to `build_signal_filter_clause`. Test the call with the same input on 0.53.9 and 0.53.10, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `conversation_col` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `conversation_col` go when you replay a call to `build_signal_filter_clause` against 0.53.10? Check the wrapper as well as the function signature.
