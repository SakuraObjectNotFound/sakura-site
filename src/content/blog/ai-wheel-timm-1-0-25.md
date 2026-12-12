---
title: "timm 1.0.25 · adamp.projection adds the named parameter caution"
description: "Comparing the 1.0.24 and 1.0.25 Python distributions reveals a change to adamp.projection. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/timm/1.0.25/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.24 和 1.0.25 两份 Python 发行文件，adamp.projection 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `timm.optim.adamp.projection` shows the following differences.

- New named parameters · `caution`

## How to check the evidence

The comparison uses `timm-1.0.24-py3-none-any.whl` and `timm-1.0.25-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.24-py3-none-any.whl" "timm.optim.adamp.projection"
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.optim.adamp.projection"
```

[PyPI · 1.0.24 · 2026-01-07](https://pypi.org/project/timm/1.0.24/#files) · [PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `caution` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
