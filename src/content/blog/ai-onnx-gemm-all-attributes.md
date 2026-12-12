---
title: "Gemm in ONNX — all attributes"
description: "Trace Gemm on fixture test_gemm_all_attributes at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_all_attributes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_all_attributes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_all_attributes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — transposeB](/blog/ai-onnx-gemm-transposeb/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0]`. It moves from `0.3797991` to `0.3975582`, with 5 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 10 of 15 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
