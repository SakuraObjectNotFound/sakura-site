---
title: "QuantizeLinear in ONNX — e4m3fn"
description: "Trace QuantizeLinear on fixture test_quantizelinear_e4m3fn at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察线性量化。固定 test_quantizelinear_e4m3fn 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 2 in `x`, change `2` to `3`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5]` | `0, 1, 2, 100000` |
| `y_scale` | `float32` | `[]` | `2` |
| `y_zero_point` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[1]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_e4m3fn", 2)
```

## What changed in the output

```text
x[flat 2]: 2 -> 3
y: [5] -> [5]
changed = 1
first [2]: 56 -> 60
```

## Try a different input position

```python
probe("test_quantizelinear_e4m3fn", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 48
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_e4m3fn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_e4m3fn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [QuantizeLinear in ONNX — a one-element change](/blog/ai-onnx-quantizelinear/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `QuantizeLinear` runs report one change. Editing flat index 2 moves the output at `[2]` from `56` to `60`. Editing 0 changes `[0]` from `0` to `48`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_quantizelinear_e4m3fn` were swapped, what would a count-only test miss? How would you check both `[2]` and `[0]`?
