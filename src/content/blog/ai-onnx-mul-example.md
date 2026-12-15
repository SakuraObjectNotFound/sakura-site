---
title: "Mul in ONNX — a one-element change"
description: "A round of spot the difference with exactly one output value to circle. Hold the other inputs fixed in test_mul_example (opset 14) while flat index 1 of x goes from 2 to 3."
pubDate: 2026-01-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。在 ONNX Mul 的 test_mul_example 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
---

A zero in the other operand can suppress the effect of an input change.

At flat index 1 in `x`, change `2` to `3`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `1, 2, 3` |
| `y` | `float32` | `[3]` | `4, 5, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mul_example", 1)
```

## What changed in the output

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 10 -> 15
```

## Try a different input position

```python
probe("test_mul_example", 0)
```

```text
x[flat 0]: 1 -> 2
z: [3] -> [3]
changed = 1
first [0]: 4 -> 8
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mul_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mul_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Mul` runs report one change. Editing flat index 1 moves the output at `[1]` from `10` to `15`. Editing 0 changes `[0]` from `4` to `8`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mul_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
