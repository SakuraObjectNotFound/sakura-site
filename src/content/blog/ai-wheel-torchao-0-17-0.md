---
title: "torchao 0.17.0 · kernels.triton_fp8_blockwise_act_quant_lhs_kernel adds the named parameter FP8_MAX"
description: "Comparing the 0.16.0 and 0.17.0 Python distributions reveals a change to kernels.triton_fp8_blockwise_act_quant_lhs_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/torchao/0.17.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchao 的 0.16.0 和 0.17.0 两份 Python 发行文件，kernels.triton_fp8_blockwise_act_quant_lhs_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel` shows the following differences.

- New named parameters · `FP8_MAX`
- New names without a default · `FP8_MAX`

## How to check the evidence

The comparison uses `torchao-0.16.0-py3-none-any.whl` and `torchao-0.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
python inspect_ai_wheel.py "torchao-0.17.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
```

[PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files) · [PyPI · 0.17.0 · 2026-03-30](https://pypi.org/project/torchao/0.17.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `FP8_MAX` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
