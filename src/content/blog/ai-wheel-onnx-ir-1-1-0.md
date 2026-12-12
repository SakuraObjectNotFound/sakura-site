---
title: "onnx-ir 1.1.0 · external_data.unload_from_model adds the named parameter max_workers"
description: "Comparing the 1.0.0 and 1.1.0 Python distributions reveals a change to external_data.unload_from_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-20", "source": "https://pypi.org/project/onnx-ir/1.1.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnx-ir 的 1.0.0 和 1.1.0 两份 Python 发行文件，external_data.unload_from_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.1.0

Compare the signature of `onnx_ir.external_data.unload_from_model` in 1.0.0 and 1.1.0. Start with the arguments your application passes by name.

- New named parameters · `max_workers`, `max_in_flight_bytes`, `alignment`, `align_threshold`

## Inspect both wheels

The comparison uses `onnx_ir-1.0.0-py3-none-any.whl` and `onnx_ir-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnx_ir-1.0.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
python inspect_ai_wheel.py "onnx_ir-1.1.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
```

[PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/onnx-ir/1.0.0/#files) · [PyPI · 1.1.0 · 2026-10-20](https://pypi.org/project/onnx-ir/1.1.0/#files)

## A regression check for your project

Take a working 1.0.0 call to `unload_from_model` and repeat it on 1.1.0 with the same arguments. Then pass `max_workers` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `max_workers` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `unload_from_model` use when you omit `max_workers` in 1.1.0? Which observable result would you compare with 1.0.0?
