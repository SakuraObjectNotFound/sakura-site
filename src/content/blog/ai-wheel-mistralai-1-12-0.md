---
title: "mistralai 1.12.0 · Transcriptions.stream adds the named parameter diarize"
description: "Comparing the 1.11.1 and 1.12.0 Python distributions reveals a change to Transcriptions.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://pypi.org/project/mistralai/1.12.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 1.11.1 和 1.12.0 两份 Python 发行文件，Transcriptions.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mistralai.transcriptions.Transcriptions.stream` shows the following differences.

- New named parameters · `diarize`, `context_bias`

## How to check the evidence

The comparison uses `mistralai-1.11.1-py3-none-any.whl` and `mistralai-1.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-1.11.1-py3-none-any.whl" "mistralai.transcriptions.Transcriptions.stream"
python inspect_ai_wheel.py "mistralai-1.12.0-py3-none-any.whl" "mistralai.transcriptions.Transcriptions.stream"
```

[PyPI · 1.11.1 · 2026-01-29](https://pypi.org/project/mistralai/1.11.1/#files) · [PyPI · 1.12.0 · 2026-02-04](https://pypi.org/project/mistralai/1.12.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `diarize` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
