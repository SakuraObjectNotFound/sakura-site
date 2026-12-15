---
title: "Squeeze in ONNX — negative axes"
description: "In test_squeeze_negative_axes (opset 23), flat index 7 of x goes from -0.1513572 to 0.8486428. Just one output value breaks ranks beyond tolerance. Guess where."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Squeeze（opset 23，test_squeeze_negative_axes）中，x 展平后下标 7 处的值从 -0.1513572 改为 0.8486428。只有一个位置的变化超过了容差。猜猜在哪儿？"
---

A payload change should preserve the axis-removal rule.

At flat index 7 in `x`, change `-0.1513572` to `0.8486428`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 1, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `axes` | `int64` | `[1]` | `-2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_squeeze_negative_axes", 7)
```

## What changed in the output

```text
x[flat 7]: -0.1513572 -> 0.8486428
y: [1, 3, 5] -> [1, 3, 5]
changed = 1
first [0, 1, 2]: -0.1513572 -> 0.8486428
```

## Try a different input position

```python
probe("test_squeeze_negative_axes", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 5] -> [1, 3, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_squeeze_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_squeeze_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Squeeze in ONNX — a one-element change](/blog/ai-onnx-squeeze/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Squeeze` runs report one change. Editing flat index 7 moves the output at `[0, 1, 2]` from `-0.1513572` to `0.8486428`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_squeeze_negative_axes` were swapped, what would a count-only test miss? How would you check both `[0, 1, 2]` and `[0, 0, 0]`?
