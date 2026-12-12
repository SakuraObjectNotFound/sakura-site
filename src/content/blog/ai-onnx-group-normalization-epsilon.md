---
title: "GroupNormalization in ONNX — epsilon"
description: "Trace GroupNormalization on fixture test_group_normalization_epsilon at opset 21. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 21 号算子集中观察分组归一化。固定 test_group_normalization_epsilon 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Elements in the same normalization group share statistics. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 24 in `x`, change `2.269755` to `3.269755`. 8 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 2, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `scale` | `float32` | `[4]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |
| `bias` | `float32` | `[4]` | `-0.5108051, -1.180632, -0.02818223, 0.4283319` |

Explicit node attributes are `{"epsilon": 0.009999999776482582, "num_groups": 2}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_group_normalization_epsilon", 24)
```

## What changed in the output

```text
x[flat 24]: 2.269755 -> 3.269755
y: [3, 4, 2, 2] -> [3, 4, 2, 2]
changed = 8
first [1, 2, 0, 0]: -1.435646 -> -1.787774
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_group_normalization_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_group_normalization_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GroupNormalization in ONNX — a one-element change](/blog/ai-onnx-group-normalization-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0, 0]`. It moves from `-1.435646` to `-1.787774`, with 8 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
