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

A changed entry contributes along a row or column through the other matrix. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 6 in `a`, change `0.4375872` to `1.437587`. 5 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[4, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[5, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `c` | `float32` | `[1, 5]` | `0.4561503, 0.5684339, 0.0187898, 0.6176355` |

Explicit node attributes are `{"alpha": 0.25, "beta": 0.3499999940395355, "transA": 1, "transB": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_all_attributes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_all_attributes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — transposeB](/blog/ai-onnx-gemm-transposeb/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0]`. It moves from `0.3797991` to `0.3975582`, with 5 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `a` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
