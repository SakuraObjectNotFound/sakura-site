---
title: "ConvTranspose in ONNX — 3d"
description: "Trace ConvTranspose on fixture test_convtranspose_3d at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察转置卷积。固定 test_convtranspose_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 30 in `X`, change `30` to `31`. 54 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 4, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3, 3]` | `1, 1, 1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_3d", 30)
```

## What changed in the output

```text
X[flat 30]: 30 -> 31
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 1, 2, 0]: 90 -> 91
```

## Try a different input position

```python
probe("test_convtranspose_3d", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — pad](/blog/ai-onnx-convtranspose-pad/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 30 and 0 of `X` in separate `ConvTranspose` runs. Each run changed 54 entries in `Y`. The first reported coordinates were `[0, 0, 1, 2, 0]` and `[0, 0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convtranspose_3d`, can `first` tell you how much the two sets of 54 positions overlap? Which indices would you retain?
