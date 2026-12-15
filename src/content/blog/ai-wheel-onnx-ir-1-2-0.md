---
title: "onnx-ir 1.2.0 · external_data.unload_from_model adds the named parameter convert_attributes"
description: "Take a before-and-after photo of the parameter list. This name stands out. onnx-ir 1.2.0 adds convert_attributes to the named parameters of external_data.unload_from_model compared with 1.1.0."
pubDate: 2026-12-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-07", "source": "https://pypi.org/project/onnx-ir/1.2.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。onnx-ir 1.1.0 → 1.2.0，external_data.unload_from_model 新增显式参数 convert_attributes。"
updatedDate: 2026-12-12
---

## Comparing 1.1.0 with 1.2.0

Compare the signature of `onnx_ir.external_data.unload_from_model` in 1.1.0 and 1.2.0. Start with the arguments your application passes by name.

- New named parameters · `convert_attributes`

## Inspect both wheels

The comparison uses `onnx_ir-1.1.0-py3-none-any.whl` and `onnx_ir-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnx_ir-1.1.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
python inspect_ai_wheel.py "onnx_ir-1.2.0-py3-none-any.whl" "onnx_ir.external_data.unload_from_model"
```

[PyPI · 1.1.0 · 2026-10-20](https://pypi.org/project/onnx-ir/1.1.0/#files) · [PyPI · 1.2.0 · 2026-12-07](https://pypi.org/project/onnx-ir/1.2.0/#files)

## A regression check for your project

Take a working 1.1.0 call to `unload_from_model` and repeat it on 1.2.0 with the same arguments. Then pass `convert_attributes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`onnx_ir.external_data.unload_from_model` gained `convert_attributes` with a default in 1.2.0. I would first replay the call used in 1.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `unload_from_model` use when you omit `convert_attributes` in 1.2.0? Which observable result would you compare with 1.1.0?
