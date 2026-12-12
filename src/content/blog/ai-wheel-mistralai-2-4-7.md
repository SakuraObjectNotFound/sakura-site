---
title: "mistralai 2.4.7 · Chat.stream adds the named parameter reasoning_effort"
description: "Comparing the 2.4.5 and 2.4.7 Python distributions reveals a change to Chat.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://pypi.org/project/mistralai/2.4.7/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.4.5 和 2.4.7 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mistralai.gcp.client.chat.Chat.stream` shows the following differences.

- New named parameters · `reasoning_effort`, `guardrails`

## How to check the evidence

The comparison uses `mistralai-2.4.5-py3-none-any.whl` and `mistralai-2.4.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.4.5-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-2.4.7-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
```

[PyPI · 2.4.5 · 2026-05-07](https://pypi.org/project/mistralai/2.4.5/#files) · [PyPI · 2.4.7 · 2026-05-25](https://pypi.org/project/mistralai/2.4.7/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `reasoning_effort` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
