---
title: "google-adk 1.23.0 · TraceManager.push_span adds the named parameter span_name"
description: "Comparing the 1.22.1 and 1.23.0 Python distributions reveals a change to TraceManager.push_span. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/google-adk/1.23.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.22.1 和 1.23.0 两份 Python 发行文件，TraceManager.push_span 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.22.1 with 1.23.0

Compare the signature of `google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span` in 1.22.1 and 1.23.0. Start with the arguments your application passes by name.

- New named parameters · `span_name`
- Names found only in the earlier definition · `span_id`

## Inspect both wheels

The comparison uses `google_adk-1.22.1-py3-none-any.whl` and `google_adk-1.23.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.22.1-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span"
python inspect_ai_wheel.py "google_adk-1.23.0-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span"
```

[PyPI · 1.22.1 · 2026-01-12](https://pypi.org/project/google-adk/1.22.1/#files) · [PyPI · 1.23.0 · 2026-01-22](https://pypi.org/project/google-adk/1.23.0/#files)

## A regression check for your project

Search your call sites for `span_id`. Trace one value through the wrapper down to `push_span`. Test the call with the same input on 1.22.1 and 1.23.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `span_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `span_id` go when you replay a call to `push_span` against 1.23.0? Check the wrapper as well as the function signature.
