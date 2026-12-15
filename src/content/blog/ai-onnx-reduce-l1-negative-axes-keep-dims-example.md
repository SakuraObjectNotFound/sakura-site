---
title: "ReduceL1 in ONNX — negative axes keep dims"
description: "A round of spot the difference with exactly one output value to circle. Hold the other inputs fixed in test_reduce_l1_negative_axes_keep_dims_example (opset 18) while flat index 6 of data goes from 7 to 8."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。在 ONNX ReduceL1 的 test_reduce_l1_negative_axes_keep_dims_example 样例里，data 展平后下标 6 处的值从 7 改为 8，其余输入不动。"
---

Signs disappear before summation across the selected axes.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `-1` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_l1_negative_axes_keep_dims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 2, 1] -> [3, 2, 1]
changed = 1
first [1, 1, 0]: 15 -> 16
```

## Try a different input position

```python
probe("test_reduce_l1_negative_axes_keep_dims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 2, 1] -> [3, 2, 1]
changed = 1
first [0, 0, 0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_l1_negative_axes_keep_dims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_l1_negative_axes_keep_dims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceL1 in ONNX — default axes keepdims](/blog/ai-onnx-reduce-l1-default-axes-keepdims-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `ReduceL1` runs report one change. Editing flat index 6 moves the output at `[1, 1, 0]` from `15` to `16`. Editing 0 changes `[0, 0, 0]` from `3` to `4`. A count alone would miss a misplaced value.

I would compare the first runs of `test_reduce_l1_negative_axes_keep_dims_example` and [`test_reduce_l1_keep_dims_example`](/blog/ai-onnx-reduce-l1-keep-dims-example/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_reduce_l1_negative_axes_keep_dims_example` were swapped, what would a count-only test miss? How would you check both `[1, 1, 0]` and `[0, 0, 0]`?
