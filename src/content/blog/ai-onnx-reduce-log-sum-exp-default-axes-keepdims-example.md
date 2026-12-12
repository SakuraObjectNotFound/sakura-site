---
title: "ReduceLogSumExp in ONNX — default axes keepdims"
description: "Trace ReduceLogSumExp on fixture test_reduce_log_sum_exp_default_axes_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察指数和的对数。固定 test_reduce_log_sum_exp_default_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The largest values can dominate the grouped result. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 6 in `data`, change `40` to `41`. All values in `reduced` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float64` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSumExp in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-log-sum-exp-negative-axes-keepdims-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Changing `data` produced no difference above tolerance in `reduced`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
