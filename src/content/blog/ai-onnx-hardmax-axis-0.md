---
title: "Hardmax in ONNX — axis 0"
description: "Yes, the edit went through. Every output difference is within tolerance. In test_hardmax_axis_0 (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别怀疑没按保存，差异确实全在容差以内。ONNX Hardmax（opset 13，test_hardmax_axis_0）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

A score can move while the winning position keeps the same one-hot mask.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_axis_0", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_hardmax_axis_0", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Hardmax in ONNX — default axis](/blog/ai-onnx-hardmax-default-axis/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `Hardmax`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `y` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_hardmax_axis_0`. Which value would you change first to make at least one difference visible in `y`, and why?
