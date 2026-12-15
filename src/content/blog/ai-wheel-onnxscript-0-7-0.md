---
title: "onnxscript 0.7.0 · vision.torchvision_roi_align adds the named parameter rois"
description: "Start this round of spot the difference inside the parentheses. vision.torchvision_roi_align names rois explicitly in onnxscript 0.7.0. The 0.6.2 signature leaves it off the list."
pubDate: 2026-04-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-20", "source": "https://pypi.org/project/onnxscript/0.7.0/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。vision.torchvision_roi_align 在 onnxscript 0.7.0 明列了 rois，0.6.2 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.6.2 with 0.7.0

Compare the signature of `onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align` in 0.6.2 and 0.7.0. Start with the arguments your application passes by name.

- New named parameters · `rois`, `pooled_height`, `pooled_width`
- Names found only in the earlier definition · `boxes`, `output_size`
- New names without a default · `rois`, `spatial_scale`, `pooled_height`, `pooled_width`
- Names formerly required in the definition · `boxes`, `output_size`

## Inspect both wheels

The comparison uses `onnxscript-0.6.2-py3-none-any.whl` and `onnxscript-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnxscript-0.6.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
python inspect_ai_wheel.py "onnxscript-0.7.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
```

[PyPI · 0.6.2 · 2026-02-10](https://pypi.org/project/onnxscript/0.6.2/#files) · [PyPI · 0.7.0 · 2026-04-20](https://pypi.org/project/onnxscript/0.7.0/#files)

## A regression check for your project

Find a call to `torchvision_roi_align` in your tests that worked with 0.6.2. Bind its arguments against the 0.7.0 signature. Record where `rois` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align` requires `rois` in 0.7.0. The name `boxes` from 0.6.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align`? What test would tell you whether it still controls `rois` after the move from 0.6.2 to 0.7.0?
