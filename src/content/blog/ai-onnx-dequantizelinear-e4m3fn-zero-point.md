---
title: "DequantizeLinear in ONNX — e4m3fn zero point"
description: "Trace DequantizeLinear on fixture test_dequantizelinear_e4m3fn_zero_point at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察线性反量化。固定 test_dequantizelinear_e4m3fn_zero_point 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-02-17. First published on 2026-12-12.

For a fixed scale, adjacent input codes typically differ by one scale step in the output. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[5]` | `0, 48, 56, 126` |
| `x_scale` | `float32` | `[]` | `2` |
| `zero_point` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[1]` | `0` |

Explicit node attributes are `{"axis": 0}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_e4m3fn_zero_point", 2)
```

## See which outputs respond

```text
x[flat 2]: 56 -> 57
y: [5] -> [5]
changed = 1
first [2]: 2 -> 2.25
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_e4m3fn_zero_point](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_e4m3fn_zero_point)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `y` at `[2]`. It moves from `2` to `2.25`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
