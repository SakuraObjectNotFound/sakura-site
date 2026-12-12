---
title: "lightning-fabric 2.6.1 · Fabric.load adds the named parameter weights_only"
description: "Comparing the 2.6.0 and 2.6.1 Python distributions reveals a change to Fabric.load. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/lightning-fabric/2.6.1/#files", "publisher": "lightning-fabric · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 lightning-fabric 的 2.6.0 和 2.6.1 两份 Python 发行文件，Fabric.load 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.6.1

Compare the signature of `lightning_fabric.fabric.Fabric.load` in 2.6.0 and 2.6.1. Start with the arguments your application passes by name.

- New named parameters · `weights_only`

## Inspect both wheels

The comparison uses `lightning_fabric-2.6.0-py3-none-any.whl` and `lightning_fabric-2.6.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "lightning_fabric-2.6.0-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
python inspect_ai_wheel.py "lightning_fabric-2.6.1-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
```

[PyPI · 2.6.0 · 2025-11-28](https://pypi.org/project/lightning-fabric/2.6.0/#files) · [PyPI · 2.6.1 · 2026-01-30](https://pypi.org/project/lightning-fabric/2.6.1/#files)

## A regression check for your project

Take a working 2.6.0 call to `load` and repeat it on 2.6.1 with the same arguments. Then pass `weights_only` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.1.

[This month in AI](/ai/month/2026-01/)

## Reflections

`lightning_fabric.fabric.Fabric.load` gained `weights_only` with a default in lightning-fabric 2.6.1. I would first replay the call used in 2.6.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Save model parameters and a training step in a test checkpoint you created. Which fields does `Fabric.load` restore when you pass `weights_only` explicitly and when you omit it?
