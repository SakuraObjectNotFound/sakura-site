---
title: "OneHot in ONNX — without axis"
description: "In test_onehot_without_axis (opset 11), flat index 1 of indices goes from 7 to 8. One pebble dropped. The ripple reaches 2 output positions."
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX OneHot（opset 11，test_onehot_without_axis）中，indices 展平后下标 1 处的值从 7 改为 8。一颗石子落下去，输出里数到了 2 处涟漪。"
---

An index change can switch off one class position and switch on another.

At flat index 1 in `indices`, change `7` to `8`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `indices` | `int64` | `[3]` | `0, 7, 8` |
| `depth` | `float32` | `[]` | `12` |
| `values` | `int32` | `[2]` | `2, 5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_without_axis", 1)
```

## What changed in the output

```text
indices[flat 1]: 7 -> 8
y: [3, 12] -> [3, 12]
changed = 2
first [1, 7]: 5 -> 2
```

## Try a different input position

```python
probe("test_onehot_without_axis", 0)
```

```text
indices[flat 0]: 0 -> 1
y: [3, 12] -> [3, 12]
changed = 2
first [0, 0]: 5 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_onehot_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [OneHot in ONNX — with negative axis](/blog/ai-onnx-onehot-with-negative-axis/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 1 and 0 of `indices` in separate `OneHot` runs. Each run changed 2 entries in `y`. The first reported coordinates were `[1, 7]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_onehot_without_axis`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
