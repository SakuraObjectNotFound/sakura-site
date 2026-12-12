---
title: "ConvInteger in ONNX — with padding"
description: "Trace ConvInteger on fixture test_convinteger_with_padding at opset 10. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 10 号算子集中观察整数卷积。固定 test_convinteger_with_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-03-30. First published on 2026-12-12.

Input and weight zero points affect the accumulated integer products. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

Explicit node attributes are `{"pads": [1, 1, 1, 1]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_with_padding", 4)
```

## See which outputs respond

```text
x[flat 4]: 6 -> 7
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 12 -> 13
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 1, 1]`. It moves from `12` to `13`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
