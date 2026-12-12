---
title: "sentencepiece 0.2.2 · SentencePieceProcessor.SampleEncodeAndScore adds the named parameter return_type"
description: "Comparing the 0.2.1 and 0.2.2 Python distributions reveals a change to SentencePieceProcessor.SampleEncodeAndScore. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-12", "source": "https://pypi.org/project/sentencepiece/0.2.2/#files", "publisher": "sentencepiece · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 sentencepiece 的 0.2.1 和 0.2.2 两份 Python 发行文件，SentencePieceProcessor.SampleEncodeAndScore 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.1 with 0.2.2

Compare the signature of `sentencepiece.SentencePieceProcessor.SampleEncodeAndScore` in 0.2.1 and 0.2.2. Start with the arguments your application passes by name.

- New named parameters · `return_type`

## Inspect both wheels

The comparison uses `sentencepiece-0.2.1-cp312-cp312-win32.whl` and `sentencepiece-0.2.2-cp39-cp39-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentencepiece-0.2.1-cp312-cp312-win32.whl" "sentencepiece.SentencePieceProcessor.SampleEncodeAndScore"
python inspect_ai_wheel.py "sentencepiece-0.2.2-cp39-cp39-win_arm64.whl" "sentencepiece.SentencePieceProcessor.SampleEncodeAndScore"
```

[PyPI · 0.2.1 · 2025-08-12](https://pypi.org/project/sentencepiece/0.2.1/#files) · [PyPI · 0.2.2 · 2026-07-12](https://pypi.org/project/sentencepiece/0.2.2/#files)

## A regression check for your project

Take a working 0.2.1 call to `SampleEncodeAndScore` and repeat it on 0.2.2 with the same arguments. Then pass `return_type` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.2.2.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `return_type` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `SampleEncodeAndScore` use when you omit `return_type` in 0.2.2? Which observable result would you compare with 0.2.1?
