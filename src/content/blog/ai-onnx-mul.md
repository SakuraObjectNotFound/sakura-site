---
title: "Mul in ONNX — a one-element change, input shape [3, 4, 5]"
description: "One edit, one changed output value. Do the indices match too? Hold the other inputs fixed in test_mul (opset 14) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-06-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？在 ONNX Mul 的 test_mul 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

A zero in the other operand can suppress the effect of an input change.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mul", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.06247123 -> -0.4656481
```

## Try a different input position

```python
probe("test_mul", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: -1.186255 -> -1.858716
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mul](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mul)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mul in ONNX — a one-element change](/blog/ai-onnx-mul-example/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `Mul` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `-0.06247123` to `-0.4656481`. Editing 0 changes `[0, 0, 0]` from `-1.186255` to `-1.858716`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mul` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
