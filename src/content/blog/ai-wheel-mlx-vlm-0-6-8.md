---
title: "mlx-vlm 0.6.8 · convert.convert adds the named parameter quant_method"
description: "Comparing the 0.6.7 and 0.6.8 Python distributions reveals a change to convert.convert. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/mlx-vlm/0.6.8/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.6.7 和 0.6.8 两份 Python 发行文件，convert.convert 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_vlm.convert.convert` shows the following differences.

- New named parameters · `quant_method`, `calibration`, `calibration_data`

## How to check the evidence

The comparison uses `mlx_vlm-0.6.7-py3-none-any.whl` and `mlx_vlm-0.6.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.7-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.8-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.7 · 2026-07-23](https://pypi.org/project/mlx-vlm/0.6.7/#files) · [PyPI · 0.6.8 · 2026-07-27](https://pypi.org/project/mlx-vlm/0.6.8/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `quant_method` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
