---
title: "ReduceMax in ONNX — do not keepdims"
description: "Trace ReduceMax on fixture test_reduce_max_do_not_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察沿轴取最大值。固定 test_reduce_max_do_not_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed non-maximum can leave the reduction output unchanged.

At flat index 6 in `data`, change `40` to `41`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `1` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_max_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [3, 2] -> [3, 2]
changed = 1
first [1, 0]: 40 -> 41
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_max_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_max_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMax in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-max-negative-axes-keepdims-example/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `reduced` at `[1, 0]`. It moves from `40` to `41`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `reduced`, 5 of 6 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
