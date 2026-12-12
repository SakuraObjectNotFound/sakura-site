---
title: "arize-phoenix-client 3.5.0 · Traces.get_traces adds the named parameter error"
description: "Comparing the 3.4.0 and 3.5.0 Python distributions reveals a change to Traces.get_traces. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-08", "source": "https://pypi.org/project/arize-phoenix-client/3.5.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 3.4.0 和 3.5.0 两份 Python 发行文件，Traces.get_traces 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `phoenix.client.resources.traces.Traces.get_traces` shows the following differences.

- New named parameters · `error`, `min_latency_ms`, `max_latency_ms`

## How to check the evidence

The comparison uses `arize_phoenix_client-3.4.0-py3-none-any.whl` and `arize_phoenix_client-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.4.0-py3-none-any.whl" "phoenix.client.resources.traces.Traces.get_traces"
python inspect_ai_wheel.py "arize_phoenix_client-3.5.0-py3-none-any.whl" "phoenix.client.resources.traces.Traces.get_traces"
```

[PyPI · 3.4.0 · 2026-09-04](https://pypi.org/project/arize-phoenix-client/3.4.0/#files) · [PyPI · 3.5.0 · 2026-09-08](https://pypi.org/project/arize-phoenix-client/3.5.0/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `error` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
