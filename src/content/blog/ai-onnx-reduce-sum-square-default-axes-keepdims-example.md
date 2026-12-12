---
title: "ReduceSumSquare in ONNX — default axes keepdims"
description: "Trace ReduceSumSquare on fixture test_reduce_sum_square_default_axes_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察沿轴求平方和。固定 test_reduce_sum_square_default_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_square_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_square_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSumSquare in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-sum-square-negative-axes-keepdims-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `reduced` at `[0, 0, 0]`. It moves from `650` to `665`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
All 1 values in `reduced` changed. Can you find an input for which at least one stays the same?
