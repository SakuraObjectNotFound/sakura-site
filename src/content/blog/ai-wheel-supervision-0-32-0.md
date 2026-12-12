---
title: "supervision 0.32.0 · coco.load_coco_annotations adds the named parameter mask_rasterizer"
description: "Comparing the 0.31.7 and 0.32.0 Python distributions reveals a change to coco.load_coco_annotations. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-18", "source": "https://pypi.org/project/supervision/0.32.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.31.7 和 0.32.0 两份 Python 发行文件，coco.load_coco_annotations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.31.7 with 0.32.0

Compare the signature of `supervision.dataset.formats.coco.load_coco_annotations` in 0.31.7 and 0.32.0. Start with the arguments your application passes by name.

- New named parameters · `mask_rasterizer`

## Inspect both wheels

The comparison uses `supervision-0.31.7-py3-none-any.whl` and `supervision-0.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.31.7-py3-none-any.whl" "supervision.dataset.formats.coco.load_coco_annotations"
python inspect_ai_wheel.py "supervision-0.32.0-py3-none-any.whl" "supervision.dataset.formats.coco.load_coco_annotations"
```

[PyPI · 0.31.7 · 2026-11-11](https://pypi.org/project/supervision/0.31.7/#files) · [PyPI · 0.32.0 · 2026-11-18](https://pypi.org/project/supervision/0.32.0/#files)

## A regression check for your project

Take a working 0.31.7 call to `load_coco_annotations` and repeat it on 0.32.0 with the same arguments. Then pass `mask_rasterizer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.32.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `mask_rasterizer` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_coco_annotations` use when you omit `mask_rasterizer` in 0.32.0? Which observable result would you compare with 0.31.7?
