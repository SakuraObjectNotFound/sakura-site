---
title: "BitwiseNot in ONNX — 2d"
description: "In test_bitwise_not_2d (opset 18), flat index 6 of x goes from -848975157 to -848975156. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-05-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX BitwiseNot（opset 18，test_bitwise_not_2d）中，x 展平后下标 6 处的值从 -848975157 改为 -848975156。把两份输出叠起来，容差之外只亮一个点。"
---

The integer width controls how many bits are inverted.

At flat index 6 in `x`, change `-848975157` to `-848975156`. One value changes in `bitwise_not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_not_2d", 6)
```

## What changed in the output

```text
x[flat 6]: -848975157 -> -848975156
bitwise_not: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 848975156 -> 848975155
```

## Try a different input position

```python
probe("test_bitwise_not_2d", 0)
```

```text
x[flat 0]: -356387803 -> -356387802
bitwise_not: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 356387802 -> 356387801
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_not_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_not_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `BitwiseNot` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `848975156` to `848975155`. Editing 0 changes `[0, 0]` from `356387802` to `356387801`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_not_2d` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
