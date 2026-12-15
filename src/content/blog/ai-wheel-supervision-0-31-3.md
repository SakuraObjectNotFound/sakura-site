---
title: "supervision 0.31.3 · yolo.save_yolo_annotations adds the named parameter ignore_crowd"
description: "Start this round of spot the difference inside the parentheses. yolo.save_yolo_annotations names ignore_crowd explicitly in supervision 0.31.3. The 0.31.2 signature leaves it off the list."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/supervision/0.31.3/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。yolo.save_yolo_annotations 在 supervision 0.31.3 明列了 ignore_crowd，0.31.2 的签名没列这一项。"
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
