---
title: "AffineGrid in ONNX — 2d"
description: "Trace AffineGrid on fixture test_affine_grid_2d at opset 20. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 20 号算子集中观察仿射采样网格。固定 test_affine_grid_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A single transform coefficient can shift an entire row or column of sampling coordinates.

At flat index 6 in `theta`, change `0.8357884` to `1.835788`. 30 values change in `grid`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `theta` | `float32` | `[2, 2, 3]` | `1.088944, -3.288047, 5, 2.022325` |
| `size` | `int64` | `[4]` | `2, 3, 5, 6` |

Explicit node attributes are `{"align_corners": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_2d", 6)
```

## What changed in the output

```text
theta[flat 6]: 0.8357884 -> 1.835788
grid: [2, 5, 6, 2] -> [2, 5, 6, 2]
changed = 30
first [1, 0, 0, 0]: 2.247048 -> 1.413715
```

## Try a different input position

```python
probe("test_affine_grid_2d", 0)
```

```text
theta[flat 0]: 1.088944 -> 2.088944
grid: [2, 5, 6, 2] -> [2, 5, 6, 2]
changed = 30
first [0, 0, 0, 0]: 6.722983 -> 5.88965
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AffineGrid in ONNX — 3d align corners](/blog/ai-onnx-affine-grid-3d-align-corners/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 6 and 0 of `theta` in separate `AffineGrid` runs. Each run changed 30 entries in `grid`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_affine_grid_2d_align_corners`](/blog/ai-onnx-affine-grid-2d-align-corners/). Start with `align_corners` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_affine_grid_2d`, can `first` tell you how much the two sets of 30 positions overlap? Which indices would you retain?
