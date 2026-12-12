---
title: "Conv in ONNX — with strides and asymmetric padding"
description: "Trace Conv on fixture test_conv_with_strides_and_asymmetric_padding at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察卷积窗口。固定 test_conv_with_strides_and_asymmetric_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-10-11. First published on 2026-12-12.

One input location can contribute to several output receptive fields. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 7, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [1, 0, 1, 0], "strides": [2, 2]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_strides_and_asymmetric_padding", 17)
```

## See which outputs respond

```text
x[flat 17]: 17 -> 18
y: [1, 1, 4, 2] -> [1, 1, 4, 2]
changed = 4
first [0, 0, 1, 0]: 99 -> 100
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_strides_and_asymmetric_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_strides_and_asymmetric_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Conv in ONNX — with strides no padding](/blog/ai-onnx-conv-with-strides-no-padding/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 1, 0]`. It moves from `99` to `100`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
