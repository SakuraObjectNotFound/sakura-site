---
title: "AffineGrid in ONNX — 3d"
description: "One number edited, 120 output differences to circle. In test_affine_grid_3d (opset 20), flat index 12 of theta goes from -0.3555256 to 0.6444744."
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 120 个圈才能标完。ONNX AffineGrid（opset 20，test_affine_grid_3d）中，theta 展平后下标 12 处的值从 -0.3555256 改为 0.6444744。"
---

A single transform coefficient can shift an entire row or column of sampling coordinates.

At flat index 12 in `theta`, change `-0.3555256` to `0.6444744`. 120 values change in `grid`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `theta` | `float32` | `[2, 3, 4]` | `2.683073, -0.7943316, 0.2182922, 5` |
| `size` | `int64` | `[5]` | `2, 3, 4, 5` |

Explicit node attributes are `{"align_corners": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_3d", 12)
```

## What changed in the output

```text
theta[flat 12]: -0.3555256 -> 0.6444744
grid: [2, 4, 5, 6, 3] -> [2, 4, 5, 6, 3]
changed = 120
first [1, 0, 0, 0, 0]: 0.9430937 -> 0.1097604
```

## Try a different input position

```python
probe("test_affine_grid_3d", 0)
```

```text
theta[flat 0]: 2.683073 -> 3.683073
grid: [2, 4, 5, 6, 3] -> [2, 4, 5, 6, 3]
changed = 120
first [0, 0, 0, 0, 0]: 3.235852 -> 2.402519
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AffineGrid in ONNX — 2d](/blog/ai-onnx-affine-grid-2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 12 and 0 of `theta` in separate `AffineGrid` runs. Each run changed 120 entries in `grid`. The first reported coordinates were `[1, 0, 0, 0, 0]` and `[0, 0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_affine_grid_3d_align_corners`](/blog/ai-onnx-affine-grid-3d-align-corners/). Start with `align_corners` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_affine_grid_3d`, can `first` tell you how much the two sets of 120 positions overlap? Which indices would you retain?
