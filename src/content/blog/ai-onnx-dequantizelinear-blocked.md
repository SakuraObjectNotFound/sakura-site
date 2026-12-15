---
title: "DequantizeLinear in ONNX — blocked"
description: "Just one output value breaks ranks beyond tolerance. Guess where. Hold the other inputs fixed in test_dequantizelinear_blocked (opset 23) while flat index 12 of x goes from 5 to 6."
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX DequantizeLinear 的 test_dequantizelinear_blocked 样例里，x 展平后下标 12 处的值从 5 改为 6，其余输入不动。"
---

For a fixed scale, adjacent input codes typically differ by one scale step in the output.

At flat index 12 in `x`, change `5` to `6`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[1, 4, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[1, 2, 3, 2]` | `3, 2, 4, 1` |
| `x_zero_point` | `uint8` | `[1, 2, 3, 2]` | `1, 0, 0, 1` |

Explicit node attributes are `{"axis": 1, "block_size": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_blocked", 12)
```

## What changed in the output

```text
x[flat 12]: 5 -> 6
y: [1, 4, 3, 2] -> [1, 4, 3, 2]
changed = 1
first [0, 2, 0, 0]: 10 -> 15
```

## Try a different input position

```python
probe("test_dequantizelinear_blocked", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 4, 3, 2] -> [1, 4, 3, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 9
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_blocked](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_blocked)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DequantizeLinear in ONNX — e5m2](/blog/ai-onnx-dequantizelinear-e5m2/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `DequantizeLinear` runs report one change. Editing flat index 12 moves the output at `[0, 2, 0, 0]` from `10` to `15`. Editing 0 changes `[0, 0, 0, 0]` from `6` to `9`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dequantizelinear_blocked` were swapped, what would a count-only test miss? How would you check both `[0, 2, 0, 0]` and `[0, 0, 0, 0]`?
