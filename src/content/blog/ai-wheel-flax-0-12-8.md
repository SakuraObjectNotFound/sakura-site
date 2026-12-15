---
title: "flax 0.12.8 · graphlib.clone adds the named parameter arrays"
description: "Compare graphlib.clone in flax 0.12.7 and 0.12.8. The newer signature names arrays explicitly. Meet the new arrival. Did it bring a default?"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/flax/0.12.8/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 flax 0.12.7 升到 0.12.8，arrays 出现在 graphlib.clone 的显式形参里。升级前先认认这位新同事，它有默认值吗？"
updatedDate: 2026-12-12
---

## Comparing 0.12.7 with 0.12.8

Compare the signature of `flax.nnx.graphlib.clone` in 0.12.7 and 0.12.8. Start with the arguments your application passes by name.

- New named parameters · `arrays`

## Inspect both wheels

The comparison uses `flax-0.12.7-py3-none-any.whl` and `flax-0.12.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.clone"
python inspect_ai_wheel.py "flax-0.12.8-py3-none-any.whl" "flax.nnx.graphlib.clone"
```

[PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files) · [PyPI · 0.12.8 · 2026-07-20](https://pypi.org/project/flax/0.12.8/#files)

## A regression check for your project

Take a working 0.12.7 call to `clone` and repeat it on 0.12.8 with the same arguments. Then pass `arrays` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.12.8.

[This month in AI](/ai/month/2026-07/)

## Reflections

`flax.nnx.graphlib.clone` gained `arrays` with a default in 0.12.8. I would first replay the call used in 0.12.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `clone` use when you omit `arrays` in 0.12.8? Which observable result would you compare with 0.12.7?
