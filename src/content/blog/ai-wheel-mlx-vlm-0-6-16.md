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
---

## What changed in the distributions

The definition of `mlx_vlm.convert.convert` shows the following differences.

- New named parameters · `mtp`, `mtp_output`

## How to check the evidence

The comparison uses `mlx_vlm-0.6.15-py3-none-any.whl` and `mlx_vlm-0.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.15-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.16-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.15 · 2026-08-18](https://pypi.org/project/mlx-vlm/0.6.15/#files) · [PyPI · 0.6.16 · 2026-08-24](https://pypi.org/project/mlx-vlm/0.6.16/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `mtp` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
