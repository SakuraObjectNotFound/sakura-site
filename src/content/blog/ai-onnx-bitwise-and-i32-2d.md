---
title: "BitwiseAnd in ONNX — i32 2d"
description: "Trace BitwiseAnd on fixture test_bitwise_and_i32_2d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位与。固定 test_bitwise_and_i32_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A cleared bit in the mask suppresses that bit in the result.

At flat index 6 in `x`, change `-848975157` to `-848975156`. One value changes in `bitwiseand`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |
| `y` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_and_i32_2d", 6)
```

## What changed in the output

```text
x[flat 6]: -848975157 -> -848975156
bitwiseand: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: -848975157 -> -848975160
```

## Try a different input position

```python
probe("test_bitwise_and_i32_2d", 0)
```

```text
x[flat 0]: -356387803 -> -356387802
bitwiseand: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: -356387803 -> -356387804
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_i32_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_i32_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseAnd in ONNX — ui64 bcast 3v1d](/blog/ai-onnx-bitwise-and-ui64-bcast-3v1d/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `BitwiseAnd` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `-848975157` to `-848975160`. Editing 0 changes `[0, 0]` from `-356387803` to `-356387804`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_and_i32_2d` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
