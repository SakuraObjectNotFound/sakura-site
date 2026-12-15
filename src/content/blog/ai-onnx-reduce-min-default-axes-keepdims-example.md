---
title: "ReduceMin in ONNX — default axes keepdims"
description: "Hold the other inputs fixed in test_reduce_min_default_axes_keepdims_example (opset 18) while flat index 6 of data goes from 40 to 41. Can the edit pass unnoticed? This time every difference stays within tolerance."
pubDate: 2026-09-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ReduceMin 的 test_reduce_min_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
---

The minimum changes only when the selected value or one of its competitors moves past it.

At flat index 6 in `data`, change `40` to `41`. All values in `reduced` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_min_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## Try a different input position

```python
probe("test_reduce_min_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_min_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_min_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMin in ONNX — keepdims](/blog/ai-onnx-reduce-min-keepdims-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

In `ReduceMin`, neither the first edit (`40` to `41`) nor the second (`5` to `6`) changed `reduced` beyond tolerance. That covers just two changes, at indices 6 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_reduce_min_default_axes_keepdims_example`. Which value would you change first to make at least one difference visible in `reduced`, and why?
