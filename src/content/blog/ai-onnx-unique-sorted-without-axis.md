---
title: "Unique in ONNX — sorted without axis"
description: "Trace Unique on fixture test_unique_sorted_without_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_without_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value can alter the number of groups as well as inverse indices and counts. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 3 in `X`, change `3` to `4`. All values in `Y` stay within tolerance. 2 values change in `indices`. One value changes in `inverse_indices`. 2 values change in `counts`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[6]` | `2, 1, 1, 3` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_without_axis", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [4] -> [4]
changed = 0
indices: [4] -> [4]
changed = 2
first [2]: 3 -> 5
inverse_indices: [6] -> [6]
changed = 1
first [3]: 2 -> 3
counts: [4] -> [4]
changed = 2
first [2]: 2 -> 1
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — length 1](/blog/ai-onnx-unique-length-1/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Changing `X` produced no difference above tolerance in `Y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
