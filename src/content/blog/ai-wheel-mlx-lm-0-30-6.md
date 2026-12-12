---
title: "mlx-lm 0.30.6 · BatchGenerator.remove adds the named parameter return_prompt_caches"
description: "Comparing the 0.30.5 and 0.30.6 Python distributions reveals a change to BatchGenerator.remove. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://pypi.org/project/mlx-lm/0.30.6/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-lm 的 0.30.5 和 0.30.6 两份 Python 发行文件，BatchGenerator.remove 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_lm.generate.BatchGenerator.remove` shows the following differences.

- New named parameters · `return_prompt_caches`

## How to check the evidence

The comparison uses `mlx_lm-0.30.5-py3-none-any.whl` and `mlx_lm-0.30.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.5-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.remove"
python inspect_ai_wheel.py "mlx_lm-0.30.6-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.remove"
```

[PyPI · 0.30.5 · 2026-01-25](https://pypi.org/project/mlx-lm/0.30.5/#files) · [PyPI · 0.30.6 · 2026-02-04](https://pypi.org/project/mlx-lm/0.30.6/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `return_prompt_caches` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
