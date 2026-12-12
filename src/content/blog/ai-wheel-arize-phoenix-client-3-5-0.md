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
updatedDate: 2026-12-12
---

## Comparing 3.4.0 with 3.5.0

Compare the signature of `phoenix.client.resources.traces.Traces.get_traces` in 3.4.0 and 3.5.0. Start with the arguments your application passes by name.

- New named parameters · `error`, `min_latency_ms`, `max_latency_ms`

## Inspect both wheels

The comparison uses `arize_phoenix_client-3.4.0-py3-none-any.whl` and `arize_phoenix_client-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.4.0-py3-none-any.whl" "phoenix.client.resources.traces.Traces.get_traces"
python inspect_ai_wheel.py "arize_phoenix_client-3.5.0-py3-none-any.whl" "phoenix.client.resources.traces.Traces.get_traces"
```

[PyPI · 3.4.0 · 2026-09-04](https://pypi.org/project/arize-phoenix-client/3.4.0/#files) · [PyPI · 3.5.0 · 2026-09-08](https://pypi.org/project/arize-phoenix-client/3.5.0/#files)

## A regression check for your project

Take a working 3.4.0 call to `get_traces` and repeat it on 3.5.0 with the same arguments. Then pass `error` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.5.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `error` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_traces` use when you omit `error` in 3.5.0? Which observable result would you compare with 3.4.0?
