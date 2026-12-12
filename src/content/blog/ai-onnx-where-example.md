---
title: "Where in ONNX — a one-element change"
description: "Trace Where on fixture test_where_example at opset 16. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 16 号算子集中观察按条件选择分支。固定 test_where_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The condition picks the contributing source at each output coordinate. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 2 in `condition`, change `True` to `False`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |
| `x` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `y` | `float32` | `[2, 2]` | `9, 8, 7, 6` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_where_example", 2)
```

## What changed in the output

```text
condition[flat 2]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 3 -> 7
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_where_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_where_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Where in ONNX — long](/blog/ai-onnx-where-long-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `z` at `[1, 0]`. It moves from `3` to `7`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `condition` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
