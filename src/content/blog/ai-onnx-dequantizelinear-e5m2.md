---
title: "DequantizeLinear in ONNX — e5m2"
description: "Trace DequantizeLinear on fixture test_dequantizelinear_e5m2 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察线性反量化。固定 test_dequantizelinear_e5m2 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

For a fixed scale, adjacent input codes typically differ by one scale step in the output.

At flat index 2 in `x`, change `60` to `61`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `(numpy.uint8, [('e5m2', 'u1')])` | `[5]` | `0, 56, 60, 122` |
| `x_scale` | `float32` | `[]` | `2` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_e5m2", 2)
```

## What changed in the output

```text
x[flat 2]: 60 -> 61
y: [5] -> [5]
changed = 1
first [2]: 2 -> 2.5
```

## Try a different input position

```python
probe("test_dequantizelinear_e5m2", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 3.051758e-05
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_e5m2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_e5m2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DequantizeLinear in ONNX — axis](/blog/ai-onnx-dequantizelinear-axis/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `DequantizeLinear` runs report one change. Editing flat index 2 moves the output at `[2]` from `2` to `2.5`. Editing 0 changes `[0]` from `0` to `3.051758e-05`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dequantizelinear_e5m2` were swapped, what would a count-only test miss? How would you check both `[2]` and `[0]`?
