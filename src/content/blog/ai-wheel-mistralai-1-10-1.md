---
title: "mistralai 1.10.1 · Chat.stream adds the named parameter prompt_mode"
description: "Chat.stream names prompt_mode explicitly in mistralai 1.10.1. The 1.10.0 signature leaves it off the list. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-01-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-16", "source": "https://pypi.org/project/mistralai/1.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Chat.stream 在 mistralai 1.10.1 明列了 prompt_mode，1.10.0 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 1.10.0 with 1.10.1

Compare the signature of `mistralai_gcp.chat.Chat.stream` in 1.10.0 and 1.10.1. Start with the arguments your application passes by name.

- New named parameters · `prompt_mode`

## Inspect both wheels

The comparison uses `mistralai-1.10.0-py3-none-any.whl` and `mistralai-1.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-1.10.0-py3-none-any.whl" "mistralai_gcp.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-1.10.1-py3-none-any.whl" "mistralai_gcp.chat.Chat.stream"
```

[PyPI · 1.10.0 · 2025-12-17](https://pypi.org/project/mistralai/1.10.0/#files) · [PyPI · 1.10.1 · 2026-01-16](https://pypi.org/project/mistralai/1.10.1/#files)

## A regression check for your project

Take a working 1.10.0 call to `stream` and repeat it on 1.10.1 with the same arguments. Then pass `prompt_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.10.1.

[This month in AI](/ai/month/2026-01/)

## Reflections

`mistralai_gcp.chat.Chat.stream` gained `prompt_mode` with a default in 1.10.1. I would first replay the call used in 1.10.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `prompt_mode` in 1.10.1? Which observable result would you compare with 1.10.0?
