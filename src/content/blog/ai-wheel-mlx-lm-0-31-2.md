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
updatedDate: 2026-12-12
---

## Comparing 0.31.1 with 0.31.2

Compare the signature of `mlx_lm.generate.BatchGenerator.insert` in 0.31.1 and 0.31.2. Start with the arguments your application passes by name.

- New named parameters · `all_tokens`, `state_machines`
- Names found only in the earlier definition · `prompt_checkpoints`

## Inspect both wheels

The comparison uses `mlx_lm-0.31.1-py3-none-any.whl` and `mlx_lm-0.31.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
python inspect_ai_wheel.py "mlx_lm-0.31.2-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
```

[PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files) · [PyPI · 0.31.2 · 2026-04-07](https://pypi.org/project/mlx-lm/0.31.2/#files)

## A regression check for your project

Search your call sites for `prompt_checkpoints`. Trace one value through the wrapper down to `insert`. Test the call with the same input on 0.31.1 and 0.31.2, and check where each version consumes that value.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `all_tokens` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `prompt_checkpoints` go when you replay a call to `insert` against 0.31.2? Check the wrapper as well as the function signature.
