---
title: "onnxscript 0.7.2 · core.aten_mean adds the named parameter dtype"
description: "Give that old call a checkup against the new parameter list. Compare core.aten_mean in onnxscript 0.7.1 and 0.7.2. The newer signature names dtype explicitly."
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/onnxscript/0.7.2/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。从 onnxscript 0.7.1 升到 0.7.2，dtype 出现在 core.aten_mean 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.7.1 with 0.7.2

Compare the signature of `onnxscript.function_libs.torch_lib.ops.core.aten_mean` in 0.7.1 and 0.7.2. Start with the arguments your application passes by name.

- New named parameters · `dtype`

## Inspect both wheels

The comparison uses `onnxscript-0.7.1-py3-none-any.whl` and `onnxscript-0.7.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnxscript-0.7.1-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
python inspect_ai_wheel.py "onnxscript-0.7.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
```

[PyPI · 0.7.1 · 2026-06-29](https://pypi.org/project/onnxscript/0.7.1/#files) · [PyPI · 0.7.2 · 2026-09-09](https://pypi.org/project/onnxscript/0.7.2/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`onnxscript.function_libs.torch_lib.ops.core.aten_mean` gained `dtype` with a default in 0.7.2. I would first replay the call used in 0.7.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `aten_mean` use when you omit `dtype` in 0.7.2? Which observable result would you compare with 0.7.1?
