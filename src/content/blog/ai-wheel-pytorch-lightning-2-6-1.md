---
title: "pytorch-lightning 2.6.1 · Fabric.load adds the named parameter weights_only"
description: "A new name in the signature. Check the small print before filling it in. Compare Fabric.load in pytorch-lightning 2.6.0 and 2.6.1. The newer signature names weights_only explicitly."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/pytorch-lightning/2.6.1/#files", "publisher": "pytorch-lightning · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 pytorch-lightning 2.6.0 升到 2.6.1，weights_only 出现在 Fabric.load 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.6.1

Compare the signature of `lightning_fabric.fabric.Fabric.load` in 2.6.0 and 2.6.1. Start with the arguments your application passes by name.

- New named parameters · `weights_only`

## Inspect both wheels

The comparison uses `pytorch_lightning-2.6.0-py3-none-any.whl` and `pytorch_lightning-2.6.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pytorch_lightning-2.6.0-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
python inspect_ai_wheel.py "pytorch_lightning-2.6.1-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
```

[PyPI · 2.6.0 · 2025-11-28](https://pypi.org/project/pytorch-lightning/2.6.0/#files) · [PyPI · 2.6.1 · 2026-01-30](https://pypi.org/project/pytorch-lightning/2.6.1/#files)

## A regression check for your project

Take a working 2.6.0 call to `load` and repeat it on 2.6.1 with the same arguments. Then pass `weights_only` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.1.

[This month in AI](/ai/month/2026-01/)

## Reflections

`lightning_fabric.fabric.Fabric.load` gained `weights_only` with a default in pytorch-lightning 2.6.1. I would first replay the call used in 2.6.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

When you resume training, where can you check which value of `weights_only` reaches `Fabric.load`? If the trainer supplies a value, does the lower-level default matter?
