---
title: "Tile in ONNX — precomputed"
description: "Trace Tile on fixture test_tile_precomputed at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察平铺复制。固定 test_tile_precomputed 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The repeat counts determine how many copies of one changed input appear.

At flat index 2 in `x`, change `2` to `3`. 4 values change in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 2]` | `0, 1, 2, 3` |
| `y` | `int64` | `[2]` | `2, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tile_precomputed", 2)
```

## What changed in the output

```text
x[flat 2]: 2 -> 3
z: [4, 4] -> [4, 4]
changed = 4
first [1, 0]: 2 -> 3
```

## Try a different input position

```python
probe("test_tile_precomputed", 0)
```

```text
x[flat 0]: 0 -> 1
z: [4, 4] -> [4, 4]
changed = 4
first [0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tile_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tile_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Tile in ONNX — a one-element change](/blog/ai-onnx-tile/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I changed flat indices 2 and 0 of `x` in separate `Tile` runs. Each run changed 4 entries in `z`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_tile_precomputed`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
