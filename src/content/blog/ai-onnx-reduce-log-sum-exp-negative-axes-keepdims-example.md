---
title: "ReduceLogSumExp in ONNX — negative axes keepdims"
description: "Trace ReduceLogSumExp on fixture test_reduce_log_sum_exp_negative_axes_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察指数和的对数。固定 test_reduce_log_sum_exp_negative_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-10-27. First published on 2026-12-12.

The largest values can dominate the grouped result. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float64` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `-2` |

Explicit node attributes are `{"keepdims": 1}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_negative_axes_keepdims_example", 6)
```

## See which outputs respond

```text
data[flat 6]: 40 -> 41
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 40.00005 -> 41.00002
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSumExp in ONNX — do not keepdims](/blog/ai-onnx-reduce-log-sum-exp-do-not-keepdims-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `reduced` at `[1, 0, 0]`. It moves from `40.00005` to `41.00002`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
