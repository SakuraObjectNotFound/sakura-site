---
title: "BitwiseXor in ONNX — ui8 bcast 4v3d"
description: "Trace BitwiseXor on fixture test_bitwise_xor_ui8_bcast_4v3d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位异或。固定 test_bitwise_xor_ui8_bcast_4v3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The operand width and broadcasting shape both matter when comparing bit patterns. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 180 in `x`, change `220` to `221`. One value changes in `bitwisexor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[3, 4, 5, 6]` | `37, 235, 140, 72` |
| `y` | `uint8` | `[4, 5, 6]` | `37, 235, 140, 72` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_xor_ui8_bcast_4v3d", 180)
```

## What changed in the output

```text
x[flat 180]: 220 -> 221
bitwisexor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 155 -> 154
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_ui8_bcast_4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_ui8_bcast_4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseXor in ONNX — i16 3d](/blog/ai-onnx-bitwise-xor-i16-3d/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `bitwisexor` at `[1, 2, 0, 0]`. It moves from `155` to `154`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
