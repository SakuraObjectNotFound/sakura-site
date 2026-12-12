---
title: "Col2Im in ONNX — pads"
description: "Trace Col2Im on fixture test_col2im_pads at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察将列块还原到图像。固定 test_col2im_pads 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-08-25. First published on 2026-12-12.

Overlapping blocks can contribute to the same output pixel. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 5, 15]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `1, 5` |

Explicit node attributes are `{"pads": [0, 1, 0, 1]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_pads", 37)
```

## See which outputs respond

```text
input[flat 37]: 38 -> 39
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 2, 2]: 114 -> 115
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — dilations](/blog/ai-onnx-col2im-dilations/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `output` at `[0, 0, 2, 2]`. It moves from `114` to `115`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `input` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
