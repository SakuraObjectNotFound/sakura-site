---
title: "timm 1.0.30 · naflexvit.get_block_fn adds the named parameter block_idx"
description: "It’s on the nameplate now. Did your old code ever pass it? timm 1.0.30 adds block_idx to the named parameters of naflexvit.get_block_fn compared with 1.0.29."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/timm/1.0.30/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？timm 1.0.29 → 1.0.30，naflexvit.get_block_fn 新增显式参数 block_idx。"
updatedDate: 2026-12-12
---

## Comparing 1.0.29 with 1.0.30

Compare the signature of `timm.models.naflexvit.get_block_fn` in 1.0.29 and 1.0.30. Start with the arguments your application passes by name.

- New named parameters · `block_idx`

## Inspect both wheels

The comparison uses `timm-1.0.29-py3-none-any.whl` and `timm-1.0.30-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.models.naflexvit.get_block_fn"
python inspect_ai_wheel.py "timm-1.0.30-py3-none-any.whl" "timm.models.naflexvit.get_block_fn"
```

[PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files) · [PyPI · 1.0.30 · 2026-09-22](https://pypi.org/project/timm/1.0.30/#files)

## A regression check for your project

Take a working 1.0.29 call to `get_block_fn` and repeat it on 1.0.30 with the same arguments. Then pass `block_idx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.30.

[This month in AI](/ai/month/2026-09/)

## Reflections

`timm.models.naflexvit.get_block_fn` gained `block_idx` with a default in 1.0.30. I would first replay the call used in 1.0.29, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_block_fn` use when you omit `block_idx` in 1.0.30? Which observable result would you compare with 1.0.29?
