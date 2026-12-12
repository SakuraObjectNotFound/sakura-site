---
title: "Reciprocal in ONNX — a one-element change"
description: "Trace Reciprocal on fixture test_reciprocal at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素倒数。固定 test_reciprocal 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
