---
title: "Reciprocal in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_reciprocal (opset 13) while flat index 30 of x goes from 0.7645556 to 1.764556. Just one output value breaks ranks beyond tolerance. Guess where."
pubDate: 2026-01-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Reciprocal 的 test_reciprocal 样例里，x 展平后下标 30 处的值从 0.7645556 改为 1.764556，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
---

Values near zero amplify small changes in the input.

At flat index 30 in `x`, change `0.7645556` to `1.764556`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.048814, 1.215189, 1.102763, 1.044883` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reciprocal", 30)
```

## What changed in the output

```text
x[flat 30]: 0.7645556 -> 1.764556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.307949 -> 0.5667149
```

## Try a different input position

```python
probe("test_reciprocal", 0)
```

```text
x[flat 0]: 1.048814 -> 2.048814
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0.9534583 -> 0.4880874
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reciprocal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reciprocal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Reciprocal` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `1.307949` to `0.5667149`. Editing 0 changes `[0, 0, 0]` from `0.9534583` to `0.4880874`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reciprocal` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
