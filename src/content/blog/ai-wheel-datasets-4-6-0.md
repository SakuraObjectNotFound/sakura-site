---
title: "datasets 4.6.0 · Dataset.from_parquet adds the named parameter filters"
description: "A new name in the signature. Check the small print before filling it in. datasets 4.6.0 adds filters to the named parameters of Dataset.from_parquet compared with 4.5.0."
pubDate: 2026-02-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-25", "source": "https://pypi.org/project/datasets/4.6.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。datasets 4.5.0 → 4.6.0，Dataset.from_parquet 新增显式参数 filters。"
updatedDate: 2026-12-12
---

## Comparing 4.5.0 with 4.6.0

Compare the signature of `datasets.arrow_dataset.Dataset.from_parquet` in 4.5.0 and 4.6.0. Start with the arguments your application passes by name.

- New named parameters · `filters`, `fragment_scan_options`, `on_bad_files`

## Inspect both wheels

The comparison uses `datasets-4.5.0-py3-none-any.whl` and `datasets-4.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
python inspect_ai_wheel.py "datasets-4.6.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
```

[PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files) · [PyPI · 4.6.0 · 2026-02-25](https://pypi.org/project/datasets/4.6.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`datasets.arrow_dataset.Dataset.from_parquet` gained `filters` with a default in 4.6.0. I would first replay the call used in 4.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `datasets.arrow_dataset.Dataset.from_parquet`? What test would tell you whether it still controls `filters` after the move from 4.5.0 to 4.6.0?
