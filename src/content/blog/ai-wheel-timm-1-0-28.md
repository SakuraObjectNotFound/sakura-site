---
title: "timm 1.0.28 · Gemma4VitEncoder.forward_intermediates adds the named parameter output_dict"
description: "Comparing the 1.0.27 and 1.0.28 Python distributions reveals a change to Gemma4VitEncoder.forward_intermediates. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-11", "source": "https://pypi.org/project/timm/1.0.28/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.27 和 1.0.28 两份 Python 发行文件，Gemma4VitEncoder.forward_intermediates 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates` shows the following differences.

- New named parameters · `output_dict`

## How to check the evidence

The comparison uses `timm-1.0.27-py3-none-any.whl` and `timm-1.0.28-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.27-py3-none-any.whl" "timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates"
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates"
```

[PyPI · 1.0.27 · 2026-05-08](https://pypi.org/project/timm/1.0.27/#files) · [PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `output_dict` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?
