---
title: "ReduceProd in ONNX — do not keepdims"
description: "Trace ReduceProd on fixture test_reduce_prod_do_not_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察沿轴求乘积。固定 test_reduce_prod_do_not_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A remaining zero factor can hide changes to other factors.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `1` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_prod_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 2] -> [3, 2]
changed = 1
first [1, 0]: 35 -> 40
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_prod_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_prod_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceProd in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-prod-negative-axes-keepdims-example/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `reduced` at `[1, 0]`. It moves from `35` to `40`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `reduced`, 5 of 6 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
