---
title: "LRN in ONNX — default"
description: "Trace LRN on fixture test_lrn_default at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察局部响应归一化。固定 test_lrn_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The local channel neighbourhood shares part of the normalization denominator. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 312 in `x`, change `-1.126826` to `-0.1268258`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5, 5, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"size": 3}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lrn_default", 312)
```

## What changed in the output

```text
x[flat 312]: -1.126826 -> -0.1268258
y: [5, 5, 5, 5] -> [5, 5, 5, 5]
changed = 3
first [2, 1, 2, 2]: 1.211052 -> 1.21109
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lrn_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lrn_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LRN in ONNX — a one-element change](/blog/ai-onnx-lrn/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `y` at `[2, 1, 2, 2]`. It moves from `1.211052` to `1.21109`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
