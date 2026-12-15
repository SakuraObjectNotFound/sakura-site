---
title: "ConvTranspose in ONNX — group 2"
description: "Hold the other inputs fixed in test_convtranspose_group_2 (opset 22) while flat index 9 of X goes from 9 to 10. One number edited, 9 output differences to circle."
pubDate: 2026-07-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ConvTranspose 的 test_convtranspose_group_2 样例里，X 展平后下标 9 处的值从 9 改为 10，其余输入不动。只动了一个数，输出却要画 9 个圈才能标完。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 9 in `X`, change `9` to `10`. 9 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 2, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[2, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"group": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_group_2", 9)
```

## What changed in the output

```text
X[flat 9]: 9 -> 10
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 9
first [0, 1, 0, 0]: 9 -> 10
```

## Try a different input position

```python
probe("test_convtranspose_group_2", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 9
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_group_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_group_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — pads](/blog/ai-onnx-convtranspose-pads/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 9 and 0 of `X` in separate `ConvTranspose` runs. Each run changed 9 entries in `Y`. The first reported coordinates were `[0, 1, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convtranspose_group_2`, can `first` tell you how much the two sets of 9 positions overlap? Which indices would you retain?
