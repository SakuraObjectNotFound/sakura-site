---
title: "Exp in ONNX — a one-element change, input shape [3, 4, 5]"
description: "Guess how far the change travels. The output count stops at one. Hold the other inputs fixed in test_exp (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX Exp 的 test_exp 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

A fixed additive input change produces a multiplicative effect before rounding.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_exp", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.167597 -> 3.173856
```

## Try a different input position

```python
probe("test_exp", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 5.83604 -> 15.864
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_exp](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_exp)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Exp in ONNX — a one-element change](/blog/ai-onnx-exp-example/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Exp` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `1.167597` to `3.173856`. Editing 0 changes `[0, 0, 0]` from `5.83604` to `15.864`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_exp` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
