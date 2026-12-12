---
title: "BitwiseXor in ONNX — ui64 bcast 3v1d"
description: "Trace BitwiseXor on fixture test_bitwise_xor_ui64_bcast_3v1d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位异或。固定 test_bitwise_xor_ui64_bcast_3v1d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The operand width and broadcasting shape both matter when comparing bit patterns. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 30 in `x`, change `732152370` to `732152371`. One value changes in `bitwisexor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint64` | `[3, 4, 5]` | `1791095845, 2135392491, 946286476, 1857819720` |
| `y` | `uint64` | `[5]` | `1791095845, 2135392491, 946286476, 1857819720` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_xor_ui64_bcast_3v1d", 30)
```

## What changed in the output

```text
x[flat 30]: 732152370 -> 732152371
bitwisexor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1096955415 -> 1096955414
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_ui64_bcast_3v1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_ui64_bcast_3v1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `bitwisexor` at `[1, 2, 0]`. It moves from `1096955415` to `1096955414`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
