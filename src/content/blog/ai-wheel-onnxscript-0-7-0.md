---
title: "onnxscript 0.7.0 · vision.torchvision_roi_align adds the named parameter rois"
description: "Comparing the 0.6.2 and 0.7.0 Python distributions reveals a change to vision.torchvision_roi_align. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-20", "source": "https://pypi.org/project/onnxscript/0.7.0/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnxscript 的 0.6.2 和 0.7.0 两份 Python 发行文件，vision.torchvision_roi_align 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnxscript-0.6.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
python inspect_ai_wheel.py "onnxscript-0.7.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
```

[PyPI · 0.6.2 · 2026-02-10](https://pypi.org/project/onnxscript/0.6.2/#files) · [PyPI · 0.7.0 · 2026-04-20](https://pypi.org/project/onnxscript/0.7.0/#files)

## A regression check for your project

Find a call to `torchvision_roi_align` in your tests that worked with 0.6.2. Bind its arguments against the 0.7.0 signature. Record where `rois` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `rois` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `rois`? What should happen if it reaches `torchvision_roi_align` without that value?
