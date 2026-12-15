---
title: "SoftmaxCrossEntropyLoss in ONNX — sum log prob"
description: "In test_sce_sum_log_prob (opset 13), flat index 7 of x goes from 0.891773 to 1.891773. One pebble dropped. The ripple reaches 6 output positions."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX SoftmaxCrossEntropyLoss（opset 13，test_sce_sum_log_prob）中，x 展平后下标 7 处的值从 0.891773 改为 1.891773。一颗石子落下去，输出里数到了 6 处涟漪。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`. 5 values change in `log_prob`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |

Explicit node attributes are `{"reduction": "sum"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_sum_log_prob", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 4.684155 -> 5.034676
log_prob: [3, 5] -> [3, 5]
changed = 5
first [1, 0]: -1.655161 -> -2.005683
```

## Try a different input position

```python
probe("test_sce_sum_log_prob", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 4.684155 -> 4.973788
log_prob: [3, 5] -> [3, 5]
changed = 5
first [0, 0]: -1.632154 -> -0.9217879
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_sum_log_prob](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_sum_log_prob)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — mean](/blog/ai-onnx-sce-mean/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 7 and 0 of `x` in separate `SoftmaxCrossEntropyLoss` runs. Each run changed 5 entries in `log_prob`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_sce_sum_log_prob`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
