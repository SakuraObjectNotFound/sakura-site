---
title: "ReduceSum in ONNX — empty axes input noop"
description: "Trace ReduceSum on fixture test_reduce_sum_empty_axes_input_noop at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察沿轴求和。固定 test_reduce_sum_empty_axes_input_noop 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Each changed input belongs to one or more reported reduction coordinates according to the layout.

At flat index 6 in `data`, change `-1.248256` to `-0.2482557`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `0.9762701, 4.303787, 2.055268, 0.8976637` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1, "noop_with_empty_axes": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_empty_axes_input_noop", 6)
```

## What changed in the output

```text
data[flat 6]: -1.248256 -> -0.2482557
reduced: [3, 2, 2] -> [3, 2, 2]
changed = 1
first [1, 1, 0]: -1.248256 -> -0.2482557
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_empty_axes_input_noop](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_empty_axes_input_noop)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceSum in ONNX — do not keepdims](/blog/ai-onnx-reduce-sum-do-not-keepdims-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `reduced` at `[1, 1, 0]`. It moves from `-1.248256` to `-0.2482557`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `reduced`, 11 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
