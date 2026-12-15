---
title: "ReduceSum in ONNX — keepdims"
description: "In test_reduce_sum_keepdims_example (opset 13), flat index 6 of data goes from 7 to 8. One changed output value is enough for a little index detective work."
pubDate: 2026-07-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX ReduceSum（opset 13，test_reduce_sum_keepdims_example）中，data 展平后下标 6 处的值从 7 改为 8。只揪出一个变化的位置，也值得顺着下标走一遍。"
---

Each changed input belongs to one or more reported reduction coordinates according to the layout.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `1` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 12 -> 13
```

## Try a different input position

```python
probe("test_reduce_sum_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [0, 0, 0]: 4 -> 5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSum in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-sum-negative-axes-keepdims-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `ReduceSum` runs report one change. Editing flat index 6 moves the output at `[1, 0, 0]` from `12` to `13`. Editing 0 changes `[0, 0, 0]` from `4` to `5`. A count alone would miss a misplaced value.

I would compare the first runs of `test_reduce_sum_keepdims_example` and [`test_reduce_sum_negative_axes_keepdims_example`](/blog/ai-onnx-reduce-sum-negative-axes-keepdims-example/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_reduce_sum_keepdims_example` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
