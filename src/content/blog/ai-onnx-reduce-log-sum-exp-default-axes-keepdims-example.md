---
title: "ReduceLogSumExp in ONNX — default axes keepdims"
description: "A little commotion at the input. Every output difference stays within tolerance. Hold the other inputs fixed in test_reduce_log_sum_exp_default_axes_keepdims_example (opset 18) while flat index 6 of data goes from 40 to 41."
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX ReduceLogSumExp 的 test_reduce_log_sum_exp_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。"
---

The largest values can dominate the grouped result.

At flat index 6 in `data`, change `40` to `41`. All values in `reduced` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float64` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## Try a different input position

```python
probe("test_reduce_log_sum_exp_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSumExp in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-log-sum-exp-negative-axes-keepdims-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

In `ReduceLogSumExp`, neither the first edit (`40` to `41`) nor the second (`5` to `6`) changed `reduced` beyond tolerance. That covers just two changes, at indices 6 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_reduce_log_sum_exp_default_axes_keepdims_example`. Which value would you change first to make at least one difference visible in `reduced`, and why?
