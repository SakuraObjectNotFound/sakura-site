---
title: "datasets 5.1.0 · distributed.split_dataset_by_node adds the named parameter strategy"
description: "Another named slot. Does your call actually need to fill it? datasets 5.1.0 adds strategy to the named parameters of distributed.split_dataset_by_node compared with 5.0.1."
pubDate: 2026-10-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-05", "source": "https://pypi.org/project/datasets/5.1.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？datasets 5.0.1 → 5.1.0，distributed.split_dataset_by_node 新增显式参数 strategy。"
updatedDate: 2026-12-12
---

## Comparing 5.0.1 with 5.1.0

Compare the signature of `datasets.distributed.split_dataset_by_node` in 5.0.1 and 5.1.0. Start with the arguments your application passes by name.

- New named parameters · `strategy`

## Inspect both wheels

The comparison uses `datasets-5.0.1-py3-none-any.whl` and `datasets-5.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-5.0.1-py3-none-any.whl" "datasets.distributed.split_dataset_by_node"
python inspect_ai_wheel.py "datasets-5.1.0-py3-none-any.whl" "datasets.distributed.split_dataset_by_node"
```

[PyPI · 5.0.1 · 2026-07-28](https://pypi.org/project/datasets/5.0.1/#files) · [PyPI · 5.1.0 · 2026-10-05](https://pypi.org/project/datasets/5.1.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`datasets.distributed.split_dataset_by_node` gained `strategy` with a default in 5.1.0. I would first replay the call used in 5.0.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `split_dataset_by_node` use when you omit `strategy` in 5.1.0? Which observable result would you compare with 5.0.1?
