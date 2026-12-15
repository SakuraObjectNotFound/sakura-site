---
title: "LogSoftmax in ONNX — axis 0"
description: "One input stands up. 3 output positions follow. In test_logsoftmax_axis_0 (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 3 处跟着起身。ONNX LogSoftmax（opset 13，test_logsoftmax_axis_0）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

One changed score affects the shared normalizer along the selected axis.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 3 values change in `y`.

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

probe("test_logsoftmax_axis_0", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 2, 0]: -1.418514 -> -1.769531
```

## Try a different input position

```python
probe("test_logsoftmax_axis_0", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 0, 0]: -1.305628 -> -0.6879322
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `LogSoftmax` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[0, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_logsoftmax_axis_0`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
