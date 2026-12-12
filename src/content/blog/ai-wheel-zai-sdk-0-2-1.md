---
title: "zai-sdk 0.2.1 · Transcriptions.create adds the named parameter file_base64"
description: "Comparing the 0.2.0 and 0.2.1 Python distributions reveals a change to Transcriptions.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/zai-sdk/0.2.1/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 zai-sdk 的 0.2.0 和 0.2.1 两份 Python 发行文件，Transcriptions.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.0 with 0.2.1

Compare the signature of `zai.api_resource.audio.transcriptions.Transcriptions.create` in 0.2.0 and 0.2.1. Start with the arguments your application passes by name.

- New named parameters · `file_base64`, `prompt`, `hotwords`
- Names found only in the earlier definition · `temperature`

## Inspect both wheels

The comparison uses `zai_sdk-0.2.0-py3-none-any.whl` and `zai_sdk-0.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.0-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.1-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
```

[PyPI · 0.2.0 · 2025-12-22](https://pypi.org/project/zai-sdk/0.2.0/#files) · [PyPI · 0.2.1 · 2026-01-12](https://pypi.org/project/zai-sdk/0.2.1/#files)

## A regression check for your project

Search your call sites for `temperature`. Trace one value through the wrapper down to `create`. Test the call with the same input on 0.2.0 and 0.2.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `file_base64` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `temperature` go when you replay a call to `create` against 0.2.1? Check the wrapper as well as the function signature.
