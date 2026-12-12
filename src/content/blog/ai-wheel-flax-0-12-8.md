---
title: "flax 0.12.8 · graphlib.clone adds the named parameter arrays"
description: "Comparing the 0.12.7 and 0.12.8 Python distributions reveals a change to graphlib.clone. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/flax/0.12.8/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.7 和 0.12.8 两份 Python 发行文件，graphlib.clone 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.7 with 0.12.8

Compare the signature of `flax.nnx.graphlib.clone` in 0.12.7 and 0.12.8. Start with the arguments your application passes by name.

- New named parameters · `arrays`

## Inspect both wheels

The comparison uses `flax-0.12.7-py3-none-any.whl` and `flax-0.12.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.clone"
python inspect_ai_wheel.py "flax-0.12.8-py3-none-any.whl" "flax.nnx.graphlib.clone"
```

[PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files) · [PyPI · 0.12.8 · 2026-07-20](https://pypi.org/project/flax/0.12.8/#files)

## A regression check for your project

Take a working 0.12.7 call to `clone` and repeat it on 0.12.8 with the same arguments. Then pass `arrays` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.12.8.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `arrays` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `clone` use when you omit `arrays` in 0.12.8? Which observable result would you compare with 0.12.7?
