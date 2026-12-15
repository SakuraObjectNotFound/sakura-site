---
title: "CenterCropPad in ONNX — pad"
description: "Who moved? Take attendance and just one output position answers. Hold the other inputs fixed in test_center_crop_pad_pad (opset 18) while flat index 105 of x goes from 1.943621 to 2.943621."
pubDate: 2026-09-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX CenterCropPad 的 test_center_crop_pad_pad 样例里，x 展平后下标 105 处的值从 1.943621 改为 2.943621，其余输入不动。"
---

A changed target shape can move the boundary between copied and padded data.

At flat index 105 in `x`, change `1.943621` to `2.943621`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[10, 7, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[3]` | `20, 10, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_pad", 105)
```

## What changed in the output

```text
x[flat 105]: 1.943621 -> 2.943621
y: [20, 10, 3] -> [20, 10, 3]
changed = 1
first [10, 1, 0]: 1.943621 -> 2.943621
```

## Try a different input position

```python
probe("test_center_crop_pad_pad", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [20, 10, 3] -> [20, 10, 3]
changed = 1
first [5, 1, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CenterCropPad in ONNX — crop axes hwc](/blog/ai-onnx-center-crop-pad-crop-axes-hwc/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `CenterCropPad` runs report one change. Editing flat index 105 moves the output at `[10, 1, 0]` from `1.943621` to `2.943621`. Editing 0 changes `[5, 1, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_center_crop_pad_pad` were swapped, what would a count-only test miss? How would you check both `[10, 1, 0]` and `[5, 1, 0]`?
