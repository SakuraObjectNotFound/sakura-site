---
title: "DeformConv in ONNX — with multiple offset groups"
description: "Trace DeformConv on fixture test_deform_conv_with_multiple_offset_groups at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_deform_conv_with_multiple_offset_groups 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-09-15. First published on 2026-12-12.

Learned offsets change where the kernel reads its input. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 2, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 2, 2]` | `1, 1, 1, 1` |
| `offset` | `float32` | `[1, 16, 2, 2]` | `0.5, 0, 0, 0` |

Explicit node attributes are `{"kernel_shape": [2, 2], "offset_group": 2, "pads": [0, 0, 0, 0]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_deform_conv_with_multiple_offset_groups", 9)
```

## See which outputs respond

```text
X[flat 9]: 8 -> 9
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 33.5 -> 34.5
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_multiple_offset_groups](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_multiple_offset_groups)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DeformConv in ONNX — with mask bias](/blog/ai-onnx-deform-conv-with-mask-bias/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 0, 0]`. It moves from `33.5` to `34.5`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
