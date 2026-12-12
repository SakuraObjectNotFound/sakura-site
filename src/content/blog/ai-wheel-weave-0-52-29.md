---
title: "weave 0.52.29 · ClickHouseTraceServer.call_end drops the named parameter flush_immediately"
description: "Comparing the 0.52.28 and 0.52.29 Python distributions reveals a change to ClickHouseTraceServer.call_end. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/weave/0.52.29/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.28 和 0.52.29 两份 Python 发行文件，ClickHouseTraceServer.call_end 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end` shows the following differences.

- Names found only in the earlier definition · `flush_immediately`

## How to check the evidence

The comparison uses `weave-0.52.28-py3-none-any.whl` and `weave-0.52.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.28-py3-none-any.whl" "weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end"
python inspect_ai_wheel.py "weave-0.52.29-py3-none-any.whl" "weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end"
```

[PyPI · 0.52.28 · 2026-02-14](https://pypi.org/project/weave/0.52.28/#files) · [PyPI · 0.52.29 · 2026-02-26](https://pypi.org/project/weave/0.52.29/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `flush_immediately` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
