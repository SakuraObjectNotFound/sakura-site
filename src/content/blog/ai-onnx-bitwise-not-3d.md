---
title: "BitwiseNot in ONNX — 3d"
description: "In test_bitwise_not_3d (opset 18), flat index 30 of x goes from 49714 to 49715. Who moved? Take attendance and just one output position answers."
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX BitwiseNot（opset 18，test_bitwise_not_3d）中，x 展平后下标 30 处的值从 49714 改为 49715。谁跟着变了？逐项点名，输出里只有一个位置应声。"
---

The integer width controls how many bits are inverted.

At flat index 30 in `x`, change `49714` to `49715`. One value changes in `bitwise_not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint16` | `[3, 4, 5]` | `62501, 33003, 12172, 5192` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_not_3d", 30)
```

## What changed in the output

```text
x[flat 30]: 49714 -> 49715
bitwise_not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 15821 -> 15820
```

## Try a different input position

```python
probe("test_bitwise_not_3d", 0)
```

```text
x[flat 0]: 62501 -> 62502
bitwise_not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 3034 -> 3033
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_not_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_not_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseNot in ONNX — 4d](/blog/ai-onnx-bitwise-not-4d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `BitwiseNot` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `15821` to `15820`. Editing 0 changes `[0, 0, 0]` from `3034` to `3033`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_not_3d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
