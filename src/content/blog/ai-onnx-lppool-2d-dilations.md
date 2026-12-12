---
title: "LpPool in ONNX — 2d dilations"
description: "Trace LpPool on fixture test_lppool_2d_dilations at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部范数池化。固定 test_lppool_2d_dilations 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-06-07. First published on 2026-12-12.

The pooling region determines which windows include the changed value. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

Explicit node attributes are `{"dilations": [2, 2], "kernel_shape": [2, 2], "p": 2, "strides": [1, 1]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_dilations", 8)
```

## See which outputs respond

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 14.56022 -> 15.19868
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d same lower](/blog/ai-onnx-lppool-2d-same-lower/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `14.56022` to `15.19868`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
