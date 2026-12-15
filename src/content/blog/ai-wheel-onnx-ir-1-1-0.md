---
title: "onnx-ir 1.1.0 · external_data.unload_from_model adds the named parameter max_workers"
description: "Pairing old code with new docs? Circle this name. external_data.unload_from_model names max_workers explicitly in onnx-ir 1.1.0. The 1.0.0 signature leaves it off the list."
pubDate: 2026-10-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-20", "source": "https://pypi.org/project/onnx-ir/1.1.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。external_data.unload_from_model 在 onnx-ir 1.1.0 明列了 max_workers，1.0.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.1.0

Compare the signature of `onnx_ir.external_data.unload_from_model` in 1.0.0 and 1.1.0. Start with the arguments your application passes by name.

- New named parameters · `max_workers`, `max_in_flight_bytes`, `alignment`, `align_threshold`

## Inspect both wheels

The comparison uses `onnx_ir-1.0.0-py3-none-any.whl` and `onnx_ir-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnx_ir-1.0.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
python inspect_ai_wheel.py "onnx_ir-1.1.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
```

[PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/onnx-ir/1.0.0/#files) · [PyPI · 1.1.0 · 2026-10-20](https://pypi.org/project/onnx-ir/1.1.0/#files)

## A regression check for your project

Take a working 1.0.0 call to `unload_from_model` and repeat it on 1.1.0 with the same arguments. Then pass `max_workers` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`onnx_ir.external_data.unload_from_model` gained `max_workers` with a default in 1.1.0. I would first replay the call used in 1.0.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `onnx_ir.external_data.unload_from_model`? What test would tell you whether it still controls `max_workers` after the move from 1.0.0 to 1.1.0?
