---
title: "RMSNormalization in ONNX — 4d axis0"
description: "Trace RMSNormalization on fixture test_rms_normalization_4d_axis0 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察均方根归一化。固定 test_rms_normalization_4d_axis0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The root-mean-square denominator couples values across the normalized axes. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 119 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis0", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 119
first [0, 0, 0, 0]: 0.6302858 -> 0.6311034
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RMSNormalization in ONNX — 2d axis1](/blog/ai-onnx-rms-normalization-2d-axis1/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 0, 0]`. It moves from `0.6302858` to `0.6311034`, with 119 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
