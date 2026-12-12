---
title: "google-adk 1.27.1 · tracing.trace_tool_call adds the named parameter error"
description: "Comparing the 1.26.0 and 1.27.1 Python distributions reveals a change to tracing.trace_tool_call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://pypi.org/project/google-adk/1.27.1/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.26.0 和 1.27.1 两份 Python 发行文件，tracing.trace_tool_call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `google.adk.telemetry.tracing.trace_tool_call` shows the following differences.

- New named parameters · `error`

## How to check the evidence

The comparison uses `google_adk-1.26.0-py3-none-any.whl` and `google_adk-1.27.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.26.0-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
python inspect_ai_wheel.py "google_adk-1.27.1-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
```

[PyPI · 1.26.0 · 2026-02-26](https://pypi.org/project/google-adk/1.26.0/#files) · [PyPI · 1.27.1 · 2026-03-13](https://pypi.org/project/google-adk/1.27.1/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `error` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
