---
title: "AveragePool in ONNX — 2d default"
description: "Trace AveragePool on fixture test_averagepool_2d_default at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部平均池化。固定 test_averagepool_2d_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only windows covering the changed position can receive its contribution. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [2, 2]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_default", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 2
first [0, 1, 15, 0]: -0.619472 -> -0.369472
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d ceil](/blog/ai-onnx-averagepool-2d-ceil/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 15, 0]`. It moves from `-0.619472` to `-0.369472`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
