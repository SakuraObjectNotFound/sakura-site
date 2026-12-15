---
title: "Or in ONNX — 2d"
description: "Can the edit pass unnoticed? This time every difference stays within tolerance. Hold the other inputs fixed in test_or2d (opset 7) while flat index 6 of x goes from True to False."
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "动过的输入能躲过检查吗？这次输出差异都在容差内。在 ONNX Or 的 test_or2d 样例里，x 展平后下标 6 处的值从 True 改为 False，其余输入不动。"
---

A true value in the unchanged operand can mask a changed bit.

At flat index 6 in `x`, change `True` to `False`. All values in `or` stay within tolerance.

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

probe("test_or2d", 6)
```

## What changed in the output

```text
x[flat 6]: True -> False
or: [3, 4] -> [3, 4]
changed = 0
```

## Try a different input position

```python
probe("test_or2d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4] -> [3, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_or2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Or in ONNX — 3d](/blog/ai-onnx-or3d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

In `Or`, neither the first edit (`True` to `False`) nor the second (`True` to `False`) changed `or` beyond tolerance. That covers just two changes, at indices 6 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_or2d`. Which value would you change first to make at least one difference visible in `or`, and why?
