---
title: "timm 1.0.30 · naflexvit.get_block_fn adds the named parameter block_idx"
description: "Comparing the 1.0.29 and 1.0.30 Python distributions reveals a change to naflexvit.get_block_fn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/timm/1.0.30/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.29 和 1.0.30 两份 Python 发行文件，naflexvit.get_block_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.29 with 1.0.30

Compare the signature of `timm.models.naflexvit.get_block_fn` in 1.0.29 and 1.0.30. Start with the arguments your application passes by name.

- New named parameters · `block_idx`

## Inspect both wheels

The comparison uses `timm-1.0.29-py3-none-any.whl` and `timm-1.0.30-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.models.naflexvit.get_block_fn"
python inspect_ai_wheel.py "timm-1.0.30-py3-none-any.whl" "timm.models.naflexvit.get_block_fn"
```

[PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files) · [PyPI · 1.0.30 · 2026-09-22](https://pypi.org/project/timm/1.0.30/#files)

## A regression check for your project

Take a working 1.0.29 call to `get_block_fn` and repeat it on 1.0.30 with the same arguments. Then pass `block_idx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.30.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `block_idx` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_block_fn` use when you omit `block_idx` in 1.0.30? Which observable result would you compare with 1.0.29?
