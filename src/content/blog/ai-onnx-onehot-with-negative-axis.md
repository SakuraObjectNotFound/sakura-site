---
title: "OneHot in ONNX — with negative axis"
description: "Trace OneHot on fixture test_onehot_with_negative_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察类别独热编码。固定 test_onehot_with_negative_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-05-01. First published on 2026-12-12.

An index change can switch off one class position and switch on another. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `indices` | `float32` | `[2, 2]` | `1, 9, 2, 4` |
| `depth` | `float32` | `[]` | `10` |
| `values` | `float32` | `[2]` | `1, 3` |

Explicit node attributes are `{"axis": -2}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_with_negative_axis", 2)
```

## See which outputs respond

```text
indices[flat 2]: 2 -> 3
y: [2, 10, 2] -> [2, 10, 2]
changed = 2
first [1, 2, 0]: 3 -> 1
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_onehot_with_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_with_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [OneHot in ONNX — with axis](/blog/ai-onnx-onehot-with-axis/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0]`. It moves from `3` to `1`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `indices` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
