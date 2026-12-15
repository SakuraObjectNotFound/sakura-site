---
title: "Not in ONNX — 4d"
description: "Hold the other inputs fixed in test_not_4d (opset 1) while flat index 180 of x goes from True to False. Guess how far the change travels. The output count stops at one."
pubDate: 2026-02-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Not 的 test_not_4d 样例里，x 展平后下标 180 处的值从 True 改为 False，其余输入不动。先猜变化会传多远。揭晓答案，输出只动了一处。"
---

The output retains the input layout and reverses truth values.

At flat index 180 in `x`, change `True` to `False`. One value changes in `not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `True, False, True, False` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_not_4d", 180)
```

## What changed in the output

```text
x[flat 180]: True -> False
not: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: False -> True
```

## Try a different input position

```python
probe("test_not_4d", 0)
```

```text
x[flat 0]: True -> False
not: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_not_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_not_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Not` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `False` to `True`. Editing 0 changes `[0, 0, 0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_not_4d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
