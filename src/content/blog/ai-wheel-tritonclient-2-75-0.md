---
title: "tritonclient 2.75.0 · InferenceServerClient.parse_response_body adds the named parameter max_response_size"
description: "Comparing the 2.74.0 and 2.75.0 Python distributions reveals a change to InferenceServerClient.parse_response_body. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-17", "source": "https://pypi.org/project/tritonclient/2.75.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 tritonclient 的 2.74.0 和 2.75.0 两份 Python 发行文件，InferenceServerClient.parse_response_body 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.74.0 with 2.75.0

Compare the signature of `tritonclient.http.aio.InferenceServerClient.parse_response_body` in 2.74.0 and 2.75.0. Start with the arguments your application passes by name.

- New named parameters · `max_response_size`

## Inspect both wheels

The comparison uses `tritonclient-2.74.0-py3-none-any.whl` and `tritonclient-2.75.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "tritonclient-2.74.0-py3-none-any.whl" "tritonclient.http.aio.InferenceServerClient.parse_response_body"
python inspect_ai_wheel.py "tritonclient-2.75.0-py3-none-any.whl" "tritonclient.http.aio.InferenceServerClient.parse_response_body"
```

[PyPI · 2.74.0 · 2026-11-02](https://pypi.org/project/tritonclient/2.74.0/#files) · [PyPI · 2.75.0 · 2026-11-17](https://pypi.org/project/tritonclient/2.75.0/#files)

## A regression check for your project

Take a working 2.74.0 call to `parse_response_body` and repeat it on 2.75.0 with the same arguments. Then pass `max_response_size` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.75.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `max_response_size` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `parse_response_body` use when you omit `max_response_size` in 2.75.0? Which observable result would you compare with 2.74.0?
