---
title: "CumSum in ONNX — 2d axis 1"
description: "A single edit gets 3 replies in changed output values. Hold the other inputs fixed in test_cumsum_2d_axis_1 (opset 14) while flat index 3 of x goes from 4 to 5."
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 3 份回信。在 ONNX CumSum 的 test_cumsum_2d_axis_1 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。"
---

The axis and direction determine which later entries inherit an input change.

At flat index 3 in `x`, change `4` to `5`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_axis_1", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
y: [2, 3] -> [2, 3]
changed = 3
first [1, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_cumsum_2d_axis_1", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 3
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CumSum in ONNX — 2d negative axis](/blog/ai-onnx-cumsum-2d-negative-axis/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 3 and 0 of `x` in separate `CumSum` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

I would compare the first runs of `test_cumsum_2d_axis_1` and [`test_cumsum_2d_negative_axis`](/blog/ai-onnx-cumsum-2d-negative-axis/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

In `test_cumsum_2d_axis_1`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
