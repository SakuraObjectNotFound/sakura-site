---
title: "ReduceL2 in ONNX — negative axes keep dims"
description: "Trace ReduceL2 on fixture test_reduce_l2_negative_axes_keep_dims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察欧几里得范数。固定 test_reduce_l2_negative_axes_keep_dims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-08-19. First published on 2026-12-12.

A single squared term changes the norm of its entire reduction group. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `-1` |

Explicit node attributes are `{"keepdims": 1}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_l2_negative_axes_keep_dims_example", 6)
```

## See which outputs respond

```text
data[flat 6]: 7 -> 8
reduced: [3, 2, 1] -> [3, 2, 1]
changed = 1
first [1, 1, 0]: 10.63015 -> 11.31371
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_l2_negative_axes_keep_dims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_l2_negative_axes_keep_dims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceL2 in ONNX — do not keepdims](/blog/ai-onnx-reduce-l2-do-not-keepdims-example/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `reduced` at `[1, 1, 0]`. It moves from `10.63015` to `11.31371`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
