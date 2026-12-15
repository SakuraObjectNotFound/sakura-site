---
title: "google-adk 2.1.0 · tracing.trace_tool_call adds the named parameter error_type"
description: "Pairing old code with new docs? Circle this name. tracing.trace_tool_call names error_type explicitly in google-adk 2.1.0. The 1.34.1 signature leaves it off the list."
pubDate: 2026-05-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-23", "source": "https://pypi.org/project/google-adk/2.1.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。tracing.trace_tool_call 在 google-adk 2.1.0 明列了 error_type，1.34.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.34.1 with 2.1.0

Compare the signature of `google.adk.telemetry.tracing.trace_tool_call` in 1.34.1 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `error_type`

## Inspect both wheels

The comparison uses `google_adk-1.34.1-py3-none-any.whl` and `google_adk-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-1.34.1-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
python inspect_ai_wheel.py "google_adk-2.1.0-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
```

[PyPI · 1.34.1 · 2026-05-22](https://pypi.org/project/google-adk/1.34.1/#files) · [PyPI · 2.1.0 · 2026-05-23](https://pypi.org/project/google-adk/2.1.0/#files)

## A regression check for your project

Take a working 1.34.1 call to `trace_tool_call` and repeat it on 2.1.0 with the same arguments. Then pass `error_type` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`google.adk.telemetry.tracing.trace_tool_call` gained `error_type` with a default in 2.1.0. I would first replay the call used in 1.34.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `trace_tool_call` use when you omit `error_type` in 2.1.0? Which observable result would you compare with 1.34.1?
