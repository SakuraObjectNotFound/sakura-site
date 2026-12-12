---
title: "mlx-vlm 0.3.12 · generate.generate_step adds the named parameter sampler"
description: "Comparing the 0.3.11 and 0.3.12 Python distributions reveals a change to generate.generate_step. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-16", "source": "https://pypi.org/project/mlx-vlm/0.3.12/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.3.11 和 0.3.12 两份 Python 发行文件，generate.generate_step 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.3.11 with 0.3.12

Compare the signature of `mlx_vlm.generate.generate_step` in 0.3.11 and 0.3.12. Start with the arguments your application passes by name.

- New named parameters · `sampler`

## Inspect both wheels

The comparison uses `mlx_vlm-0.3.11-py3-none-any.whl` and `mlx_vlm-0.3.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.11-py3-none-any.whl" "mlx_vlm.generate.generate_step"
python inspect_ai_wheel.py "mlx_vlm-0.3.12-py3-none-any.whl" "mlx_vlm.generate.generate_step"
```

[PyPI · 0.3.11 · 2026-02-04](https://pypi.org/project/mlx-vlm/0.3.11/#files) · [PyPI · 0.3.12 · 2026-02-16](https://pypi.org/project/mlx-vlm/0.3.12/#files)

## A regression check for your project

Take a working 0.3.11 call to `generate_step` and repeat it on 0.3.12 with the same arguments. Then pass `sampler` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.12.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `sampler` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate_step` use when you omit `sampler` in 0.3.12? Which observable result would you compare with 0.3.11?
