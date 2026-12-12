---
title: "librosa 1.0.0 · audio.stream adds the named parameter sr"
description: "Comparing the 0.11.0 and 1.0.0 Python distributions reveals a change to audio.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/librosa/1.0.0/#files", "publisher": "librosa · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 librosa 的 0.11.0 和 1.0.0 两份 Python 发行文件，audio.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `librosa.core.audio.stream` shows the following differences.

- New named parameters · `sr`, `res_type`

## How to check the evidence

The comparison uses `librosa-0.11.0-py3-none-any.whl` and `librosa-1.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "librosa-0.11.0-py3-none-any.whl" "librosa.core.audio.stream"
python inspect_ai_wheel.py "librosa-1.0.0-py3-none-any.whl" "librosa.core.audio.stream"
```

[PyPI · 0.11.0 · 2025-03-11](https://pypi.org/project/librosa/0.11.0/#files) · [PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/librosa/1.0.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `sr` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
