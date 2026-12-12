---
title: "Expand in ONNX — dim changed"
description: "Trace Expand on fixture test_expand_dim_changed at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察广播扩展。固定 test_expand_dim_changed 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A single input coordinate may be represented at many output coordinates. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 1 in `data`, change `2` to `3`. 12 values change in `expanded`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 1]` | `1, 2, 3` |
| `new_shape` | `int64` | `[3]` | `2, 1, 6` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_expand_dim_changed", 1)
```

## What changed in the output

```text
data[flat 1]: 2 -> 3
expanded: [2, 3, 6] -> [2, 3, 6]
changed = 12
first [0, 1, 0]: 2 -> 3
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_expand_dim_changed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_expand_dim_changed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Expand in ONNX — dim unchanged](/blog/ai-onnx-expand-dim-unchanged/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `expanded` at `[0, 1, 0]`. It moves from `2` to `3`, with 12 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
