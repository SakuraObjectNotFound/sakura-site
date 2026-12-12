---
title: "BitwiseNot in ONNX — 4d"
description: "Trace BitwiseNot on fixture test_bitwise_not_4d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位取反。固定 test_bitwise_not_4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The integer width controls how many bits are inverted.

At flat index 180 in `x`, change `220` to `221`. One value changes in `bitwise_not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[3, 4, 5, 6]` | `37, 235, 140, 72` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_not_4d", 180)
```

## What changed in the output

```text
x[flat 180]: 220 -> 221
bitwise_not: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 35 -> 34
```

## Try a different input position

```python
probe("test_bitwise_not_4d", 0)
```

```text
x[flat 0]: 37 -> 38
bitwise_not: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: 218 -> 217
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_not_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_not_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseNot in ONNX — 2d](/blog/ai-onnx-bitwise-not-2d/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `BitwiseNot` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `35` to `34`. Editing 0 changes `[0, 0, 0, 0]` from `218` to `217`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_not_4d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
