---
title: "speechbrain 1.1.1 · dataio.load_data_csv adds the named parameter col_types"
description: "Comparing the 1.1.0 and 1.1.1 Python distributions reveals a change to dataio.load_data_csv. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/speechbrain/1.1.1/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 speechbrain 的 1.1.0 和 1.1.1 两份 Python 发行文件，dataio.load_data_csv 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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
