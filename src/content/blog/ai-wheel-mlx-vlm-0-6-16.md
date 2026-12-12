---
title: "mlx-vlm 0.6.16 · convert.convert adds the named parameter mtp"
description: "Comparing the 0.6.15 and 0.6.16 Python distributions reveals a change to convert.convert. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/mlx-vlm/0.6.16/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.6.15 和 0.6.16 两份 Python 发行文件，convert.convert 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.6.15 with 0.6.16

Compare the signature of `mlx_vlm.convert.convert` in 0.6.15 and 0.6.16. Start with the arguments your application passes by name.

- New named parameters · `mtp`, `mtp_output`

## Inspect both wheels

The comparison uses `mlx_vlm-0.6.15-py3-none-any.whl` and `mlx_vlm-0.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.15-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.16-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.15 · 2026-08-18](https://pypi.org/project/mlx-vlm/0.6.15/#files) · [PyPI · 0.6.16 · 2026-08-24](https://pypi.org/project/mlx-vlm/0.6.16/#files)

## A regression check for your project

Take a working 0.6.15 call to `convert` and repeat it on 0.6.16 with the same arguments. Then pass `mtp` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.16.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `mtp` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `convert` use when you omit `mtp` in 0.6.16? Which observable result would you compare with 0.6.15?
