---
title: "ReduceSumSquare in ONNX — negative axes keepdims"
description: "Just one footprint at the output clears the tolerance. Hold the other inputs fixed in test_reduce_sum_square_negative_axes_keepdims_example (opset 18) while flat index 6 of data goes from 7 to 8."
pubDate: 2026-07-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。在 ONNX ReduceSumSquare 的 test_reduce_sum_square_negative_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 7 改为 8，其余输入不动。"
---

The original value matters because squaring magnifies some perturbations more than others.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `-2` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_square_negative_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 74 -> 89
```

## Try a different input position

```python
probe("test_reduce_sum_square_negative_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [0, 0, 0]: 10 -> 13
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_square_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_square_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSumSquare in ONNX — keepdims](/blog/ai-onnx-reduce-sum-square-keepdims-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `ReduceSumSquare` runs report one change. Editing flat index 6 moves the output at `[1, 0, 0]` from `74` to `89`. Editing 0 changes `[0, 0, 0]` from `10` to `13`. A count alone would miss a misplaced value.

I would compare the first runs of `test_reduce_sum_square_negative_axes_keepdims_example` and [`test_reduce_sum_square_keepdims_example`](/blog/ai-onnx-reduce-sum-square-keepdims-example/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_reduce_sum_square_negative_axes_keepdims_example` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
