---
title: "Adagrad in ONNX — a one-element change"
description: "Trace Adagrad on fixture test_adagrad at opset 1. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 1 号算子集中观察梯度平方累积。固定 test_adagrad 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The accumulator and the updated weight play different roles at the next optimization step. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 0 in `R`, change `0.1` to `1.1`. One value changes in `X_new`. All values in `H_new` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[1]` | `1` |
| `G` | `float32` | `[1]` | `-1` |
| `H` | `float32` | `[1]` | `2` |

Explicit node attributes are `{"decay_factor": 0.10000000149011612, "epsilon": 9.999999747378752e-06, "norm_coefficient": 0.0010000000474974513}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_adagrad", 0)
```

## What changed in the output

```text
R[flat 0]: 0.1 -> 1.1
X_new: [1] -> [1]
changed = 1
first [0]: 1.057696 -> 1.634658
H_new: [1] -> [1]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_adagrad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_adagrad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `X_new` at `[0]`. It moves from `1.057696` to `1.634658`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
This input has one position. If you retain the type and shape but choose another valid value, which output would you inspect first?
