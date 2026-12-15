---
title: "datasets 5.2.0 · json.get_json_field_path_from_pyarrow_json_error adds the named parameter examples"
description: "Is your wrapper still reading the old script? datasets 5.2.0 adds examples to the named parameters of json.get_json_field_path_from_pyarrow_json_error compared with 5.1.0."
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/datasets/5.2.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？datasets 5.1.0 → 5.2.0，json.get_json_field_path_from_pyarrow_json_error 新增显式参数 examples。"
updatedDate: 2026-12-12
---

## Comparing 5.1.0 with 5.2.0

Compare the signature of `datasets.utils.json.get_json_field_path_from_pyarrow_json_error` in 5.1.0 and 5.2.0. Start with the arguments your application passes by name.

- New named parameters · `examples`

## Inspect both wheels

The comparison uses `datasets-5.1.0-py3-none-any.whl` and `datasets-5.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-5.1.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
python inspect_ai_wheel.py "datasets-5.2.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
```

[PyPI · 5.1.0 · 2026-10-05](https://pypi.org/project/datasets/5.1.0/#files) · [PyPI · 5.2.0 · 2026-11-09](https://pypi.org/project/datasets/5.2.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`datasets.utils.json.get_json_field_path_from_pyarrow_json_error` gained `examples` with a default in 5.2.0. I would first replay the call used in 5.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_json_field_path_from_pyarrow_json_error` use when you omit `examples` in 5.2.0? Which observable result would you compare with 5.1.0?
