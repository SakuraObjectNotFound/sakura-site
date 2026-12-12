---
title: "BatchNormalization in ONNX — epsilon"
description: "Trace BatchNormalization on fixture test_batchnorm_epsilon at opset 15. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 15 号算子集中观察按通道归一化。固定 test_batchnorm_epsilon 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The channel statistics, scale and bias each affect the observed output. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 60 in `x`, change `-0.2961004` to `0.7038996`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.4074618, 1.343954, -0.818221, 0.08270994` |
| `s` | `float32` | `[3]` | `0.7133896, -0.7280577, 0.8395165` |
| `bias` | `float32` | `[3]` | `1.239021, -1.784804, -0.7961859` |
| `mean` | `float32` | `[3]` | `-1.400541, -0.1843506, -1.391193` |
| `var` | `float32` | `[3]` | `0.0446123, 0.7997959, 0.07695644` |

Explicit node attributes are `{"epsilon": 0.009999999776482582}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_epsilon", 60)
```

## What changed in the output

```text
x[flat 60]: -0.2961004 -> 0.7038996
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 4.610528 -> 7.663209
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BatchNormalization in ONNX — a one-element change](/blog/ai-onnx-batchnorm-example/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `y` at `[1, 0, 0, 0]`. It moves from `4.610528` to `7.663209`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
