---
title: "NonZero in ONNX — a one-element change"
description: "Trace NonZero on fixture test_nonzero_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察非零坐标。固定 test_nonzero_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value crossing zero can change the number of returned coordinates. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 2 in `condition`, change `True` to `False`. The shape of `result` changes from `[2, 3]` to `[2, 2]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonzero_example", 2)
```

## What changed in the output

```text
condition[flat 2]: True -> False
result: [2, 3] -> [2, 2]
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonzero_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonzero_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
The shape of `result` moves from `[2, 3]` to `[2, 2]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider
Move the same change to another valid position in `condition` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
