---
title: "zai-sdk 0.2.3 · Completions.create adds the named parameter reasoning_effort"
description: "Completions.create names reasoning_effort explicitly in zai-sdk 0.2.3. The 0.2.2 signature leaves it off the list. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-06-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-16", "source": "https://pypi.org/project/zai-sdk/0.2.3/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Completions.create 在 zai-sdk 0.2.3 明列了 reasoning_effort，0.2.2 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 0.2.2 with 0.2.3

Compare the signature of `zai.api_resource.chat.completions.Completions.create` in 0.2.2 and 0.2.3. Start with the arguments your application passes by name.

- New named parameters · `reasoning_effort`

## Inspect both wheels

The comparison uses `zai_sdk-0.2.2-py3-none-any.whl` and `zai_sdk-0.2.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.2-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.3-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
```

[PyPI · 0.2.2 · 2026-02-02](https://pypi.org/project/zai-sdk/0.2.2/#files) · [PyPI · 0.2.3 · 2026-06-16](https://pypi.org/project/zai-sdk/0.2.3/#files)

## A regression check for your project

Take a working 0.2.2 call to `create` and repeat it on 0.2.3 with the same arguments. Then pass `reasoning_effort` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.2.3.

[This month in AI](/ai/month/2026-06/)

## Reflections

`zai.api_resource.chat.completions.Completions.create` gained `reasoning_effort` with a default in 0.2.3. I would first replay the call used in 0.2.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `reasoning_effort` in 0.2.3? Which observable result would you compare with 0.2.2?
