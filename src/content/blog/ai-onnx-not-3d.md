---
title: "Not in ONNX — 3d"
description: "A round of spot the difference with exactly one output value to circle. In test_not_3d (opset 1), flat index 30 of x goes from False to True."
pubDate: 2026-11-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。ONNX Not（opset 1，test_not_3d）中，x 展平后下标 30 处的值从 False 改为 True。"
---

The output retains the input layout and reverses truth values.

At flat index 30 in `x`, change `False` to `True`. One value changes in `not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, True, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_not_3d", 30)
```

## What changed in the output

```text
x[flat 30]: False -> True
not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## Try a different input position

```python
probe("test_not_3d", 0)
```

```text
x[flat 0]: True -> False
not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_not_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_not_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Not in ONNX — 2d](/blog/ai-onnx-not-2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Not` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `True` to `False`. Editing 0 changes `[0, 0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_not_3d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
