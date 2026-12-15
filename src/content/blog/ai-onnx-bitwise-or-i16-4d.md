---
title: "BitwiseOr in ONNX — i16 4d"
description: "One changed output value is enough for a little index detective work. In test_bitwise_or_i16_4d (opset 18), flat index 180 of x goes from 92 to 93."
pubDate: 2026-02-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。ONNX BitwiseOr（opset 18，test_bitwise_or_i16_4d）中，x 展平后下标 180 处的值从 92 改为 93。"
---

Bits already set by the other operand remain set.

At flat index 180 in `x`, change `92` to `93`. One value changes in `bitwiseor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int8` | `[3, 4, 5, 6]` | `-91, 107, 12, -56` |
| `y` | `int8` | `[3, 4, 5, 6]` | `-91, 107, 12, -56` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_or_i16_4d", 180)
```

## What changed in the output

```text
x[flat 180]: 92 -> 93
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 92 -> 93
```

## Try a different input position

```python
probe("test_bitwise_or_i16_4d", 0)
```

```text
x[flat 0]: -91 -> -90
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: -91 -> -89
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_i16_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_i16_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseOr in ONNX — ui64 bcast 3v1d](/blog/ai-onnx-bitwise-or-ui64-bcast-3v1d/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `BitwiseOr` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `92` to `93`. Editing 0 changes `[0, 0, 0, 0]` from `-91` to `-89`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_or_i16_4d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
