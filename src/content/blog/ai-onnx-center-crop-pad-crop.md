---
title: "CenterCropPad in ONNX — crop"
description: "In test_center_crop_pad_crop (opset 18), flat index 300 of x goes from -1.306527 to -0.3065269. The detective comes back empty-handed. Every difference is within tolerance."
pubDate: 2026-01-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX CenterCropPad（opset 18，test_center_crop_pad_crop）中，x 展平后下标 300 处的值从 -1.306527 改为 -0.3065269。数值侦探这次空手而归，逐项检查也没有差异越过容差。"
---

A changed target shape can move the boundary between copied and padded data.

At flat index 300 in `x`, change `-1.306527` to `-0.3065269`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[3]` | `10, 7, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_crop", 300)
```

## What changed in the output

```text
x[flat 300]: -1.306527 -> -0.3065269
y: [10, 7, 3] -> [10, 7, 3]
changed = 0
```

## Try a different input position

```python
probe("test_center_crop_pad_crop", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [10, 7, 3] -> [10, 7, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_crop](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_crop)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

In `CenterCropPad`, neither the first edit (`-1.306527` to `-0.3065269`) nor the second (`1.764052` to `2.764052`) changed `y` beyond tolerance. That covers just two changes, at indices 300 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_center_crop_pad_crop`. Which value would you change first to make at least one difference visible in `y`, and why?
