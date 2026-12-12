---
title: "onnxscript 0.7.2 · core.aten_mean adds the named parameter dtype"
description: "Comparing the 0.7.1 and 0.7.2 Python distributions reveals a change to core.aten_mean. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/onnxscript/0.7.2/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnxscript 的 0.7.1 和 0.7.2 两份 Python 发行文件，core.aten_mean 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.7.1 with 0.7.2

Compare the signature of `onnxscript.function_libs.torch_lib.ops.core.aten_mean` in 0.7.1 and 0.7.2. Start with the arguments your application passes by name.

- New named parameters · `dtype`

## Inspect both wheels

The comparison uses `onnxscript-0.7.1-py3-none-any.whl` and `onnxscript-0.7.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnxscript-0.7.1-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
python inspect_ai_wheel.py "onnxscript-0.7.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
```

[PyPI · 0.7.1 · 2026-06-29](https://pypi.org/project/onnxscript/0.7.1/#files) · [PyPI · 0.7.2 · 2026-09-09](https://pypi.org/project/onnxscript/0.7.2/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `dtype` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `aten_mean` use when you omit `dtype` in 0.7.2? Which observable result would you compare with 0.7.1?
