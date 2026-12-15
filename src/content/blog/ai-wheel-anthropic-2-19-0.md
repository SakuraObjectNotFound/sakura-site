---
title: "anthropic 2.19.0 · Sessions.create adds the named parameter async_tools"
description: "Compare Sessions.create in anthropic 2.18.0 and 2.19.0. The newer signature names async_tools explicitly. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/anthropic/2.19.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "从 anthropic 2.18.0 升到 2.19.0，async_tools 出现在 Sessions.create 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 2.18.0 with 2.19.0

Compare the signature of `anthropic.resources.beta.sessions.sessions.Sessions.create` in 2.18.0 and 2.19.0. Start with the arguments your application passes by name.

- New named parameters · `async_tools`

## Inspect both wheels

The comparison uses `anthropic-2.18.0-py3-none-any.whl` and `anthropic-2.19.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-2.18.0-py3-none-any.whl" "anthropic.resources.beta.sessions.sessions.Sessions.create"
python inspect_ai_wheel.py "anthropic-2.19.0-py3-none-any.whl" "anthropic.resources.beta.sessions.sessions.Sessions.create"
```

[PyPI · 2.18.0 · 2026-12-07](https://pypi.org/project/anthropic/2.18.0/#files) · [PyPI · 2.19.0 · 2026-12-09](https://pypi.org/project/anthropic/2.19.0/#files)

## A regression check for your project

Take a working 2.18.0 call to `create` and repeat it on 2.19.0 with the same arguments. Then pass `async_tools` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.19.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`anthropic.resources.beta.sessions.sessions.Sessions.create` gained `async_tools` with a default in 2.19.0. I would first replay the call used in 2.18.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `async_tools` in 2.19.0? Which observable result would you compare with 2.18.0?
