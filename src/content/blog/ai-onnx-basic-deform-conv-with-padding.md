---
title: "DeformConv in ONNX — basic deform conv with padding"
description: "Trace DeformConv on fixture test_basic_deform_conv_with_padding at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_basic_deform_conv_with_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Learned offsets change where the kernel reads its input. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 4 in `X`, change `4` to `5`. 4 values change in `Y_with_padding`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_with_padding` | `float32` | `[1, 8, 4, 4]` | `0.5, 0, 0, 0` |

Explicit node attributes are `{"kernel_shape": [2, 2], "pads": [1, 1, 1, 1]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_with_padding", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y_with_padding: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 8 -> 9
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DeformConv in ONNX — basic deform conv unpadded input](/blog/ai-onnx-basic-deform-conv-without-padding/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `Y_with_padding` at `[0, 0, 1, 1]`. It moves from `8` to `9`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
