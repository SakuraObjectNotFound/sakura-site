---
title: "mistralai 2.1.0 · Chat.stream adds the named parameter additional_properties"
description: "Chat.stream names additional_properties explicitly in mistralai 2.1.0. The 2.0.5 signature leaves it off the list. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/mistralai/2.1.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Chat.stream 在 mistralai 2.1.0 明列了 additional_properties，2.0.5 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 2.0.5 with 2.1.0

Compare the signature of `mistralai.client.chat.Chat.stream` in 2.0.5 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `additional_properties`

## Inspect both wheels

The comparison uses `mistralai-2.0.5-py3-none-any.whl` and `mistralai-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-2.0.5-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-2.1.0-py3-none-any.whl" "mistralai.client.chat.Chat.stream"
```

[PyPI · 2.0.5 · 2026-03-18](https://pypi.org/project/mistralai/2.0.5/#files) · [PyPI · 2.1.0 · 2026-03-20](https://pypi.org/project/mistralai/2.1.0/#files)

## A regression check for your project

Take a working 2.0.5 call to `stream` and repeat it on 2.1.0 with the same arguments. Then pass `additional_properties` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`mistralai.client.chat.Chat.stream` gained `additional_properties` with a default in 2.1.0. I would first replay the call used in 2.0.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `additional_properties` in 2.1.0? Which observable result would you compare with 2.0.5?
