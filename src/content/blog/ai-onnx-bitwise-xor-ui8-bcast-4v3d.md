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

The operand width and broadcasting shape both matter when comparing bit patterns.

At flat index 180 in `x`, change `220` to `221`. One value changes in `bitwisexor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[3, 4, 5, 6]` | `37, 235, 140, 72` |
| `y` | `uint8` | `[4, 5, 6]` | `37, 235, 140, 72` |

This node uses default attributes.

## Run the experiment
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

## Try a different input position

```python
probe("test_bitwise_xor_ui8_bcast_4v3d", 0)
```

```text
x[flat 0]: 37 -> 38
bitwisexor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: 0 -> 3
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_ui8_bcast_4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_ui8_bcast_4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseXor in ONNX — i16 3d](/blog/ai-onnx-bitwise-xor-i16-3d/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `BitwiseXor` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `155` to `154`. Editing 0 changes `[0, 0, 0, 0]` from `0` to `3`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_xor_ui8_bcast_4v3d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
