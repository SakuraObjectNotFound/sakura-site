---
title: "QuantizeLinear in ONNX — axis"
description: "Hold the other inputs fixed in test_quantizelinear_axis (opset 23) while flat index 9 of x goes from 252 to 253. The outputs keep the secret. No clue lies outside tolerance."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX QuantizeLinear 的 test_quantizelinear_axis 样例里，x 展平后下标 9 处的值从 252 改为 253，其余输入不动。输出集体保密，容差之外找不到一条线索。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 9 in `x`, change `252` to `253`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 3, 2]` | `-162, 10, -100, 232` |
| `y_scale` | `float32` | `[3]` | `2, 4, 5` |
| `y_zero_point` | `uint8` | `[3]` | `84, 24, 196` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_axis", 9)
```

## What changed in the output

```text
x[flat 9]: 252 -> 253
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 0
```

## Try a different input position

```python
probe("test_quantizelinear_axis", 0)
```

```text
x[flat 0]: -162 -> -161
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 0, 0, 0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [QuantizeLinear in ONNX — e5m2](/blog/ai-onnx-quantizelinear-e5m2/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each run starts from the original `QuantizeLinear` fixture. Perturbing `x` at flat index 9 (`252` to `253`) changes 0 entries in `y`, compared with 1 at index 0 (`-162` to `-161`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_quantizelinear_axis`, use the same starting value at indices 9 and 0 and repeat both runs. Would the counts follow the values or the positions?
