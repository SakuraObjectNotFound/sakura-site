---
title: "ReduceSumSquare in ONNX — default axes keepdims"
description: "One pen, one circle. That covers every changed value in this output. In test_reduce_sum_square_default_axes_keepdims_example (opset 18), flat index 6 of data goes from 7 to 8."
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "对照表上只需要一支笔、一个圈，输出就这一处变了。ONNX ReduceSumSquare（opset 18，test_reduce_sum_square_default_axes_keepdims_example）中，data 展平后下标 6 处的值从 7 改为 8。"
---

The original value matters because squaring magnifies some perturbations more than others.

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

probe("test_reduce_sum_square_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 650 -> 665
```

## Try a different input position

```python
probe("test_reduce_sum_square_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 650 -> 653
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_square_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_square_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSumSquare in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-sum-square-negative-axes-keepdims-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Edits at flat indices 6 and 0 both reach `[0, 0, 0]` in `reduced`. Its original value of `650` becomes `665` and `653` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_reduce_sum_square_default_axes_keepdims_example`, change both inputs together. Could you predict the change at `[0, 0, 0]` by adding the two separate effects?
