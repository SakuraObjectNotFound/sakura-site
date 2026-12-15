---
title: "DequantizeLinear in ONNX — e4m3fn"
description: "Hold the other inputs fixed in test_dequantizelinear_e4m3fn (opset 23) while flat index 2 of x goes from 56 to 57. One edit, one changed output value. Do the indices match too?"
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX DequantizeLinear 的 test_dequantizelinear_e4m3fn 样例里，x 展平后下标 2 处的值从 56 改为 57，其余输入不动。改一个，动一个。可它们的下标也一样吗？"
---

For a fixed scale, adjacent input codes typically differ by one scale step in the output.

At flat index 2 in `x`, change `56` to `57`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[5]` | `0, 48, 56, 126` |
| `x_scale` | `float32` | `[]` | `2` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_e4m3fn", 2)
```

## What changed in the output

```text
x[flat 2]: 56 -> 57
y: [5] -> [5]
changed = 1
first [2]: 2 -> 2.25
```

## Try a different input position

```python
probe("test_dequantizelinear_e4m3fn", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 0.00390625
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_e4m3fn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_e4m3fn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DequantizeLinear in ONNX — e4m3fn zero point](/blog/ai-onnx-dequantizelinear-e4m3fn-zero-point/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `DequantizeLinear` runs report one change. Editing flat index 2 moves the output at `[2]` from `2` to `2.25`. Editing 0 changes `[0]` from `0` to `0.00390625`. A count alone would miss a misplaced value.

Compare the inputs here (`(numpy.uint8, [('e4m3fn', 'u1')]) [5], float32 []`) with those in [`test_dequantizelinear_e4m3fn_zero_point`](/blog/ai-onnx-dequantizelinear-e4m3fn-zero-point/) (`(numpy.uint8, [('e4m3fn', 'u1')]) [5], float32 [], (numpy.uint8, [('e4m3fn', 'u1')]) [1]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_dequantizelinear_e4m3fn` were swapped, what would a count-only test miss? How would you check both `[2]` and `[0]`?
