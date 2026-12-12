---
title: "skorch 1.4.0 · NeuralNet.fit_loop adds the named parameter _routing_method"
description: "Comparing the 1.3.1 and 1.4.0 Python distributions reveals a change to NeuralNet.fit_loop. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/skorch/1.4.0/#files", "publisher": "skorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 skorch 的 1.3.1 和 1.4.0 两份 Python 发行文件，NeuralNet.fit_loop 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.3.1 with 1.4.0

Compare the signature of `skorch.net.NeuralNet.fit_loop` in 1.3.1 and 1.4.0. Start with the arguments your application passes by name.

- New named parameters · `_routing_method`

## Inspect both wheels

The comparison uses `skorch-1.3.1-py3-none-any.whl` and `skorch-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "skorch-1.3.1-py3-none-any.whl" "skorch.net.NeuralNet.fit_loop"
python inspect_ai_wheel.py "skorch-1.4.0-py3-none-any.whl" "skorch.net.NeuralNet.fit_loop"
```

[PyPI · 1.3.1 · 2025-12-22](https://pypi.org/project/skorch/1.3.1/#files) · [PyPI · 1.4.0 · 2026-05-14](https://pypi.org/project/skorch/1.4.0/#files)

## A regression check for your project

Take a working 1.3.1 call to `fit_loop` and repeat it on 1.4.0 with the same arguments. Then pass `_routing_method` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.4.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`skorch.net.NeuralNet.fit_loop` gained `_routing_method` with a default in 1.4.0. I would first replay the call used in 1.3.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `fit_loop` use when you omit `_routing_method` in 1.4.0? Which observable result would you compare with 1.3.1?
