---
title: "Tanh in ONNX — a one-element change, input shape [3]"
description: "A solo act at the output. Exactly one position changes. In test_tanh_example (opset 13), flat index 1 of x goes from 0 to 1."
pubDate: 2026-09-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端的独角戏，变动只落在一个位置。ONNX Tanh（opset 13，test_tanh_example）中，x 展平后下标 1 处的值从 0 改为 1。"
---

A saturated unit can change less than the chosen comparison tolerance.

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

probe("test_tanh_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 0.7615942
```

## Try a different input position

```python
probe("test_tanh_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -0.7615942 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tanh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tanh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Tanh in ONNX — a one-element change](/blog/ai-onnx-tanh/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Tanh` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `0.7615942`. Editing 0 changes `[0]` from `-0.7615942` to `0`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_tanh_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
