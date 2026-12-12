---
title: "Unique in ONNX — sorted with axis"
description: "Trace Unique on fixture test_unique_sorted_with_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_with_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value can alter the number of groups as well as inverse indices and counts.

At flat index 4 in `X`, change `0` to `1`. The shape of `Y` changes from `[2, 3]` to `[3, 3]`. The shape of `indices` changes from `[2]` to `[3]`. 2 values change in `inverse_indices`. The shape of `counts` changes from `[2]` to `[3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3]` | `1, 0, 0, 1` |

Explicit node attributes are `{"axis": 0, "sorted": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_axis", 4)
```

## What changed in the output

```text
X[flat 4]: 0 -> 1
Y: [2, 3] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [1]: 0 -> 1
counts: [2] -> [3]
```

## Try a different input position

```python
probe("test_unique_sorted_with_axis", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 3] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [0]: 0 -> 1
counts: [2] -> [3]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `Unique` runs. Each run changed 2 entries in `inverse_indices`. The first reported coordinates were `[1]` and `[0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_unique_sorted_with_axis`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
