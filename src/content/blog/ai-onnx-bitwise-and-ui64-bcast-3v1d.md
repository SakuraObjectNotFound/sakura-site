---
title: "BitwiseAnd in ONNX — ui64 bcast 3v1d"
description: "Roll call at the output. Exactly one value raises its hand. In test_bitwise_and_ui64_bcast_3v1d (opset 18), flat index 30 of x goes from 732152370 to 732152371."
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "满场输出，只有一处举手说数值变了。ONNX BitwiseAnd（opset 18，test_bitwise_and_ui64_bcast_3v1d）中，x 展平后下标 30 处的值从 732152370 改为 732152371。"
---

A cleared bit in the mask suppresses that bit in the result.

At flat index 30 in `x`, change `732152370` to `732152371`. One value changes in `bitwiseand`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint64` | `[3, 4, 5]` | `1791095845, 2135392491, 946286476, 1857819720` |
| `y` | `uint64` | `[5]` | `1791095845, 2135392491, 946286476, 1857819720` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_and_ui64_bcast_3v1d", 30)
```

## What changed in the output

```text
x[flat 30]: 732152370 -> 732152371
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 713146400 -> 713146401
```

## Try a different input position

```python
probe("test_bitwise_and_ui64_bcast_3v1d", 0)
```

```text
x[flat 0]: 1791095845 -> 1791095846
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1791095845 -> 1791095844
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_ui64_bcast_3v1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_ui64_bcast_3v1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BitwiseAnd in ONNX — ui8 bcast 4v3d](/blog/ai-onnx-bitwise-and-ui8-bcast-4v3d/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `BitwiseAnd` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `713146400` to `713146401`. Editing 0 changes `[0, 0, 0]` from `1791095845` to `1791095844`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_bitwise_and_ui64_bcast_3v1d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
