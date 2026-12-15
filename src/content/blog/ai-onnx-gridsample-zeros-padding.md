---
title: "GridSample in ONNX — zeros padding"
description: "Hold the other inputs fixed in test_gridsample_zeros_padding (opset 22) while flat index 3 of X goes from 3 to 4. So much for bringing just one friend. The edit changes 2 output values."
pubDate: 2026-04-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX GridSample 的 test_gridsample_zeros_padding 样例里，X 展平后下标 3 处的值从 3 改为 4，其余输入不动。谁说一人只能带一位朋友？输出端有 2 处变化。"
---

Interpolation mode and boundary handling select which source pixels reach an output.

At flat index 3 in `X`, change `3` to `4`. 2 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-10, -10, -5, -5` |

Explicit node attributes are `{"padding_mode": "zeros"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_zeros_padding", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 2
first [0, 0, 0, 2]: 1.7 -> 1.91
```

## Try a different input position

```python
probe("test_gridsample_zeros_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 2
first [0, 0, 0, 2]: 1.7 -> 1.91
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_zeros_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_zeros_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GridSample in ONNX — border padding](/blog/ai-onnx-gridsample-border-padding/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 3 and 0 of `X` in separate `GridSample` runs. Each run changed 2 entries in `Y`. The first reported coordinates were `[0, 0, 0, 2]` and `[0, 0, 0, 2]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gridsample_zeros_padding`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
