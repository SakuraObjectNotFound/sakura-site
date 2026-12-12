---
title: "Reshape in ONNX — reordered all dims"
description: "Trace Reshape on fixture test_reshape_reordered_all_dims at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察重排形状。固定 test_reshape_reordered_all_dims 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values keep their flat order when a valid target shape is applied. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `reshaped`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[3]` | `4, 2, 3` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_reordered_all_dims", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [4, 2, 3] -> [4, 2, 3]
changed = 1
first [2, 0, 0]: 0.5680445 -> 1.568045
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reshape_reordered_all_dims](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_reordered_all_dims)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Reshape in ONNX — one dim](/blog/ai-onnx-reshape-one-dim/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `reshaped` at `[2, 0, 0]`. It moves from `0.5680445` to `1.568045`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
