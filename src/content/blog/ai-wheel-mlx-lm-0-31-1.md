---
title: "mlx-lm 0.31.1 · sample_utils.make_logits_processors adds the named parameter presence_penalty"
description: "Comparing the 0.30.7 and 0.31.1 Python distributions reveals a change to sample_utils.make_logits_processors. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/mlx-lm/0.31.1/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-lm 的 0.30.7 和 0.31.1 两份 Python 发行文件，sample_utils.make_logits_processors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.30.7 with 0.31.1

Compare the signature of `mlx_lm.sample_utils.make_logits_processors` in 0.30.7 and 0.31.1. Start with the arguments your application passes by name.

- New named parameters · `presence_penalty`, `presence_context_size`, `frequency_penalty`, `frequency_context_size`

## Inspect both wheels

The comparison uses `mlx_lm-0.30.7-py3-none-any.whl` and `mlx_lm-0.31.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.7-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
```

[PyPI · 0.30.7 · 2026-02-12](https://pypi.org/project/mlx-lm/0.30.7/#files) · [PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files)

## A regression check for your project

Take a working 0.30.7 call to `make_logits_processors` and repeat it on 0.31.1 with the same arguments. Then pass `presence_penalty` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.31.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `presence_penalty` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `make_logits_processors` use when you omit `presence_penalty` in 0.31.1? Which observable result would you compare with 0.30.7?
