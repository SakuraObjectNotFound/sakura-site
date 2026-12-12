---
title: "MatMul in ONNX — 2d"
description: "Trace MatMul on fixture test_matmul_2d at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘法。固定 test_matmul_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change in one input row can propagate across several output columns. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 6 in `a`, change `0.9500884` to `1.950089`. 3 values change in `c`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `b` | `float32` | `[4, 3]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_2d", 6)
```

## What changed in the output

```text
a[flat 6]: 0.9500884 -> 1.950089
c: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 1.293702 -> 1.606769
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MatMul in ONNX — 3d](/blog/ai-onnx-matmul-3d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `c` at `[1, 0]`. It moves from `1.293702` to `1.606769`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `a` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
