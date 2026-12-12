---
title: "ReduceProd in ONNX — default axes keepdims"
description: "Trace ReduceProd on fixture test_reduce_prod_default_axes_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察沿轴求乘积。固定 test_reduce_prod_default_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A remaining zero factor can hide changes to other factors.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_prod_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 4.790016e+08 -> 5.474304e+08
```

## Try a different input position

```python
probe("test_reduce_prod_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 4.790016e+08 -> 9.580032e+08
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_prod_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_prod_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceProd in ONNX — do not keepdims](/blog/ai-onnx-reduce-prod-do-not-keepdims-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Edits at flat indices 6 and 0 both reach `[0, 0, 0]` in `reduced`. Its original value of `4.790016e+08` becomes `5.474304e+08` and `9.580032e+08` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_reduce_prod_default_axes_keepdims_example`, change both inputs together. Could you predict the change at `[0, 0, 0]` by adding the two separate effects?
