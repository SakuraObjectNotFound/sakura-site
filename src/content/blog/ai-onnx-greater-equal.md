---
title: "GreaterOrEqual in ONNX — equal"
description: "Trace GreaterOrEqual on fixture test_greater_equal at opset 16. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 16 号算子集中观察大于等于比较。固定 test_greater_equal 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value equal to the threshold already satisfies this comparison. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `greater_equal` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_greater_equal", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_greater_equal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater_equal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GreaterOrEqual in ONNX — equal bcast](/blog/ai-onnx-greater-equal-bcast/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Changing `x` produced no difference above tolerance in `greater_equal`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
