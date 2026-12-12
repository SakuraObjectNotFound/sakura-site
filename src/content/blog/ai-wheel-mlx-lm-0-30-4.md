---
title: "mlx-lm 0.30.4 · ssm.ssm_attn adds the named parameter lengths"
description: "Comparing the 0.30.2 and 0.30.4 Python distributions reveals a change to ssm.ssm_attn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-19", "source": "https://pypi.org/project/mlx-lm/0.30.4/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-lm 的 0.30.2 和 0.30.4 两份 Python 发行文件，ssm.ssm_attn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_lm.models.ssm.ssm_attn` shows the following differences.

- New named parameters · `lengths`

## How to check the evidence

The comparison uses `mlx_lm-0.30.2-py3-none-any.whl` and `mlx_lm-0.30.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.2-py3-none-any.whl" "mlx_lm.models.ssm.ssm_attn"
python inspect_ai_wheel.py "mlx_lm-0.30.4-py3-none-any.whl" "mlx_lm.models.ssm.ssm_attn"
```

[PyPI · 0.30.2 · 2026-01-06](https://pypi.org/project/mlx-lm/0.30.2/#files) · [PyPI · 0.30.4 · 2026-01-19](https://pypi.org/project/mlx-lm/0.30.4/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `lengths` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
