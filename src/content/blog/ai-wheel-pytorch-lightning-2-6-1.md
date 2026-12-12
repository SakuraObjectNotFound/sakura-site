---
title: "pytorch-lightning 2.6.1 · Fabric.load adds the named parameter weights_only"
description: "Comparing the 2.6.0 and 2.6.1 Python distributions reveals a change to Fabric.load. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/pytorch-lightning/2.6.1/#files", "publisher": "pytorch-lightning · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 pytorch-lightning 的 2.6.0 和 2.6.1 两份 Python 发行文件，Fabric.load 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.6.1

Compare the signature of `lightning_fabric.fabric.Fabric.load` in 2.6.0 and 2.6.1. Start with the arguments your application passes by name.

- New named parameters · `weights_only`

## Inspect both wheels

The comparison uses `pytorch_lightning-2.6.0-py3-none-any.whl` and `pytorch_lightning-2.6.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pytorch_lightning-2.6.0-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
python inspect_ai_wheel.py "pytorch_lightning-2.6.1-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
```

[PyPI · 2.6.0 · 2025-11-28](https://pypi.org/project/pytorch-lightning/2.6.0/#files) · [PyPI · 2.6.1 · 2026-01-30](https://pypi.org/project/pytorch-lightning/2.6.1/#files)

## A regression check for your project

Take a working 2.6.0 call to `load` and repeat it on 2.6.1 with the same arguments. Then pass `weights_only` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.1.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `weights_only` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load` use when you omit `weights_only` in 2.6.1? Which observable result would you compare with 2.6.0?
