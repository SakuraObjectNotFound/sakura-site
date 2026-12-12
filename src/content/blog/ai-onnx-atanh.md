---
title: "Atanh in ONNX — a one-element change (Atanh)"
description: "Trace Atanh on fixture test_atanh at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察反双曲正切。固定 test_atanh 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values near either end of the open interval from minus one to one deserve separate checks. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 30 in `x`, change `0.2645556` to `1.264556`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_atanh", 30)
```

## What changed in the output

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.2710005 -> nan
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_atanh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_atanh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Atanh in ONNX — a one-element change](/blog/ai-onnx-atanh-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0]`. It moves from `0.2710005` to `nan`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
