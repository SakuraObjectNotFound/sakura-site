---
title: "LogSoftmax in ONNX — large number"
description: "One number edited, 4 output differences to circle. Hold the other inputs fixed in test_logsoftmax_large_number (opset 13) while flat index 4 of x goes from 10000 to 10001."
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 4 个圈才能标完。在 ONNX LogSoftmax 的 test_logsoftmax_large_number 样例里，x 展平后下标 4 处的值从 10000 改为 10001，其余输入不动。"
---

One changed score affects the shared normalizer along the selected axis.

At flat index 4 in `x`, change `10000` to `10001`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 4]` | `0, 1, 2, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_large_number", 4)
```

## What changed in the output

```text
x[flat 4]: 10000 -> 10001
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: -3.44019 -> -2.493812
```

## Try a different input position

```python
probe("test_logsoftmax_large_number", 0)
```

```text
x[flat 0]: 0 -> 1
y: [2, 4] -> [2, 4]
changed = 4
first [0, 0]: -3.44019 -> -2.493812
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_large_number](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_large_number)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LogSoftmax in ONNX — 1](/blog/ai-onnx-logsoftmax-example-1/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 4 and 0 of `x` in separate `LogSoftmax` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_logsoftmax_large_number`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
