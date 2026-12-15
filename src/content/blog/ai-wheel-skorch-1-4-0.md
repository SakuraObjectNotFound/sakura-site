---
title: "skorch 1.4.0 · NeuralNet.fit_loop adds the named parameter _routing_method"
description: "Another named slot. Does your call actually need to fill it? NeuralNet.fit_loop names _routing_method explicitly in skorch 1.4.0. The 1.3.1 signature leaves it off the list."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/skorch/1.4.0/#files", "publisher": "skorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？NeuralNet.fit_loop 在 skorch 1.4.0 明列了 _routing_method，1.3.1 的签名没列这一项。"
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
