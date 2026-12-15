---
title: "And in ONNX — 2d"
description: "Hold the other inputs fixed in test_and2d (opset 7) while flat index 6 of x goes from True to False. One edit in, exactly one changed value out. A coincidence?"
pubDate: 2026-01-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX And 的 test_and2d 样例里，x 展平后下标 6 处的值从 True 改为 False，其余输入不动。输入换了个数，输出也恰好只换了一个。巧合吗？"
---

The other input masks a change wherever its value is false.

At flat index 6 in `x`, change `True` to `False`. One value changes in `and`.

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

probe("test_and2d", 6)
```

## What changed in the output

```text
x[flat 6]: True -> False
and: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: True -> False
```

## Try a different input position

```python
probe("test_and2d", 0)
```

```text
x[flat 0]: True -> False
and: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: True -> False
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [And in ONNX — bcast4v3d](/blog/ai-onnx-and-bcast4v3d/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `And` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `True` to `False`. Editing 0 changes `[0, 0]` from `True` to `False`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_and2d` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
