---
title: "Xor in ONNX — 2d"
description: "Guess how far the change travels. The output count stops at one. Hold the other inputs fixed in test_xor2d (opset 7) while flat index 6 of x goes from True to False."
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX Xor 的 test_xor2d 样例里，x 展平后下标 6 处的值从 True 改为 False，其余输入不动。"
---

Flip one input bit and check the matching positions after broadcasting.

At flat index 6 in `x`, change `True` to `False`. One value changes in `xor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |
| `y` | `bool` | `[3, 4]` | `True, True, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor2d", 6)
```

## What changed in the output

```text
x[flat 6]: True -> False
xor: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: False -> True
```

## Try a different input position

```python
probe("test_xor2d", 0)
```

```text
x[flat 0]: True -> False
xor: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_xor2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Xor in ONNX — bcast3v2d](/blog/ai-onnx-xor-bcast3v2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Xor` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `False` to `True`. Editing 0 changes `[0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_xor2d` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
