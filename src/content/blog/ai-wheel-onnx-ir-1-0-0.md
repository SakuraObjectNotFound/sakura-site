---
title: "onnx-ir 1.0.0 · serde.serialize_graph_into adds the named parameter model_ir_version"
description: "Comparing the 0.2.1 and 1.0.0 Python distributions reveals a change to serde.serialize_graph_into. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/onnx-ir/1.0.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnx-ir 的 0.2.1 和 1.0.0 两份 Python 发行文件，serde.serialize_graph_into 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.1 with 1.0.0

Compare the signature of `onnx_ir.serde.serialize_graph_into` in 0.2.1 and 1.0.0. Start with the arguments your application passes by name.

- New named parameters · `model_ir_version`

## Inspect both wheels

The comparison uses `onnx_ir-0.2.1-py3-none-any.whl` and `onnx_ir-1.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnx_ir-0.2.1-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
python inspect_ai_wheel.py "onnx_ir-1.0.0-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
```

[PyPI · 0.2.1 · 2026-04-20](https://pypi.org/project/onnx-ir/0.2.1/#files) · [PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/onnx-ir/1.0.0/#files)

## A regression check for your project

Take a working 0.2.1 call to `serialize_graph_into` and repeat it on 1.0.0 with the same arguments. Then pass `model_ir_version` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `model_ir_version` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `serialize_graph_into` use when you omit `model_ir_version` in 1.0.0? Which observable result would you compare with 0.2.1?
