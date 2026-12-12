---
title: "BitwiseOr in ONNX — ui8 bcast 4v3d"
description: "Trace BitwiseOr on fixture test_bitwise_or_ui8_bcast_4v3d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位或。固定 test_bitwise_or_ui8_bcast_4v3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Bits already set by the other operand remain set.

At flat index 180 in `x`, change `220` to `221`. All values in `bitwiseor` stay within tolerance.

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

probe("test_bitwise_or_ui8_bcast_4v3d", 180)
```

## What changed in the output

```text
x[flat 180]: 220 -> 221
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_ui8_bcast_4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_ui8_bcast_4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseOr in ONNX — i32 2d](/blog/ai-onnx-bitwise-or-i32-2d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Changing `x` produced no difference above tolerance in `bitwiseor`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 360 values in `bitwiseor` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
