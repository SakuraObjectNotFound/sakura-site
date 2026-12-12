---
title: "Tile in ONNX — a one-element change"
description: "Trace Tile on fixture test_tile at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察平铺复制。固定 test_tile 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The repeat counts determine how many copies of one changed input appear.

At flat index 60 in `x`, change `0.1589696` to `1.15897`. 336 values change in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[4]` | `7, 6, 4, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tile", 60)
```

## What changed in the output

```text
x[flat 60]: 0.1589696 -> 1.15897
z: [14, 18, 16, 10] -> [14, 18, 16, 10]
changed = 336
first [1, 0, 0, 0]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_tile", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [14, 18, 16, 10] -> [14, 18, 16, 10]
changed = 336
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tile](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tile)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 60 and 0 of `x` in separate `Tile` runs. Each run changed 336 entries in `z`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_tile`, can `first` tell you how much the two sets of 336 positions overlap? Which indices would you retain?
