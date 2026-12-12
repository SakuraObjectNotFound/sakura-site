---
title: "mlx-vlm 0.7.11 · app.get_cached_model adds the named parameter revision"
description: "Comparing the 0.7.10 and 0.7.11 Python distributions reveals a change to app.get_cached_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/mlx-vlm/0.7.11/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.7.10 和 0.7.11 两份 Python 发行文件，app.get_cached_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.7.10 with 0.7.11

Compare the signature of `mlx_vlm.server.app.get_cached_model` in 0.7.10 and 0.7.11. Start with the arguments your application passes by name.

- New named parameters · `revision`

## Inspect both wheels

The comparison uses `mlx_vlm-0.7.10-py3-none-any.whl` and `mlx_vlm-0.7.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.7.10-py3-none-any.whl" "mlx_vlm.server.app.get_cached_model"
python inspect_ai_wheel.py "mlx_vlm-0.7.11-py3-none-any.whl" "mlx_vlm.server.app.get_cached_model"
```

[PyPI · 0.7.10 · 2026-10-21](https://pypi.org/project/mlx-vlm/0.7.10/#files) · [PyPI · 0.7.11 · 2026-10-28](https://pypi.org/project/mlx-vlm/0.7.11/#files)

## A regression check for your project

Take a working 0.7.10 call to `get_cached_model` and repeat it on 0.7.11 with the same arguments. Then pass `revision` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.7.11.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `revision` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_cached_model` use when you omit `revision` in 0.7.11? Which observable result would you compare with 0.7.10?
