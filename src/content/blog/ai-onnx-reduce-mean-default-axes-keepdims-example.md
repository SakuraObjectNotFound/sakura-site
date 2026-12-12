---
title: "ReduceMean in ONNX — default axes keepdims"
description: "Trace ReduceMean on fixture test_reduce_mean_default_axes_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察沿轴求均值。固定 test_reduce_mean_default_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The size of the reduced group determines how much a single change is diluted.

At flat index 6 in `data`, change `40` to `41`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_mean_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 18.25 -> 18.33333
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_mean_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_mean_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMean in ONNX — keepdims](/blog/ai-onnx-reduce-mean-keepdims-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `reduced` at `[0, 0, 0]`. It moves from `18.25` to `18.33333`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
All 1 values in `reduced` changed. Can you find an input for which at least one stays the same?
