---
title: "onnxscript 0.7.1 · vision.torchvision_deform_conv2d appears in the wheel"
description: "A comparison of onnxscript 0.7.0 and 0.7.1 locates a change at vision.torchvision_deform_conv2d. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/onnxscript/0.7.1/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 onnxscript 0.7.0 与 0.7.1 的 Python 源文件，本次记录定位到 vision.torchvision_deform_conv2d。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `onnxscript.function_libs.torch_lib.ops.vision.torchvision_deform_conv2d` in 0.7.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `input`, `weight`, `offset`, `mask`, `bias`, `stride_h`, `stride_w`, `pad_h`, `pad_w`, `dilation_h`, `dilation_w`, `groups`, `offset_groups`, `use_mask`

Parameters with no declared default include `input`, `weight`, `offset`, `mask`, `bias`, `stride_h`, `stride_w`, `pad_h`, `pad_w`, `dilation_h`, `dilation_w`, `groups`, `offset_groups`, `use_mask`.

## How to check the evidence

The comparison uses `onnxscript-0.7.0-py3-none-any.whl` and `onnxscript-0.7.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "onnxscript-0.7.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_deform_conv2d"
python inspect_ai_wheel.py "onnxscript-0.7.1-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_deform_conv2d"
```

[PyPI · 0.7.0 · 2026-04-20](https://pypi.org/project/onnxscript/0.7.0/#files) · [PyPI · 0.7.1 · 2026-06-29](https://pypi.org/project/onnxscript/0.7.1/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `torchvision_deform_conv2d` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
