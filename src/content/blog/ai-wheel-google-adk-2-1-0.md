---
title: "google-adk 2.1.0 · tracing.trace_tool_call adds the named parameter error_type"
description: "Comparing the 1.34.1 and 2.1.0 Python distributions reveals a change to tracing.trace_tool_call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-23", "source": "https://pypi.org/project/google-adk/2.1.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.34.1 和 2.1.0 两份 Python 发行文件，tracing.trace_tool_call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.34.1 with 2.1.0

Compare the signature of `google.adk.telemetry.tracing.trace_tool_call` in 1.34.1 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `error_type`

## Inspect both wheels

The comparison uses `google_adk-1.34.1-py3-none-any.whl` and `google_adk-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.34.1-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
python inspect_ai_wheel.py "google_adk-2.1.0-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
```

[PyPI · 1.34.1 · 2026-05-22](https://pypi.org/project/google-adk/1.34.1/#files) · [PyPI · 2.1.0 · 2026-05-23](https://pypi.org/project/google-adk/2.1.0/#files)

## A regression check for your project

Take a working 1.34.1 call to `trace_tool_call` and repeat it on 2.1.0 with the same arguments. Then pass `error_type` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `error_type` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `trace_tool_call` use when you omit `error_type` in 2.1.0? Which observable result would you compare with 1.34.1?
