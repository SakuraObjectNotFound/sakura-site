---
title: "onnxscript 0.6.0 · core.aten_embedding_bag adds the named parameter padding_idx"
description: "Comparing the 0.5.7 and 0.6.0 Python distributions reveals a change to core.aten_embedding_bag. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/onnxscript/0.6.0/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnxscript 的 0.5.7 和 0.6.0 两份 Python 发行文件，core.aten_embedding_bag 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.5.7 with 0.6.0

Compare the signature of `onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag` in 0.5.7 and 0.6.0. Start with the arguments your application passes by name.

- New named parameters · `padding_idx`

## Inspect both wheels

The comparison uses `onnxscript-0.5.7-py3-none-any.whl` and `onnxscript-0.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnxscript-0.5.7-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag"
python inspect_ai_wheel.py "onnxscript-0.6.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_embedding_bag"
```

[PyPI · 0.5.7 · 2025-12-16](https://pypi.org/project/onnxscript/0.5.7/#files) · [PyPI · 0.6.0 · 2026-01-29](https://pypi.org/project/onnxscript/0.6.0/#files)

## A regression check for your project

Take a working 0.5.7 call to `aten_embedding_bag` and repeat it on 0.6.0 with the same arguments. Then pass `padding_idx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `padding_idx` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `aten_embedding_bag` use when you omit `padding_idx` in 0.6.0? Which observable result would you compare with 0.5.7?
