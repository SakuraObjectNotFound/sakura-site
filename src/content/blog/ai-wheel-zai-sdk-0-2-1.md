---
title: "zai-sdk 0.2.1 · Transcriptions.create adds the named parameter file_base64"
description: "Give that old call a checkup against the new parameter list. Transcriptions.create names file_base64 explicitly in zai-sdk 0.2.1. The 0.2.0 signature leaves it off the list."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/zai-sdk/0.2.1/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。Transcriptions.create 在 zai-sdk 0.2.1 明列了 file_base64，0.2.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.2.0 with 0.2.1

Compare the signature of `zai.api_resource.audio.transcriptions.Transcriptions.create` in 0.2.0 and 0.2.1. Start with the arguments your application passes by name.

- New named parameters · `file_base64`, `prompt`, `hotwords`
- Names found only in the earlier definition · `temperature`

## Inspect both wheels

The comparison uses `zai_sdk-0.2.0-py3-none-any.whl` and `zai_sdk-0.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.0-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.1-py3-none-any.whl" "zai.api_resource.audio.transcriptions.Transcriptions.create"
```

[PyPI · 0.2.0 · 2025-12-22](https://pypi.org/project/zai-sdk/0.2.0/#files) · [PyPI · 0.2.1 · 2026-01-12](https://pypi.org/project/zai-sdk/0.2.1/#files)

## A regression check for your project

Search your call sites for `temperature`. Trace one value through the wrapper down to `create`. Test the call with the same input on 0.2.0 and 0.2.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `zai-sdk 0.2.1`, I would search configuration dictionaries for `temperature`. The signature of `zai.api_resource.audio.transcriptions.Transcriptions.create` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `zai.api_resource.audio.transcriptions.Transcriptions.create`? What test would tell you whether it still controls `temperature` after the move from 0.2.0 to 0.2.1?
