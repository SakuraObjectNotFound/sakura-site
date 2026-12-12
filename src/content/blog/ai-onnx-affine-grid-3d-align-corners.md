---
title: "AffineGrid in ONNX — 3d align corners"
description: "Trace AffineGrid on fixture test_affine_grid_3d_align_corners at opset 20. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 20 号算子集中观察仿射采样网格。固定 test_affine_grid_3d_align_corners 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A single transform coefficient can shift an entire row or column of sampling coordinates. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 12 in `theta`, change `-0.3555256` to `0.6444744`. 120 values change in `grid`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `theta` | `float32` | `[2, 3, 4]` | `2.683073, -0.7943316, 0.2182922, 5` |
| `size` | `int64` | `[5]` | `2, 3, 4, 5` |

Explicit node attributes are `{"align_corners": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_3d_align_corners", 12)
```

## What changed in the output

```text
theta[flat 12]: -0.3555256 -> 0.6444744
grid: [2, 4, 5, 6, 3] -> [2, 4, 5, 6, 3]
changed = 120
first [1, 0, 0, 0, 0]: 0.4515836 -> -0.5484164
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_3d_align_corners](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_3d_align_corners)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AffineGrid in ONNX — 2d align corners](/blog/ai-onnx-affine-grid-2d-align-corners/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `grid` at `[1, 0, 0, 0, 0]`. It moves from `0.4515836` to `-0.5484164`, with 120 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `theta` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
