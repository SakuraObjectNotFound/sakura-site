---
title: "Gemm in ONNX — transposeA"
description: "Trace Gemm on fixture test_gemm_transposeA at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_transposeA 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed entry contributes along a row or column through the other matrix. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 9 in `a`, change `0.3834415` to `1.383441`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[6, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[6, 4]` | `0.7781568, 0.8700122, 0.9786183, 0.7991586` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

Explicit node attributes are `{"transA": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_transposeA", 9)
```

## What changed in the output

```text
a[flat 9]: 0.3834415 -> 1.383441
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9355881 -> 1.200143
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_transposeA](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_transposeA)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — beta](/blog/ai-onnx-gemm-beta/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0]`. It moves from `0.9355881` to `1.200143`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `a` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
