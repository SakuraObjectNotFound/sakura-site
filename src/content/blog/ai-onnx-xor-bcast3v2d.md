---
title: "Xor in ONNX — bcast3v2d"
description: "Hold the other inputs fixed in test_xor_bcast3v2d (opset 7) while flat index 30 of x goes from True to False. Just one output value breaks ranks beyond tolerance. Guess where."
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Xor 的 test_xor_bcast3v2d 样例里，x 展平后下标 30 处的值从 True 改为 False，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
---

Flip one input bit and check the matching positions after broadcasting.

At flat index 30 in `x`, change `True` to `False`. One value changes in `xor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `False, False, True, False` |
| `y` | `bool` | `[4, 5]` | `False, False, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor_bcast3v2d", 30)
```

## What changed in the output

```text
x[flat 30]: True -> False
xor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: False -> True
```

## Try a different input position

```python
probe("test_xor_bcast3v2d", 0)
```

```text
x[flat 0]: False -> True
xor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_xor_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Xor in ONNX — 4d](/blog/ai-onnx-xor4d/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Xor` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `False` to `True`. Editing 0 changes `[0, 0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

Compare the inputs here (`bool [3, 4, 5], bool [4, 5]`) with those in [`test_xor3d`](/blog/ai-onnx-xor3d/) (`bool [3, 4, 5], bool [3, 4, 5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_xor_bcast3v2d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
