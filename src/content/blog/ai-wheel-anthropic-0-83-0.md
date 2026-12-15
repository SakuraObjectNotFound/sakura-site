---
title: "anthropic 0.83.0 · Messages.stream adds the named parameter cache_control"
description: "Overlay both signatures and this name pops out. Messages.stream names cache_control explicitly in anthropic 0.83.0. The 0.82.0 signature leaves it off the list."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/anthropic/0.83.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。Messages.stream 在 anthropic 0.83.0 明列了 cache_control，0.82.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.82.0 with 0.83.0

Compare the signature of `anthropic.resources.messages.messages.Messages.stream` in 0.82.0 and 0.83.0. Start with the arguments your application passes by name.

- New named parameters · `cache_control`

## Inspect both wheels

The comparison uses `anthropic-0.82.0-py3-none-any.whl` and `anthropic-0.83.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-0.82.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
python inspect_ai_wheel.py "anthropic-0.83.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
```

[PyPI · 0.82.0 · 2026-02-18](https://pypi.org/project/anthropic/0.82.0/#files) · [PyPI · 0.83.0 · 2026-02-19](https://pypi.org/project/anthropic/0.83.0/#files)

## A regression check for your project

Take a working 0.82.0 call to `stream` and repeat it on 0.83.0 with the same arguments. Then pass `cache_control` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.83.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`anthropic.resources.messages.messages.Messages.stream` gained `cache_control` with a default in 0.83.0. I would first replay the call used in 0.82.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `cache_control` in 0.83.0? Which observable result would you compare with 0.82.0?
