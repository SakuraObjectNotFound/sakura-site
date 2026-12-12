---
title: "And in ONNX — 4d"
description: "Trace And on fixture test_and4d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑与。固定 test_and4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The other input masks a change wherever its value is false.

At flat index 180 in `x`, change `False` to `True`. All values in `and` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `True, True, False, True` |
| `y` | `bool` | `[3, 4, 5, 6]` | `False, False, False, False` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and4d", 180)
```

## What changed in the output

```text
x[flat 180]: False -> True
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## Try a different input position

```python
probe("test_and4d", 0)
```

```text
x[flat 0]: True -> False
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [And in ONNX — 2d](/blog/ai-onnx-and2d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

In `And`, neither the first edit (`False` to `True`) nor the second (`True` to `False`) changed `and` beyond tolerance. That covers just two changes, at indices 180 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_and4d`. Which value would you change first to make at least one difference visible in `and`, and why?
