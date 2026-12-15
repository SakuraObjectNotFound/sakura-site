---
title: "deepeval 4.0.0 · otel.instrument_agentcore drops the named parameter trace_metric_collection"
description: "From deepeval 3.9.9 to 4.0.0, otel.instrument_agentcore drops trace_metric_collection from its explicit parameter list. Search for the old keyword to find callers using yesterday’s list."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/deepeval/4.0.0/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "deepeval 3.9.9 → 4.0.0，otel.instrument_agentcore 不再显式列出 trace_metric_collection。搜一搜旧关键字，看看谁还拿着昨天的名单。"
updatedDate: 2026-12-12
---

## Comparing 3.9.9 with 4.0.0

Compare the signature of `deepeval.integrations.agentcore.otel.instrument_agentcore` in 3.9.9 and 4.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `trace_metric_collection`, `llm_metric_collection`, `agent_metric_collection`, `tool_metric_collection_map`, `confident_prompt`, `is_test_mode`, `agent_metrics`

## Inspect both wheels

The comparison uses `deepeval-3.9.9-py3-none-any.whl` and `deepeval-4.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "deepeval-3.9.9-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
python inspect_ai_wheel.py "deepeval-4.0.0-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
```

[PyPI · 3.9.9 · 2026-04-28](https://pypi.org/project/deepeval/3.9.9/#files) · [PyPI · 4.0.0 · 2026-05-08](https://pypi.org/project/deepeval/4.0.0/#files)

## A regression check for your project

Search your call sites for `trace_metric_collection`. Trace one value through the wrapper down to `instrument_agentcore`. Test the call with the same input on 3.9.9 and 4.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-05/)

## Reflections

For `deepeval 4.0.0`, I would search configuration dictionaries for `trace_metric_collection`. The signature of `deepeval.integrations.agentcore.otel.instrument_agentcore` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `deepeval.integrations.agentcore.otel.instrument_agentcore`? What test would tell you whether it still controls `trace_metric_collection` after the move from 3.9.9 to 4.0.0?
