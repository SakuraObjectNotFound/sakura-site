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
updatedDate: 2026-12-12
---

## Comparing 3.6.1 with 3.7.0

Compare the signature of `google.genai.types.Part.from_function_response` in 3.6.1 and 3.7.0. Start with the arguments your application passes by name.

- New named parameters · `id`

## Inspect both wheels

The comparison uses `google_genai-3.6.1-py3-none-any.whl` and `google_genai-3.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_genai-3.6.1-py3-none-any.whl" "google.genai.types.Part.from_function_response"
python inspect_ai_wheel.py "google_genai-3.7.0-py3-none-any.whl" "google.genai.types.Part.from_function_response"
```

[PyPI · 3.6.1 · 2026-11-18](https://pypi.org/project/google-genai/3.6.1/#files) · [PyPI · 3.7.0 · 2026-12-02](https://pypi.org/project/google-genai/3.7.0/#files)

## A regression check for your project

Take a working 3.6.1 call to `from_function_response` and repeat it on 3.7.0 with the same arguments. Then pass `id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.7.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `from_function_response` use when you omit `id` in 3.7.0? Which observable result would you compare with 3.6.1?
