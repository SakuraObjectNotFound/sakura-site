---
title: "LogSoftmax in ONNX — axis 2"
description: "Hold the other inputs fixed in test_logsoftmax_axis_2 (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947. So much for bringing just one friend. The edit changes 5 output values."
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX LogSoftmax 的 test_logsoftmax_axis_2 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。谁说一人只能带一位朋友？输出端有 5 处变化。"
---

One changed score affects the shared normalizer along the selected axis.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 5 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"axis": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_axis_2", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [1, 2, 0]: -2.464021 -> -1.600484
```

## Try a different input position

```python
probe("test_logsoftmax_axis_2", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [0, 0, 0]: -1.488776 -> -0.8164438
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_axis_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_axis_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LogSoftmax in ONNX — default axis](/blog/ai-onnx-logsoftmax-default-axis/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `LogSoftmax` runs. Each run changed 5 entries in `y`. The first reported coordinates were `[1, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_logsoftmax_default_axis`](/blog/ai-onnx-logsoftmax-default-axis/). Start with `axis` (`2` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_logsoftmax_axis_2`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
