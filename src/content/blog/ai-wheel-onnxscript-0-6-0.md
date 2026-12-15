---
title: "onnxscript 0.6.0 · core.aten_embedding_bag adds the named parameter padding_idx"
description: "Before copying the new example, ask the old wheel if it knows the name. onnxscript 0.6.0 adds padding_idx to the named parameters of core.aten_embedding_bag compared with 0.5.7."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/onnxscript/0.6.0/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。onnxscript 0.5.7 → 0.6.0，core.aten_embedding_bag 新增显式参数 padding_idx。"
updatedDate: 2026-12-12
---

## Comparing 0.5.7 with 0.6.0

Compare the signature of `onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag` in 0.5.7 and 0.6.0. Start with the arguments your application passes by name.

- New named parameters · `padding_idx`

## Inspect both wheels

The comparison uses `onnxscript-0.5.7-py3-none-any.whl` and `onnxscript-0.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnxscript-0.5.7-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag"
python inspect_ai_wheel.py "onnxscript-0.6.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag"
```

[PyPI · 0.5.7 · 2025-12-16](https://pypi.org/project/onnxscript/0.5.7/#files) · [PyPI · 0.6.0 · 2026-01-29](https://pypi.org/project/onnxscript/0.6.0/#files)

## A regression check for your project

Take a working 0.5.7 call to `aten_embedding_bag` and repeat it on 0.6.0 with the same arguments. Then pass `padding_idx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

`onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag` gained `padding_idx` with a default in 0.6.0. I would first replay the call used in 0.5.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `aten_embedding_bag` use when you omit `padding_idx` in 0.6.0? Which observable result would you compare with 0.5.7?
