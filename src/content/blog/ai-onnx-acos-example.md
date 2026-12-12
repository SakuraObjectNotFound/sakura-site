---
title: "Acos in ONNX — a one-element change"
description: "Trace Acos on fixture test_acos_example at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察反余弦。固定 test_acos_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-08-14. First published on 2026-12-12.

Check the input domain before interpreting an angle in radians. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-0.5, 0, 0.5` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acos_example", 1)
```

## See which outputs respond

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 1.570796 -> 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acos_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acos_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `y` at `[1]`. It moves from `1.570796` to `0`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
