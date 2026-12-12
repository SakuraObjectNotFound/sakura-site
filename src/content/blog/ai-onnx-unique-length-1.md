---
title: "Unique in ONNX — length 1"
description: "Trace Unique on fixture test_unique_length_1 at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_length_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value can alter the number of groups as well as inverse indices and counts. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 0 in `X`, change `0` to `1`. One value changes in `Y`. All values in `indices` stay within tolerance. All values in `inverse_indices` stay within tolerance. All values in `counts` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int64` | `[1]` | `0` |

Explicit node attributes are `{"sorted": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_length_1", 0)
```

## What changed in the output

```text
X[flat 0]: 0 -> 1
Y: [1] -> [1]
changed = 1
first [0]: 0 -> 1
indices: [1] -> [1]
changed = 0
inverse_indices: [1] -> [1]
changed = 0
counts: [1] -> [1]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_length_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_length_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted with negative axis](/blog/ai-onnx-unique-sorted-with-negative-axis/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `Y` at `[0]`. It moves from `0` to `1`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
This input has one position. If you retain the type and shape but choose another valid value, which output would you inspect first?
