---
title: "openai 2.37.0 · Responses.compact adds the named parameter service_tier"
description: "Responses.compact names service_tier explicitly in openai 2.37.0. The 2.36.0 signature leaves it off the list. Overlay both signatures and this name pops out."
pubDate: 2026-05-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-15", "source": "https://pypi.org/project/openai/2.37.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Responses.compact 在 openai 2.37.0 明列了 service_tier，2.36.0 的签名没列这一项。把两版签名叠在一起，这个名字就冒出来了。"
updatedDate: 2026-12-12
---

## Comparing 2.36.0 with 2.37.0

Compare the signature of `openai.resources.responses.responses.Responses.compact` in 2.36.0 and 2.37.0. Start with the arguments your application passes by name.

- New named parameters · `service_tier`

## Inspect both wheels

The comparison uses `openai-2.36.0-py3-none-any.whl` and `openai-2.37.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai-2.36.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-2.37.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 2.36.0 · 2026-05-07](https://pypi.org/project/openai/2.36.0/#files) · [PyPI · 2.37.0 · 2026-05-15](https://pypi.org/project/openai/2.37.0/#files)

## A regression check for your project

Take a working 2.36.0 call to `compact` and repeat it on 2.37.0 with the same arguments. Then pass `service_tier` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.37.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`openai.resources.responses.responses.Responses.compact` gained `service_tier` with a default in 2.37.0. I would first replay the call used in 2.36.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `compact` use when you omit `service_tier` in 2.37.0? Which observable result would you compare with 2.36.0?
