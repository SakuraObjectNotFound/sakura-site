---
title: "mistralai 1.10.1 · Chat.stream adds the named parameter prompt_mode"
description: "Comparing the 1.10.0 and 1.10.1 Python distributions reveals a change to Chat.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-16", "source": "https://pypi.org/project/mistralai/1.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 1.10.0 和 1.10.1 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.10.0 with 1.10.1

Compare the signature of `mistralai_gcp.chat.Chat.stream` in 1.10.0 and 1.10.1. Start with the arguments your application passes by name.

- New named parameters · `prompt_mode`

## Inspect both wheels

The comparison uses `mistralai-1.10.0-py3-none-any.whl` and `mistralai-1.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-1.10.0-py3-none-any.whl" "mistralai_gcp.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-1.10.1-py3-none-any.whl" "mistralai_gcp.chat.Chat.stream"
```

[PyPI · 1.10.0 · 2025-12-17](https://pypi.org/project/mistralai/1.10.0/#files) · [PyPI · 1.10.1 · 2026-01-16](https://pypi.org/project/mistralai/1.10.1/#files)

## A regression check for your project

Take a working 1.10.0 call to `stream` and repeat it on 1.10.1 with the same arguments. Then pass `prompt_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.10.1.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `prompt_mode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `stream` use when you omit `prompt_mode` in 1.10.1? Which observable result would you compare with 1.10.0?
