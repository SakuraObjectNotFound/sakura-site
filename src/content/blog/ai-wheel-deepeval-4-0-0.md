---
title: "deepeval 4.0.0 · otel.instrument_agentcore drops the named parameter trace_metric_collection"
description: "Comparing the 3.9.9 and 4.0.0 Python distributions reveals a change to otel.instrument_agentcore. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/deepeval/4.0.0/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.9.9 和 4.0.0 两份 Python 发行文件，otel.instrument_agentcore 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.9.9 with 4.0.0

Compare the signature of `deepeval.integrations.agentcore.otel.instrument_agentcore` in 3.9.9 and 4.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `trace_metric_collection`, `llm_metric_collection`, `agent_metric_collection`, `tool_metric_collection_map`, `confident_prompt`, `is_test_mode`, `agent_metrics`

## Inspect both wheels

The comparison uses `deepeval-3.9.9-py3-none-any.whl` and `deepeval-4.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-3.9.9-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
python inspect_ai_wheel.py "deepeval-4.0.0-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
```

[PyPI · 3.9.9 · 2026-04-28](https://pypi.org/project/deepeval/3.9.9/#files) · [PyPI · 4.0.0 · 2026-05-08](https://pypi.org/project/deepeval/4.0.0/#files)

## A regression check for your project

Search your call sites for `trace_metric_collection`. Trace one value through the wrapper down to `instrument_agentcore`. Test the call with the same input on 3.9.9 and 4.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `trace_metric_collection` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `trace_metric_collection` go when you replay a call to `instrument_agentcore` against 4.0.0? Check the wrapper as well as the function signature.
