---
title: "strands-agents 1.24.0 · Tracer.end_model_invoke_span drops the named parameter error"
description: "Comparing the 1.23.0 and 1.24.0 Python distributions reveals a change to Tracer.end_model_invoke_span. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/strands-agents/1.24.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 的 1.23.0 和 1.24.0 两份 Python 发行文件，Tracer.end_model_invoke_span 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.23.0 with 1.24.0

Compare the signature of `strands.telemetry.tracer.Tracer.end_model_invoke_span` in 1.23.0 and 1.24.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `error`

## Inspect both wheels

The comparison uses `strands_agents-1.23.0-py3-none-any.whl` and `strands_agents-1.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.23.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
python inspect_ai_wheel.py "strands_agents-1.24.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
```

[PyPI · 1.23.0 · 2026-01-21](https://pypi.org/project/strands-agents/1.23.0/#files) · [PyPI · 1.24.0 · 2026-01-29](https://pypi.org/project/strands-agents/1.24.0/#files)

## A regression check for your project

Search your call sites for `error`. Trace one value through the wrapper down to `end_model_invoke_span`. Test the call with the same input on 1.23.0 and 1.24.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `error` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `error` go when you replay a call to `end_model_invoke_span` against 1.24.0? Check the wrapper as well as the function signature.
