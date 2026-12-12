---
title: "LpPool in ONNX — 2d pads"
description: "Trace LpPool on fixture test_lppool_2d_pads at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部范数池化。固定 test_lppool_2d_pads 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The pooling region determines which windows include the changed value. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 1176 in `x`, change `0.4209183` to `1.420918`. 9 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 28, 28]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [3, 3], "p": 3, "pads": [2, 2, 2, 2]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_pads", 1176)
```

## What changed in the output

```text
x[flat 1176]: 0.4209183 -> 1.420918
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 1, 14, 0]: 1.31736 -> 1.7191
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d dilations](/blog/ai-onnx-lppool-2d-dilations/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 14, 0]`. It moves from `1.31736` to `1.7191`, with 9 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
