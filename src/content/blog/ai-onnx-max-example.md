---
title: "Max in ONNX — a one-element change"
description: "Trace Max on fixture test_max_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素最大值。固定 test_max_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a losing operand can leave the winning value untouched. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 1 in `data_0`, change `2` to `3`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |
| `data_1` | `float32` | `[3]` | `1, 4, 4` |
| `data_2` | `float32` | `[3]` | `2, 5, 3` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_example", 1)
```

## What changed in the output

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_max_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Max in ONNX — float32](/blog/ai-onnx-max-float32/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Changing `data_0` produced no difference above tolerance in `result`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `data_0` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
