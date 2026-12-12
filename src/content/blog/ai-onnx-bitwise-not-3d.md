---
title: "BitwiseNot in ONNX — 3d"
description: "Trace BitwiseNot on fixture test_bitwise_not_3d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位取反。固定 test_bitwise_not_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
