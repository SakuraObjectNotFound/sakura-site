---
title: "ReduceLogSum in ONNX — asc axes"
description: "Trace ReduceLogSum on fixture test_reduce_log_sum_asc_axes at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察和的对数。固定 test_reduce_log_sum_asc_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Summation happens before the logarithm along the selected axes.

At flat index 30 in `data`, change `0.3185689` to `1.318569`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `axes` | `int64` | `[2]` | `0, 1` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_asc_axes", 30)
```

## What changed in the output

```text
data[flat 30]: 0.3185689 -> 1.318569
reduced: [5] -> [5]
changed = 1
first [0]: 1.553096 -> 1.745031
```

## Try a different input position

```python
probe("test_reduce_log_sum_asc_axes", 0)
```

```text
data[flat 0]: 0.1589696 -> 1.15897
reduced: [5] -> [5]
changed = 1
first [0]: 1.553096 -> 1.745031
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_asc_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_asc_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSum in ONNX — default](/blog/ai-onnx-reduce-log-sum-default/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Edits at flat indices 30 and 0 both reach `[0]` in `reduced`. Its original value of `1.553096` becomes `1.745031` and `1.745031` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_reduce_log_sum_asc_axes`, change both inputs together. Could you predict the change at `[0]` by adding the two separate effects?
