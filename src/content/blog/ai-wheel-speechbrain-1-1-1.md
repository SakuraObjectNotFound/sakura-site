---
title: "speechbrain 1.1.1 · dataio.load_data_csv adds the named parameter col_types"
description: "speechbrain 1.1.1 adds col_types to the named parameters of dataio.load_data_csv compared with 1.1.0. Start this round of spot the difference inside the parentheses."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/speechbrain/1.1.1/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "speechbrain 1.1.0 → 1.1.1，dataio.load_data_csv 新增显式参数 col_types。这次找不同，从括号里开始。"
updatedDate: 2026-12-12
---

## Comparing 1.1.0 with 1.1.1

Compare the signature of `speechbrain.dataio.dataio.load_data_csv` in 1.1.0 and 1.1.1. Start with the arguments your application passes by name.

- New named parameters · `col_types`

## Inspect both wheels

The comparison uses `speechbrain-1.1.0-py3-none-any.whl` and `speechbrain-1.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
python inspect_ai_wheel.py "speechbrain-1.1.1-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
```

[PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files) · [PyPI · 1.1.1 · 2026-08-27](https://pypi.org/project/speechbrain/1.1.1/#files)

## A regression check for your project

Take a working 1.1.0 call to `load_data_csv` and repeat it on 1.1.1 with the same arguments. Then pass `col_types` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

`speechbrain.dataio.dataio.load_data_csv` gained `col_types` with a default in 1.1.1. I would first replay the call used in 1.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_data_csv` use when you omit `col_types` in 1.1.1? Which observable result would you compare with 1.1.0?
