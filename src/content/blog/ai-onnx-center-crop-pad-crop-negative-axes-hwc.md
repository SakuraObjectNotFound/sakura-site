---
title: "CenterCropPad in ONNX — crop negative axes hwc"
description: "Trace CenterCropPad on fixture test_center_crop_pad_crop_negative_axes_hwc at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察居中裁剪与填充。固定 test_center_crop_pad_crop_negative_axes_hwc 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed target shape can move the boundary between copied and padded data.

At flat index 240 in `x`, change `-0.637437` to `0.362563`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 8, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[2]` | `10, 9` |

Explicit node attributes are `{"axes": [-3, -2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_crop_negative_axes_hwc", 240)
```

## What changed in the output

```text
x[flat 240]: -0.637437 -> 0.362563
y: [10, 9, 3] -> [10, 9, 3]
changed = 1
first [5, 0, 0]: -0.637437 -> 0.362563
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_crop_negative_axes_hwc](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_crop_negative_axes_hwc)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CenterCropPad in ONNX — crop and pad](/blog/ai-onnx-center-crop-pad-crop-and-pad/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[5, 0, 0]`. It moves from `-0.637437` to `0.362563`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 269 of 270 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
