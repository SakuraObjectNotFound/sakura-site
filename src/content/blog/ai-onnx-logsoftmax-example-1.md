---
title: "LogSoftmax in ONNX — 1"
description: "One edit in the log, 3 changed output values on the tally. Hold the other inputs fixed in test_logsoftmax_example_1 (opset 13) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 3 行变化要记。在 ONNX LogSoftmax 的 test_logsoftmax_example_1 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

One changed score affects the shared normalizer along the selected axis.

At flat index 1 in `x`, change `0` to `1`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_example_1", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: -2.407606 -> -2.758624
```

## Try a different input position

```python
probe("test_logsoftmax_example_1", 0)
```

```text
x[flat 0]: -1 -> 0
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: -2.407606 -> -1.551445
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_example_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_example_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LogSoftmax in ONNX — axis 2](/blog/ai-onnx-logsoftmax-axis-2/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 1 and 0 of `x` in separate `LogSoftmax` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[0, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_logsoftmax_example_1`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
