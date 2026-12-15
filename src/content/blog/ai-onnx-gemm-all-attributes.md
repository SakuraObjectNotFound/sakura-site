---
title: "Gemm in ONNX — all attributes"
description: "One number edited, 5 output differences to circle. In test_gemm_all_attributes (opset 13), flat index 6 of a goes from 0.4375872 to 1.437587."
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 5 个圈才能标完。ONNX Gemm（opset 13，test_gemm_all_attributes）中，a 展平后下标 6 处的值从 0.4375872 改为 1.437587。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 6 in `a`, change `0.4375872` to `1.437587`. 5 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[4, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[5, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `c` | `float32` | `[1, 5]` | `0.4561503, 0.5684339, 0.0187898, 0.6176355` |

Explicit node attributes are `{"alpha": 0.25, "beta": 0.3499999940395355, "transA": 1, "transB": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_all_attributes", 6)
```

## What changed in the output

```text
a[flat 6]: 0.4375872 -> 1.437587
y: [3, 5] -> [3, 5]
changed = 5
first [0, 0]: 0.3797991 -> 0.3975582
```

## Try a different input position

```python
probe("test_gemm_all_attributes", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 5] -> [3, 5]
changed = 5
first [0, 0]: 0.3797991 -> 0.5218102
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_all_attributes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_all_attributes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — transposeB](/blog/ai-onnx-gemm-transposeb/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I changed flat indices 6 and 0 of `a` in separate `Gemm` runs. Each run changed 5 entries in `y`. The first reported coordinates were `[0, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gemm_all_attributes`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
