---
title: "MaxPool in ONNX — with argmax 2d precomputed pads"
description: "Trace MaxPool on fixture test_maxpool_with_argmax_2d_precomputed_pads at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部最大池化。固定 test_maxpool_with_argmax_2d_precomputed_pads 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed value affects a window only if it changes the winning value or index. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 12 in `x`, change `13` to `14`. One value changes in `y`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `1, 2, 3, 4` |

Explicit node attributes are `{"kernel_shape": [5, 5], "pads": [2, 2, 2, 2]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_with_argmax_2d_precomputed_pads", 12)
```

## What changed in the output

```text
x[flat 12]: 13 -> 14
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 13 -> 14
z: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 1]: 13 -> 12
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_with_argmax_2d_precomputed_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_with_argmax_2d_precomputed_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxPool in ONNX — 2d ceil](/blog/ai-onnx-maxpool-2d-ceil/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `13` to `14`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
