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
---

## What changed in the distributions

The definition of `tritonclient.http.aio.InferenceServerClient.parse_response_body` shows the following differences.

- New named parameters · `max_response_size`

## How to check the evidence

The comparison uses `tritonclient-2.74.0-py3-none-any.whl` and `tritonclient-2.75.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "tritonclient-2.74.0-py3-none-any.whl" "tritonclient.http.aio.InferenceServerClient.parse_response_body"
python inspect_ai_wheel.py "tritonclient-2.75.0-py3-none-any.whl" "tritonclient.http.aio.InferenceServerClient.parse_response_body"
```

[PyPI · 2.74.0 · 2026-11-02](https://pypi.org/project/tritonclient/2.74.0/#files) · [PyPI · 2.75.0 · 2026-11-17](https://pypi.org/project/tritonclient/2.75.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `max_response_size` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
