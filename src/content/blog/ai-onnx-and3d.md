---
title: "And in ONNX — 3d"
description: "Yes, the edit went through. Every output difference is within tolerance. Hold the other inputs fixed in test_and3d (opset 7) while flat index 30 of x goes from False to True."
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别怀疑没按保存，差异确实全在容差以内。在 ONNX And 的 test_and3d 样例里，x 展平后下标 30 处的值从 False 改为 True，其余输入不动。"
---

The other input masks a change wherever its value is false.

At flat index 30 in `x`, change `False` to `True`. All values in `and` stay within tolerance.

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

probe("test_and3d", 30)
```

## What changed in the output

```text
x[flat 30]: False -> True
and: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_and3d", 0)
```

```text
x[flat 0]: True -> False
and: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: True -> False
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [And in ONNX — bcast4v4d](/blog/ai-onnx-and-bcast4v4d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `And` fixture. Perturbing `x` at flat index 30 (`False` to `True`) changes 0 entries in `and`, compared with 1 at index 0 (`True` to `False`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_and3d`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
