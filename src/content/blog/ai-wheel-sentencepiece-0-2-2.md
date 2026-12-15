---
title: "sentencepiece 0.2.2 · SentencePieceProcessor.SampleEncodeAndScore adds the named parameter return_type"
description: "SentencePieceProcessor.SampleEncodeAndScore names return_type explicitly in sentencepiece 0.2.2. The 0.2.1 signature leaves it off the list. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-07-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-12", "source": "https://pypi.org/project/sentencepiece/0.2.2/#files", "publisher": "sentencepiece · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "SentencePieceProcessor.SampleEncodeAndScore 在 sentencepiece 0.2.2 明列了 return_type，0.2.1 的签名没列这一项。签名多了位来客，先别急着给它填值。"
updatedDate: 2026-12-12
---

## Comparing 0.2.1 with 0.2.2

Compare the signature of `sentencepiece.SentencePieceProcessor.SampleEncodeAndScore` in 0.2.1 and 0.2.2. Start with the arguments your application passes by name.

- New named parameters · `return_type`

## Inspect both wheels

The comparison uses `sentencepiece-0.2.1-cp312-cp312-win32.whl` and `sentencepiece-0.2.2-cp39-cp39-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sentencepiece-0.2.1-cp312-cp312-win32.whl" "sentencepiece.SentencePieceProcessor.SampleEncodeAndScore"
python inspect_ai_wheel.py "sentencepiece-0.2.2-cp39-cp39-win_arm64.whl" "sentencepiece.SentencePieceProcessor.SampleEncodeAndScore"
```

[PyPI · 0.2.1 · 2025-08-12](https://pypi.org/project/sentencepiece/0.2.1/#files) · [PyPI · 0.2.2 · 2026-07-12](https://pypi.org/project/sentencepiece/0.2.2/#files)

## A regression check for your project

Take a working 0.2.1 call to `SampleEncodeAndScore` and repeat it on 0.2.2 with the same arguments. Then pass `return_type` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.2.2.

[This month in AI](/ai/month/2026-07/)

## Reflections

`sentencepiece.SentencePieceProcessor.SampleEncodeAndScore` gained `return_type` with a default in 0.2.2. I would first replay the call used in 0.2.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `SampleEncodeAndScore` use when you omit `return_type` in 0.2.2? Which observable result would you compare with 0.2.1?
