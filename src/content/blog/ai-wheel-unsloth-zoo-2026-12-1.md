---
title: "unsloth-zoo 2026.12.1 · matmul.lane_qmm_geometry adds the named parameter bits"
description: "Comparing the 2026.11.13 and 2026.12.1 Python distributions reveals a change to matmul.lane_qmm_geometry. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/unsloth-zoo/2026.12.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.11.13 和 2026.12.1 两份 Python 发行文件，matmul.lane_qmm_geometry 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.11.13 with 2026.12.1

Compare the signature of `unsloth_zoo.mlx.matmul.lane_qmm_geometry` in 2026.11.13 and 2026.12.1. Start with the arguments your application passes by name.

- New named parameters · `bits`, `dtype`, `reader`, `codes`
- New names without a default · `bits`, `dtype`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.11.13-py3-none-any.whl` and `unsloth_zoo-2026.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.11.13-py3-none-any.whl" "unsloth_zoo.mlx.matmul.lane_qmm_geometry"
python inspect_ai_wheel.py "unsloth_zoo-2026.12.1-py3-none-any.whl" "unsloth_zoo.mlx.matmul.lane_qmm_geometry"
```

[PyPI · 2026.11.13 · 2026-11-30](https://pypi.org/project/unsloth-zoo/2026.11.13/#files) · [PyPI · 2026.12.1 · 2026-12-04](https://pypi.org/project/unsloth-zoo/2026.12.1/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `bits` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `bits`? What should happen if it reaches `lane_qmm_geometry` without that value?
