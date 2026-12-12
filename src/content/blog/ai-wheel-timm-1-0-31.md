---
title: "timm 1.0.31 · vision_transformer.checkpoint_filter_fn adds the named parameter align_corners"
description: "Comparing the 1.0.30 and 1.0.31 Python distributions reveals a change to vision_transformer.checkpoint_filter_fn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/timm/1.0.31/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.30 和 1.0.31 两份 Python 发行文件，vision_transformer.checkpoint_filter_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.30 with 1.0.31

Compare the signature of `timm.models.vision_transformer.checkpoint_filter_fn` in 1.0.30 and 1.0.31. Start with the arguments your application passes by name.

- New named parameters · `align_corners`

## Inspect both wheels

The comparison uses `timm-1.0.30-py3-none-any.whl` and `timm-1.0.31-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.30-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
```

[PyPI · 1.0.30 · 2026-09-22](https://pypi.org/project/timm/1.0.30/#files) · [PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files)

## A regression check for your project

Take a working 1.0.30 call to `checkpoint_filter_fn` and repeat it on 1.0.31 with the same arguments. Then pass `align_corners` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.31.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `align_corners` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `checkpoint_filter_fn` use when you omit `align_corners` in 1.0.31? Which observable result would you compare with 1.0.30?
