---
title: "Transpose in ONNX — all permutations 4"
description: "Trace Transpose on fixture test_transpose_all_permutations_4 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察交换张量轴。固定 test_transpose_all_permutations_4 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The permutation gives the output coordinate of a changed input. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `transposed`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"perm": [2, 0, 1]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_transpose_all_permutations_4", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
transposed: [4, 2, 3] -> [4, 2, 3]
changed = 1
first [0, 1, 0]: 0.5680445 -> 1.568045
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_transpose_all_permutations_4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_transpose_all_permutations_4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Transpose in ONNX — all permutations 5](/blog/ai-onnx-transpose-all-permutations-5/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `transposed` at `[0, 1, 0]`. It moves from `0.5680445` to `1.568045`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
