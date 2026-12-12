---
title: "Pad in ONNX — constant pad negative axes"
description: "Trace Pad on fixture test_constant_pad_negative_axes at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察边界填充。固定 test_constant_pad_negative_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The padding mode determines whether edge values are copied, reflected or replaced by a constant. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `pads` | `int64` | `[4]` | `0, 3, 0, 4` |
| `value` | `float32` | `[]` | `1.2` |
| `axes` | `int64` | `[2]` | `-3, -1` |

Explicit node attributes are `{"mode": "constant"}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_constant_pad_negative_axes", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [1, 3, 4, 12] -> [1, 3, 4, 12]
changed = 1
first [0, 1, 2, 3]: 0.1549474 -> 1.154947
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_constant_pad_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_constant_pad_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pad in ONNX — edge pad](/blog/ai-onnx-edge-pad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 2, 3]`. It moves from `0.1549474` to `1.154947`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
