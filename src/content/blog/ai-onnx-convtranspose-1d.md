---
title: "ConvTranspose in ONNX — 1d"
description: "In test_convtranspose_1d (opset 22), flat index 1 of X goes from 1 to 2. A single edit gets 6 replies in changed output values."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX ConvTranspose（opset 22，test_convtranspose_1d）中，X 展平后下标 1 处的值从 1 改为 2。一处小改动，在输出端收到了 6 份回信。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 1 in `X`, change `1` to `2`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3]` | `0, 1, 2` |
| `W` | `float32` | `[1, 2, 3]` | `1, 1, 1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_1d", 1)
```

## What changed in the output

```text
X[flat 1]: 1 -> 2
Y: [1, 2, 5] -> [1, 2, 5]
changed = 6
first [0, 0, 1]: 1 -> 2
```

## Try a different input position

```python
probe("test_convtranspose_1d", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5] -> [1, 2, 5]
changed = 6
first [0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — group 2](/blog/ai-onnx-convtranspose-group-2/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 1 and 0 of `X` in separate `ConvTranspose` runs. Each run changed 6 entries in `Y`. The first reported coordinates were `[0, 0, 1]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convtranspose_1d`, can `first` tell you how much the two sets of 6 positions overlap? Which indices would you retain?
