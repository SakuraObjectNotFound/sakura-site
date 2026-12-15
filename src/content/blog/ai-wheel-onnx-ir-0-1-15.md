---
title: "onnx-ir 0.1.15 · AddDefaultAttributesPass.call appears in the wheel"
description: "Same address, but only the newer wheel answers the door. onnx-ir 0.1.15 defines AddDefaultAttributesPass.call. The same path in 0.1.14 has no matching definition."
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/onnx-ir/0.1.15/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "同一个门牌，翻到新版才有人应门。onnx-ir 0.1.14 → 0.1.15，新版源码里找到了 AddDefaultAttributesPass.call，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.1.14 with 0.1.15

The inspected source contains a definition for `onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call` in 0.1.15. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`

Parameters with no declared default include `model`.

## Inspect both wheels

The comparison uses `onnx_ir-0.1.14-py3-none-any.whl` and `onnx_ir-0.1.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnx_ir-0.1.14-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
python inspect_ai_wheel.py "onnx_ir-0.1.15-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
```

[PyPI · 0.1.14 · 2026-01-07](https://pypi.org/project/onnx-ir/0.1.14/#files) · [PyPI · 0.1.15 · 2026-01-21](https://pypi.org/project/onnx-ir/0.1.15/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.1.15 source contains a synchronous definition for `onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call`. The scan found none at that path in 0.1.14. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.1.14 and 0.1.15, where should it check whether `call` is available?
