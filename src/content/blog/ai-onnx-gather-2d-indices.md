---
title: "Gather in ONNX — 2d indices"
description: "Trace Gather on fixture test_gather_2d_indices at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按索引取片。固定 test_gather_2d_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A modified input position matters only if the index list references it. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 4 in `data`, change `1.867558` to `2.867558`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[1, 2]` | `0, 2` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_2d_indices", 4)
```

## What changed in the output

```text
data[flat 4]: 1.867558 -> 2.867558
y: [3, 1, 2] -> [3, 1, 2]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_2d_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_2d_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gather in ONNX — negative indices](/blog/ai-onnx-gather-negative-indices/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Changing `data` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
