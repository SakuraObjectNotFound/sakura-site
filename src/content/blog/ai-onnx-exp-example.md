---
title: "Exp in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_exp_example (opset 13) while flat index 1 of x goes from 0 to 1. Just one output value breaks ranks beyond tolerance. Guess where."
pubDate: 2026-04-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Exp 的 test_exp_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
---

A fixed additive input change produces a multiplicative effect before rounding.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_exp_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 1 -> 2.718282
```

## Try a different input position

```python
probe("test_exp_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: 0.3678794 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_exp_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_exp_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Exp` runs report one change. Editing flat index 1 moves the output at `[1]` from `1` to `2.718282`. Editing 0 changes `[0]` from `0.3678794` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_exp_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
