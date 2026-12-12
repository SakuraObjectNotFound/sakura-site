---
title: "google-genai 3.7.0 · Part.from_function_response adds the named parameter id"
description: "Comparing the 3.6.1 and 3.7.0 Python distributions reveals a change to Part.from_function_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/google-genai/3.7.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 google-genai 的 3.6.1 和 3.7.0 两份 Python 发行文件，Part.from_function_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `google.genai.types.Part.from_function_response` shows the following differences.

- New named parameters · `id`

## How to check the evidence

The comparison uses `google_genai-3.6.1-py3-none-any.whl` and `google_genai-3.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_genai-3.6.1-py3-none-any.whl" "google.genai.types.Part.from_function_response"
python inspect_ai_wheel.py "google_genai-3.7.0-py3-none-any.whl" "google.genai.types.Part.from_function_response"
```

[PyPI · 3.6.1 · 2026-11-18](https://pypi.org/project/google-genai/3.6.1/#files) · [PyPI · 3.7.0 · 2026-12-02](https://pypi.org/project/google-genai/3.7.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
