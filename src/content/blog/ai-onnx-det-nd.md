---
title: "Det in ONNX — nd"
description: "Guess how far the change travels. The output count stops at one. In test_det_nd (opset 22), flat index 6 of x goes from 2 to 3."
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX Det（opset 22，test_det_nd）中，x 展平后下标 6 处的值从 2 改为 3。"
---

A one-entry change depends on the rest of the matrix through its cofactor.

At flat index 6 in `x`, change `2` to `3`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_det_nd", 6)
```

## What changed in the output

```text
x[flat 6]: 2 -> 3
y: [3] -> [3]
changed = 1
first [1]: -3 -> -5
```

## Try a different input position

```python
probe("test_det_nd", 0)
```

```text
x[flat 0]: 1 -> 2
y: [3] -> [3]
changed = 1
first [0]: -2 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_det_nd](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_det_nd)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Det in ONNX — 2d](/blog/ai-onnx-det-2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Det` runs report one change. Editing flat index 6 moves the output at `[1]` from `-3` to `-5`. Editing 0 changes `[0]` from `-2` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_det_nd` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
