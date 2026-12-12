---
title: "ReduceLogSum in ONNX — negative axes"
description: "Trace ReduceLogSum on fixture test_reduce_log_sum_negative_axes at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察和的对数。固定 test_reduce_log_sum_negative_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Summation happens before the logarithm along the selected axes.

At flat index 30 in `data`, change `0.2645556` to `1.264556`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[1]` | `-2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_negative_axes", 30)
```

## What changed in the output

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [3, 1, 5] -> [3, 1, 5]
changed = 1
first [1, 0, 0]: 0.9165829 -> 1.252972
```

## Try a different input position

```python
probe("test_reduce_log_sum_negative_axes", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reduced: [3, 1, 5] -> [3, 1, 5]
changed = 1
first [0, 0, 0]: 0.7292678 -> 1.122837
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSum in ONNX — asc axes](/blog/ai-onnx-reduce-log-sum-asc-axes/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `ReduceLogSum` runs report one change. Editing flat index 30 moves the output at `[1, 0, 0]` from `0.9165829` to `1.252972`. Editing 0 changes `[0, 0, 0]` from `0.7292678` to `1.122837`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reduce_log_sum_negative_axes` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
