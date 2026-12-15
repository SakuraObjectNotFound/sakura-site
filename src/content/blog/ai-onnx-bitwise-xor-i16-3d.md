---
title: "BitwiseXor in ONNX — i16 3d"
description: "Just one output value breaks ranks beyond tolerance. Guess where. In test_bitwise_xor_i16_3d (opset 18), flat index 30 of x goes from 16946 to 16947."
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX BitwiseXor（opset 18，test_bitwise_xor_i16_3d）中，x 展平后下标 30 处的值从 16946 改为 16947。"
---

The operand width and broadcasting shape both matter when comparing bit patterns.

At flat index 30 in `x`, change `16946` to `16947`. One value changes in `bitwisexor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |
| `y` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_xor_i16_3d", 30)
```

## What changed in the output

```text
x[flat 30]: 16946 -> 16947
bitwisexor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_bitwise_xor_i16_3d", 0)
```

```text
x[flat 0]: 29733 -> 29734
bitwisexor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 3
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_i16_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_i16_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseXor in ONNX — i32 2d](/blog/ai-onnx-bitwise-xor-i32-2d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `BitwiseXor` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0` to `1`. Editing 0 changes `[0, 0, 0]` from `0` to `3`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_xor_i16_3d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
