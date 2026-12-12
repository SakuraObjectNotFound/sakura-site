---
title: "Momentum in ONNX — a one-element change"
description: "Trace Momentum on fixture test_momentum at opset 1. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 1 号算子集中观察动量更新。固定 test_momentum 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change to an optimizer input can appear in both the parameter and its carried state. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 0 in `R`, change `0.1` to `1.1`. 2 values change in `X_new`. All values in `V_new` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[2]` | `1.2, 2.8` |
| `G` | `float32` | `[2]` | `-0.94, -2.5` |
| `V` | `float32` | `[2]` | `1.7, 3.6` |

Explicit node attributes are `{"alpha": 0.949999988079071, "beta": 0.10000000149011612, "mode": "standard", "norm_coefficient": 0.0010000000474974513}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_momentum", 0)
```

## What changed in the output

```text
R[flat 0]: 0.1 -> 1.1
X_new: [2] -> [2]
changed = 2
first [0]: 1.13238 -> 0.45618
V_new: [2] -> [2]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_momentum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_momentum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Momentum in ONNX — nesterov momentum](/blog/ai-onnx-nesterov-momentum/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `X_new` at `[0]`. It moves from `1.13238` to `0.45618`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
This input has one position. If you retain the type and shape but choose another valid value, which output would you inspect first?
