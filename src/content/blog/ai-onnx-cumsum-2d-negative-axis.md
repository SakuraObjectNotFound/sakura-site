---
title: "CumSum in ONNX — 2d negative axis"
description: "Hold the other inputs fixed in test_cumsum_2d_negative_axis (opset 14) while flat index 3 of x goes from 4 to 5. So much for bringing just one friend. The edit changes 3 output values."
pubDate: 2026-05-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX CumSum 的 test_cumsum_2d_negative_axis 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。谁说一人只能带一位朋友？输出端有 3 处变化。"
---

The axis and direction determine which later entries inherit an input change.

At flat index 3 in `x`, change `4` to `5`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `-1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_negative_axis", 3)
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
probe("test_cumsum_2d_negative_axis", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 3
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CumSum in ONNX — 2d axis 0](/blog/ai-onnx-cumsum-2d-axis-0/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 3 and 0 of `x` in separate `CumSum` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

I would compare the first runs of `test_cumsum_2d_negative_axis` and [`test_cumsum_2d_axis_1`](/blog/ai-onnx-cumsum-2d-axis-1/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

In `test_cumsum_2d_negative_axis`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
