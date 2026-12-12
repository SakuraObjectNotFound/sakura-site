---
title: "Expand in ONNX — dim unchanged"
description: "Trace Expand on fixture test_expand_dim_unchanged at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察广播扩展。固定 test_expand_dim_unchanged 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A single input coordinate may be represented at many output coordinates.

At flat index 1 in `data`, change `2` to `3`. 4 values change in `expanded`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 1]` | `1, 2, 3` |
| `new_shape` | `int64` | `[2]` | `3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_expand_dim_unchanged", 1)
```

## What changed in the output

```text
data[flat 1]: 2 -> 3
expanded: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 2 -> 3
```

## Try a different input position

```python
probe("test_expand_dim_unchanged", 0)
```

```text
data[flat 0]: 1 -> 2
expanded: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_expand_dim_unchanged](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_expand_dim_unchanged)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 1 and 0 of `data` in separate `Expand` runs. Each run changed 4 entries in `expanded`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_expand_dim_unchanged`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
