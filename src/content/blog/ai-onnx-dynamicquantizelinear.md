---
title: "DynamicQuantizeLinear in ONNX — a one-element change"
description: "Trace DynamicQuantizeLinear on fixture test_dynamicquantizelinear at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察动态量化。固定 test_dynamicquantizelinear 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a range endpoint can also change the reported scale and zero point. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 3 in `x`, change `-2.5` to `-1.5`. One value changes in `y`. All values in `y_scale` stay within tolerance. All values in `y_zero_point` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `0, 2, -3, -2.5` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dynamicquantizelinear", 3)
```

## What changed in the output

```text
x[flat 3]: -2.5 -> -1.5
y: [6] -> [6]
changed = 1
first [3]: 26 -> 77
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dynamicquantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dynamicquantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DynamicQuantizeLinear in ONNX — min adjusted](/blog/ai-onnx-dynamicquantizelinear-min-adjusted/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `y` at `[3]`. It moves from `26` to `77`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
