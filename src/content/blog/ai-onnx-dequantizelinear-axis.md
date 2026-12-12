---
title: "DequantizeLinear in ONNX — axis"
description: "Trace DequantizeLinear on fixture test_dequantizelinear_axis at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察线性反量化。固定 test_dequantizelinear_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

For a fixed scale, adjacent input codes typically differ by one scale step in the output.

At flat index 9 in `x`, change `87` to `88`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[1, 3, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[3]` | `2, 4, 5` |
| `x_zero_point` | `uint8` | `[3]` | `84, 24, 196` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_axis", 9)
```

## What changed in the output

```text
x[flat 9]: 87 -> 88
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 1, 1, 1]: 252 -> 256
```

## Try a different input position

```python
probe("test_dequantizelinear_axis", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 0, 0, 0]: -162 -> -160
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DequantizeLinear in ONNX — e4m3fn](/blog/ai-onnx-dequantizelinear-e4m3fn/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `DequantizeLinear` runs report one change. Editing flat index 9 moves the output at `[0, 1, 1, 1]` from `252` to `256`. Editing 0 changes `[0, 0, 0, 0]` from `-162` to `-160`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dequantizelinear_axis` were swapped, what would a count-only test miss? How would you check both `[0, 1, 1, 1]` and `[0, 0, 0, 0]`?
