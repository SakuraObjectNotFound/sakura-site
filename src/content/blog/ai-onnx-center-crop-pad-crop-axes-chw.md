---
title: "CenterCropPad in ONNX — crop axes chw"
description: "In test_center_crop_pad_crop_axes_chw (opset 18), flat index 240 of x goes from -0.637437 to 0.362563. A round of spot the difference with exactly one output value to circle."
pubDate: 2026-11-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX CenterCropPad（opset 18，test_center_crop_pad_crop_axes_chw）中，x 展平后下标 240 处的值从 -0.637437 改为 0.362563。在输出里玩找不同，这局只需圈一处。"
---

A changed target shape can move the boundary between copied and padded data.

At flat index 240 in `x`, change `-0.637437` to `0.362563`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 20, 8]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[2]` | `10, 9` |

Explicit node attributes are `{"axes": [1, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_crop_axes_chw", 240)
```

## What changed in the output

```text
x[flat 240]: -0.637437 -> 0.362563
y: [3, 10, 9] -> [3, 10, 9]
changed = 1
first [1, 5, 0]: -0.637437 -> 0.362563
```

## Try a different input position

```python
probe("test_center_crop_pad_crop_axes_chw", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 10, 9] -> [3, 10, 9]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_crop_axes_chw](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_crop_axes_chw)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CenterCropPad in ONNX — crop negative axes hwc](/blog/ai-onnx-center-crop-pad-crop-negative-axes-hwc/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `CenterCropPad` fixture. Perturbing `x` at flat index 240 (`-0.637437` to `0.362563`) changes one entry in `y`, compared with 0 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_center_crop_pad_crop_axes_hwc`](/blog/ai-onnx-center-crop-pad-crop-axes-hwc/). Start with `axes` (`[1, 2]` here, `[0, 1]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_center_crop_pad_crop_axes_chw`, use the same starting value at indices 240 and 0 and repeat both runs. Would the counts follow the values or the positions?
