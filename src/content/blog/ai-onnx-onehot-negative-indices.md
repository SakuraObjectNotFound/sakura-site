---
title: "OneHot in ONNX — negative indices"
description: "Trace OneHot on fixture test_onehot_negative_indices at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察类别独热编码。固定 test_onehot_negative_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

An index change can switch off one class position and switch on another.

At flat index 1 in `indices`, change `-7` to `-6`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `indices` | `int64` | `[3]` | `0, -7, -8` |
| `depth` | `float32` | `[]` | `10` |
| `values` | `float32` | `[2]` | `1, 3` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_negative_indices", 1)
```

## What changed in the output

```text
indices[flat 1]: -7 -> -6
y: [3, 10] -> [3, 10]
changed = 2
first [1, 3]: 3 -> 1
```

## Try a different input position

```python
probe("test_onehot_negative_indices", 0)
```

```text
indices[flat 0]: 0 -> 1
y: [3, 10] -> [3, 10]
changed = 2
first [0, 0]: 3 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_onehot_negative_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_negative_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [OneHot in ONNX — without axis](/blog/ai-onnx-onehot-without-axis/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 1 and 0 of `indices` in separate `OneHot` runs. Each run changed 2 entries in `y`. The first reported coordinates were `[1, 3]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_onehot_negative_indices`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
