---
title: "ConvTranspose in ONNX — pad"
description: "A ripple reaches 18 output positions beyond tolerance. In test_convtranspose_pad (opset 22), flat index 4 of X goes from 4 to 5."
pubDate: 2026-02-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这次有连锁反应，18 个输出位置的差异越过了容差。ONNX ConvTranspose（opset 22，test_convtranspose_pad）中，X 展平后下标 4 处的值从 4 改为 5。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 4 in `X`, change `4` to `5`. 18 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"output_padding": [1, 1], "strides": [3, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_pad", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y: [1, 2, 10, 8] -> [1, 2, 10, 8]
changed = 18
first [0, 0, 3, 2]: 7 -> 8
```

## Try a different input position

```python
probe("test_convtranspose_pad", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 10, 8] -> [1, 2, 10, 8]
changed = 18
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `ConvTranspose` runs. Each run changed 18 entries in `Y`. The first reported coordinates were `[0, 0, 3, 2]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convtranspose_pad`, can `first` tell you how much the two sets of 18 positions overlap? Which indices would you retain?
