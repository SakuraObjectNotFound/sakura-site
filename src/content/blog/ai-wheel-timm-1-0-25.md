---
title: "timm 1.0.25 · adamp.projection adds the named parameter caution"
description: "This name now answers roll call in the signature. timm 1.0.25 adds caution to the named parameters of adamp.projection compared with 1.0.24."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/timm/1.0.25/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。timm 1.0.24 → 1.0.25，adamp.projection 新增显式参数 caution。"
updatedDate: 2026-12-12
---

## Comparing 1.0.24 with 1.0.25

Compare the signature of `timm.optim.adamp.projection` in 1.0.24 and 1.0.25. Start with the arguments your application passes by name.

- New named parameters · `caution`

## Inspect both wheels

The comparison uses `timm-1.0.24-py3-none-any.whl` and `timm-1.0.25-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.24-py3-none-any.whl" "timm.optim.adamp.projection"
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.optim.adamp.projection"
```

[PyPI · 1.0.24 · 2026-01-07](https://pypi.org/project/timm/1.0.24/#files) · [PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files)

## A regression check for your project

Take a working 1.0.24 call to `projection` and repeat it on 1.0.25 with the same arguments. Then pass `caution` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.25.

[This month in AI](/ai/month/2026-02/)

## Reflections

`timm.optim.adamp.projection` gained `caution` with a default in 1.0.25. I would first replay the call used in 1.0.24, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `projection` use when you omit `caution` in 1.0.25? Which observable result would you compare with 1.0.24?
