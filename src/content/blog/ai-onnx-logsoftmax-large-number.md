---
title: "LogSoftmax in ONNX — large number"
description: "Trace LogSoftmax on fixture test_logsoftmax_large_number at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察对数概率归一化。固定 test_logsoftmax_large_number 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
