---
title: "Or in ONNX — bcast4v2d"
description: "Trace Or on fixture test_or_bcast4v2d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑或。固定 test_or_bcast4v2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A true value in the unchanged operand can mask a changed bit.

At flat index 180 in `x`, change `False` to `True`. One value changes in `or`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `True, False, True, False` |
| `y` | `bool` | `[5, 6]` | `False, False, False, False` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or_bcast4v2d", 180)
```

## What changed in the output

```text
x[flat 180]: False -> True
or: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: False -> True
```

## Try a different input position

```python
probe("test_or_bcast4v2d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: True -> False
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_or_bcast4v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or_bcast4v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Or in ONNX — bcast3v1d](/blog/ai-onnx-or-bcast3v1d/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Or` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `False` to `True`. Editing 0 changes `[0, 0, 0, 0]` from `True` to `False`. A count alone would miss a misplaced value.

Compare the inputs here (`bool [3, 4, 5, 6], bool [5, 6]`) with those in [`test_or4d`](/blog/ai-onnx-or4d/) (`bool [3, 4, 5, 6], bool [3, 4, 5, 6]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_or_bcast4v2d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
