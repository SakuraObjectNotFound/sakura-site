---
title: "mlx-vlm 0.8.0 · utils.load_model adds the named parameter sharding_group"
description: "Comparing the 0.7.12 and 0.8.0 Python distributions reveals a change to utils.load_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/mlx-vlm/0.8.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.7.12 和 0.8.0 两份 Python 发行文件，utils.load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.7.12 with 0.8.0

Compare the signature of `mlx_vlm.utils.load_model` in 0.7.12 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `sharding_group`, `progress_callback`

## Inspect both wheels

The comparison uses `mlx_vlm-0.7.12-py3-none-any.whl` and `mlx_vlm-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.7.12-py3-none-any.whl" "mlx_vlm.utils.load_model"
python inspect_ai_wheel.py "mlx_vlm-0.8.0-py3-none-any.whl" "mlx_vlm.utils.load_model"
```

[PyPI · 0.7.12 · 2026-11-04](https://pypi.org/project/mlx-vlm/0.7.12/#files) · [PyPI · 0.8.0 · 2026-11-16](https://pypi.org/project/mlx-vlm/0.8.0/#files)

## A regression check for your project

Take a working 0.7.12 call to `load_model` and repeat it on 0.8.0 with the same arguments. Then pass `sharding_group` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.8.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `sharding_group` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_model` use when you omit `sharding_group` in 0.8.0? Which observable result would you compare with 0.7.12?
