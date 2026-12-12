---
title: "TopK in ONNX — same values"
description: "Trace TopK on fixture test_top_k_same_values at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察选择前 K 项。固定 test_top_k_same_values 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inspect the values and indices together, especially when scores tie. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 2 in `x`, change `0` to `1`. One value changes in `values`. 3 values change in `indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[4]` | `0, 0, 0, 0` |
| `k` | `int64` | `[1]` | `3` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_same_values", 2)
```

## What changed in the output

```text
x[flat 2]: 0 -> 1
values: [3] -> [3]
changed = 1
first [0]: 0 -> 1
indices: [3] -> [3]
changed = 3
first [0]: 0 -> 2
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_top_k_same_values](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_same_values)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TopK in ONNX — negative axis](/blog/ai-onnx-top-k-negative-axis/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `values` at `[0]`. It moves from `0` to `1`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
