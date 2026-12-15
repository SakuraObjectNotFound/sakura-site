---
title: "ReduceLogSum in ONNX — desc axes"
description: "In test_reduce_log_sum_desc_axes (opset 18), flat index 30 of data goes from 0.2645556 to 1.264556. One edit, one changed output value. Do the indices match too?"
pubDate: 2026-03-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX ReduceLogSum（opset 18，test_reduce_log_sum_desc_axes）中，data 展平后下标 30 处的值从 0.2645556 改为 1.264556。改一个，动一个。可它们的下标也一样吗？"
---

Summation happens before the logarithm along the selected axes.

At flat index 30 in `data`, change `0.2645556` to `1.264556`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[2]` | `2, 1` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_desc_axes", 30)
```

## What changed in the output

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [3] -> [3]
changed = 1
first [1]: 2.429826 -> 2.514215
```

## Try a different input position

```python
probe("test_reduce_log_sum_desc_axes", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reduced: [3] -> [3]
changed = 1
first [0]: 2.453682 -> 2.536162
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_desc_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_desc_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `ReduceLogSum` runs report one change. Editing flat index 30 moves the output at `[1]` from `2.429826` to `2.514215`. Editing 0 changes `[0]` from `2.453682` to `2.536162`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reduce_log_sum_desc_axes` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
