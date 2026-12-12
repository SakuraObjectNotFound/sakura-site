---
title: "datasets 5.2.0 · json.get_json_field_path_from_pyarrow_json_error adds the named parameter examples"
description: "Comparing the 5.1.0 and 5.2.0 Python distributions reveals a change to json.get_json_field_path_from_pyarrow_json_error. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/datasets/5.2.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 datasets 的 5.1.0 和 5.2.0 两份 Python 发行文件，json.get_json_field_path_from_pyarrow_json_error 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.1.0 with 5.2.0

Compare the signature of `datasets.utils.json.get_json_field_path_from_pyarrow_json_error` in 5.1.0 and 5.2.0. Start with the arguments your application passes by name.

- New named parameters · `examples`

## Inspect both wheels

The comparison uses `datasets-5.1.0-py3-none-any.whl` and `datasets-5.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-5.1.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
python inspect_ai_wheel.py "datasets-5.2.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
```

[PyPI · 5.1.0 · 2026-10-05](https://pypi.org/project/datasets/5.1.0/#files) · [PyPI · 5.2.0 · 2026-11-09](https://pypi.org/project/datasets/5.2.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `examples` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_json_field_path_from_pyarrow_json_error` use when you omit `examples` in 5.2.0? Which observable result would you compare with 5.1.0?
