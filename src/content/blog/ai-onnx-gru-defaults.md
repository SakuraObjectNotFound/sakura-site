---
title: "GRU in ONNX — defaults"
description: "Trace GRU on fixture test_gru_defaults at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察门控循环状态。固定 test_gru_defaults 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Update and reset gates determine how a changed input is retained at later steps.

At flat index 3 in `X`, change `4` to `5`. 5 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 15, 2]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 15, 5]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_defaults", 3)
```

## What changed in the output

```text
X[flat 3]: 4 -> 5
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 1, 0]: 0.2005366 -> 0.2058683
```

## Try a different input position

```python
probe("test_gru_defaults", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 0, 0]: 0.1239703 -> 0.1524782
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gru_defaults](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_defaults)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 3 and 0 of `X` in separate `GRU` runs. Each run changed 5 entries in `Y_h`. The first reported coordinates were `[0, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gru_defaults`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
