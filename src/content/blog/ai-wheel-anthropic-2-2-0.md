---
title: "anthropic 2.2.0 · Messages.parse adds the named parameter thread"
description: "Is your wrapper still reading the old script? Compare Messages.parse in anthropic 2.1.0 and 2.2.0. The newer signature names thread explicitly."
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/anthropic/2.2.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 anthropic 2.1.0 升到 2.2.0，thread 出现在 Messages.parse 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.2.0

Compare the signature of `anthropic.resources.beta.messages.messages.Messages.parse` in 2.1.0 and 2.2.0. Start with the arguments your application passes by name.

- New named parameters · `thread`

## Inspect both wheels

The comparison uses `anthropic-2.1.0-py3-none-any.whl` and `anthropic-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-2.1.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
python inspect_ai_wheel.py "anthropic-2.2.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
```

[PyPI · 2.1.0 · 2026-10-21](https://pypi.org/project/anthropic/2.1.0/#files) · [PyPI · 2.2.0 · 2026-10-23](https://pypi.org/project/anthropic/2.2.0/#files)

## A regression check for your project

Take a working 2.1.0 call to `parse` and repeat it on 2.2.0 with the same arguments. Then pass `thread` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.2.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`anthropic.resources.beta.messages.messages.Messages.parse` gained `thread` with a default in 2.2.0. I would first replay the call used in 2.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `parse` use when you omit `thread` in 2.2.0? Which observable result would you compare with 2.1.0?
