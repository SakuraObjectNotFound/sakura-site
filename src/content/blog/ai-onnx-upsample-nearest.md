---
title: "Upsample in ONNX — nearest"
description: "Trace Upsample on fixture test_upsample_nearest at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察上采样。固定 test_upsample_nearest 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Scale factors and interpolation govern how many output positions reuse an input.

At flat index 2 in `X`, change `3` to `4`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 3` |

Explicit node attributes are `{"mode": "nearest"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_upsample_nearest", 2)
```

## What changed in the output

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 2, 0]: 3 -> 4
```

## Try a different input position

```python
probe("test_upsample_nearest", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_upsample_nearest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_upsample_nearest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I changed flat indices 2 and 0 of `X` in separate `Upsample` runs. Each run changed 6 entries in `Y`. The first reported coordinates were `[0, 0, 2, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_upsample_nearest`, can `first` tell you how much the two sets of 6 positions overlap? Which indices would you retain?
