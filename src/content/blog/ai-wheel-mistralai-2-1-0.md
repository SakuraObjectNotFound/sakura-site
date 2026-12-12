---
title: "mistralai 2.1.0 · Chat.stream adds the named parameter additional_properties"
description: "Comparing the 2.0.5 and 2.1.0 Python distributions reveals a change to Chat.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/mistralai/2.1.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.0.5 和 2.1.0 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mistralai.client.chat.Chat.stream` shows the following differences.

- New named parameters · `additional_properties`

## How to check the evidence

The comparison uses `mistralai-2.0.5-py3-none-any.whl` and `mistralai-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.0.5-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-2.1.0-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
```

[PyPI · 2.0.5 · 2026-03-18](https://pypi.org/project/mistralai/2.0.5/#files) · [PyPI · 2.1.0 · 2026-03-20](https://pypi.org/project/mistralai/2.1.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `additional_properties` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
