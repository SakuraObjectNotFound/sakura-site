---
title: "supervision 0.31.3 · yolo.save_yolo_annotations adds the named parameter ignore_crowd"
description: "Comparing the 0.31.2 and 0.31.3 Python distributions reveals a change to yolo.save_yolo_annotations. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/supervision/0.31.3/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.31.2 和 0.31.3 两份 Python 发行文件，yolo.save_yolo_annotations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.31.2 with 0.31.3

Compare the signature of `supervision.dataset.formats.yolo.save_yolo_annotations` in 0.31.2 and 0.31.3. Start with the arguments your application passes by name.

- New named parameters · `ignore_crowd`, `merge_segments`

## Inspect both wheels

The comparison uses `supervision-0.31.2-py3-none-any.whl` and `supervision-0.31.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "supervision-0.31.2-py3-none-any.whl" "supervision.dataset.formats.yolo.save_yolo_annotations"
python inspect_ai_wheel.py "supervision-0.31.3-py3-none-any.whl" "supervision.dataset.formats.yolo.save_yolo_annotations"
```

[PyPI · 0.31.2 · 2026-10-24](https://pypi.org/project/supervision/0.31.2/#files) · [PyPI · 0.31.3 · 2026-10-28](https://pypi.org/project/supervision/0.31.3/#files)

## A regression check for your project

Take a working 0.31.2 call to `save_yolo_annotations` and repeat it on 0.31.3 with the same arguments. Then pass `ignore_crowd` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.31.3.

[This month in AI](/ai/month/2026-10/)

## Reflections

`supervision.dataset.formats.yolo.save_yolo_annotations` gained `ignore_crowd` with a default in 0.31.3. I would first replay the call used in 0.31.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `supervision.dataset.formats.yolo.save_yolo_annotations`? What test would tell you whether it still controls `ignore_crowd` after the move from 0.31.2 to 0.31.3?
