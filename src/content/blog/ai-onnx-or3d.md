---
title: "Or in ONNX — 3d"
description: "In test_or3d (opset 7), flat index 30 of x goes from False to True. A round of spot the difference with exactly one output value to circle."
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Or（opset 7，test_or3d）中，x 展平后下标 30 处的值从 False 改为 True。在输出里玩找不同，这局只需圈一处。"
---

A true value in the unchanged operand can mask a changed bit.

At flat index 30 in `x`, change `False` to `True`. One value changes in `or`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, False, True, False` |
| `y` | `bool` | `[3, 4, 5]` | `True, True, True, False` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or3d", 30)
```

## What changed in the output

```text
x[flat 30]: False -> True
or: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: False -> True
```

## Try a different input position

```python
probe("test_or3d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_or3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `Or` fixture. Perturbing `x` at flat index 30 (`False` to `True`) changes one entry in `or`, compared with 0 at index 0 (`True` to `False`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_or3d`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
