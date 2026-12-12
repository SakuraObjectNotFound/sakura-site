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
---

## What changed in the distributions

The definition of `onnx_ir.serde.serialize_graph_into` shows the following differences.

- New named parameters · `model_ir_version`

## How to check the evidence

The comparison uses `onnx_ir-0.2.1-py3-none-any.whl` and `onnx_ir-1.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnx_ir-0.2.1-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
python inspect_ai_wheel.py "onnx_ir-1.0.0-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
```

[PyPI · 0.2.1 · 2026-04-20](https://pypi.org/project/onnx-ir/0.2.1/#files) · [PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/onnx-ir/1.0.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `model_ir_version` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
