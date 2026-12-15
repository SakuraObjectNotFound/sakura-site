---
title: "ReduceSum in ONNX — default axes keepdims"
description: "Just one output value breaks ranks beyond tolerance. Guess where. Hold the other inputs fixed in test_reduce_sum_default_axes_keepdims_example (opset 13) while flat index 6 of data goes from 7 to 8."
pubDate: 2026-09-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX ReduceSum 的 test_reduce_sum_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 7 改为 8，其余输入不动。"
---

Each changed input belongs to one or more reported reduction coordinates according to the layout.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 78 -> 79
```

## Try a different input position

```python
probe("test_reduce_sum_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 78 -> 79
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSum in ONNX — keepdims](/blog/ai-onnx-reduce-sum-keepdims-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Edits at flat indices 6 and 0 both reach `[0, 0, 0]` in `reduced`. Its original value of `78` becomes `79` and `79` in the separate runs. One output position can respond to more than one input.

I would compare the first runs of `test_reduce_sum_default_axes_keepdims_example` and [`test_reduce_l1_default_axes_keepdims_example`](/blog/ai-onnx-reduce-l1-default-axes-keepdims-example/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

In `test_reduce_sum_default_axes_keepdims_example`, change both inputs together. Could you predict the change at `[0, 0, 0]` by adding the two separate effects?
