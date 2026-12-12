---
title: "mlx-lm 0.32.0 · generate.batch_generate adds the named parameter return_token_ids"
description: "Comparing the 0.31.3 and 0.32.0 Python distributions reveals a change to generate.batch_generate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-01", "source": "https://pypi.org/project/mlx-lm/0.32.0/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-lm 的 0.31.3 和 0.32.0 两份 Python 发行文件，generate.batch_generate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.31.3 with 0.32.0

Compare the signature of `mlx_lm.generate.batch_generate` in 0.31.3 and 0.32.0. Start with the arguments your application passes by name.

- New named parameters · `return_token_ids`, `return_logprobs`

## Inspect both wheels

The comparison uses `mlx_lm-0.31.3-py3-none-any.whl` and `mlx_lm-0.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.31.3-py3-none-any.whl" "mlx_lm.generate.batch_generate"
python inspect_ai_wheel.py "mlx_lm-0.32.0-py3-none-any.whl" "mlx_lm.generate.batch_generate"
```

[PyPI · 0.31.3 · 2026-04-22](https://pypi.org/project/mlx-lm/0.31.3/#files) · [PyPI · 0.32.0 · 2026-10-01](https://pypi.org/project/mlx-lm/0.32.0/#files)

## A regression check for your project

Take a working 0.31.3 call to `batch_generate` and repeat it on 0.32.0 with the same arguments. Then pass `return_token_ids` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.32.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `return_token_ids` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `batch_generate` use when you omit `return_token_ids` in 0.32.0? Which observable result would you compare with 0.31.3?
