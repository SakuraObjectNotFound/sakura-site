---
title: "onnx-ir 0.1.15 · AddDefaultAttributesPass.call appears in the wheel"
description: "A comparison of onnx-ir 0.1.14 and 0.1.15 locates a change at AddDefaultAttributesPass.call. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/onnx-ir/0.1.15/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 onnx-ir 0.1.14 与 0.1.15 的 Python 源文件，本次记录定位到 AddDefaultAttributesPass.call。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call` in 0.1.15. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`

Parameters with no declared default include `model`.

## How to check the evidence

The comparison uses `onnx_ir-0.1.14-py3-none-any.whl` and `onnx_ir-0.1.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnx_ir-0.1.14-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
python inspect_ai_wheel.py "onnx_ir-0.1.15-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
```

[PyPI · 0.1.14 · 2026-01-07](https://pypi.org/project/onnx-ir/0.1.14/#files) · [PyPI · 0.1.15 · 2026-01-21](https://pypi.org/project/onnx-ir/0.1.15/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `call` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to AddDefaultAttributesPass.call before release?
