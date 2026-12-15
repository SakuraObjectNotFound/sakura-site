---
title: "And in ONNX — bcast3v2d"
description: "Guess how far the change travels. The output count stops at one. Hold the other inputs fixed in test_and_bcast3v2d (opset 7) while flat index 30 of x goes from True to False."
pubDate: 2026-07-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX And 的 test_and_bcast3v2d 样例里，x 展平后下标 30 处的值从 True 改为 False，其余输入不动。"
---

The other input masks a change wherever its value is false.

At flat index 30 in `x`, change `True` to `False`. One value changes in `and`.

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

probe("test_and_bcast3v2d", 30)
```

## What changed in the output

```text
x[flat 30]: True -> False
and: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## Try a different input position

```python
probe("test_and_bcast3v2d", 0)
```

```text
x[flat 0]: False -> True
and: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [And in ONNX — 4d](/blog/ai-onnx-and4d/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Each run starts from the original `And` fixture. Perturbing `x` at flat index 30 (`True` to `False`) changes one entry in `and`, compared with 0 at index 0 (`False` to `True`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_and_bcast3v2d`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
