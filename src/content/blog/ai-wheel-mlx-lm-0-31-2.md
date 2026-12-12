---
title: "mlx-lm 0.31.2 · BatchGenerator.insert adds the named parameter all_tokens"
description: "Comparing the 0.31.1 and 0.31.2 Python distributions reveals a change to BatchGenerator.insert. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/mlx-lm/0.31.2/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-lm 的 0.31.1 和 0.31.2 两份 Python 发行文件，BatchGenerator.insert 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_lm.generate.BatchGenerator.insert` shows the following differences.

- New named parameters · `all_tokens`, `state_machines`
- Names found only in the earlier definition · `prompt_checkpoints`

## How to check the evidence

The comparison uses `mlx_lm-0.31.1-py3-none-any.whl` and `mlx_lm-0.31.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
python inspect_ai_wheel.py "mlx_lm-0.31.2-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
```

[PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files) · [PyPI · 0.31.2 · 2026-04-07](https://pypi.org/project/mlx-lm/0.31.2/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `all_tokens` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
