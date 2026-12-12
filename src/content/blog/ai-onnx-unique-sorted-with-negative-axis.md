---
title: "Unique in ONNX — sorted with negative axis"
description: "Trace Unique on fixture test_unique_sorted_with_negative_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_with_negative_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value can alter the number of groups as well as inverse indices and counts. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 4 in `X`, change `0` to `1`. The shape of `Y` changes from `[3, 2]` to `[3, 3]`. The shape of `indices` changes from `[2]` to `[3]`. 2 values change in `inverse_indices`. The shape of `counts` changes from `[2]` to `[3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3]` | `1, 0, 0, 1` |

Explicit node attributes are `{"axis": -1, "sorted": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_negative_axis", 4)
```

## What changed in the output

```text
X[flat 4]: 0 -> 1
Y: [3, 2] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [0]: 1 -> 2
counts: [2] -> [3]
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted with axis 3d](/blog/ai-onnx-unique-sorted-with-axis-3d/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
The shape of `Y` moves from `[3, 2]` to `[3, 3]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
