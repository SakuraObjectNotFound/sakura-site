---
title: "mistralai 3.11.0 · Chat.stream adds the named parameter watermarking"
description: "Comparing the 3.10.0 and 3.11.0 Python distributions reveals a change to Chat.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/mistralai/3.11.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 3.10.0 和 3.11.0 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.10.0 with 3.11.0

Compare the signature of `mistralai.client.chat.Chat.stream` in 3.10.0 and 3.11.0. Start with the arguments your application passes by name.

- New named parameters · `watermarking`

## Inspect both wheels

The comparison uses `mistralai-3.10.0-py3-none-any.whl` and `mistralai-3.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-3.10.0-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-3.11.0-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
```

[PyPI · 3.10.0 · 2026-11-30](https://pypi.org/project/mistralai/3.10.0/#files) · [PyPI · 3.11.0 · 2026-12-01](https://pypi.org/project/mistralai/3.11.0/#files)

## A regression check for your project

Take a working 3.10.0 call to `stream` and repeat it on 3.11.0 with the same arguments. Then pass `watermarking` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.11.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`mistralai.client.chat.Chat.stream` gained `watermarking` with a default in 3.11.0. I would first replay the call used in 3.10.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `watermarking` in 3.11.0? Which observable result would you compare with 3.10.0?
