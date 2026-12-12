---
title: "BatchNormalization in ONNX — training mode"
description: "Trace BatchNormalization on fixture test_batchnorm_example_training_mode at opset 15. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 15 号算子集中观察按通道归一化。固定 test_batchnorm_example_training_mode 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The channel statistics, scale and bias each affect the observed output. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 60 in `x`, change `-0.6724604` to `0.3275396`. 40 values change in `y`. One value changes in `output_mean`. One value changes in `output_var`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

Explicit node attributes are `{"training_mode": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example_training_mode", 60)
```

## What changed in the output

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 2.004529 -> 2.00017
output_mean: [3] -> [3]
changed = 1
first [0]: -0.38078 -> -0.37828
output_var: [3] -> [3]
changed = 1
first [0]: 0.9624102 -> 0.9609425
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example_training_mode](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example_training_mode)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BatchNormalization in ONNX — epsilon](/blog/ai-onnx-batchnorm-epsilon/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `2.004529` to `2.00017`, with 40 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
