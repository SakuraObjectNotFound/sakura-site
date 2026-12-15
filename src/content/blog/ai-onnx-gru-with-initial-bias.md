---
title: "GRU in ONNX — with initial bias"
description: "One edit in the log, 3 changed output values on the tally. Hold the other inputs fixed in test_gru_with_initial_bias (opset 22) while flat index 4 of X goes from 5 to 6."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 3 行变化要记。在 ONNX GRU 的 test_gru_with_initial_bias 样例里，X 展平后下标 4 处的值从 5 改为 6，其余输入不动。"
---

Update and reset gates determine how a changed input is retained at later steps.

At flat index 4 in `X`, change `5` to `6`. 3 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 9, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 9, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 18]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_with_initial_bias", 4)
```

## What changed in the output

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 3] -> [1, 3, 3]
changed = 3
first [0, 1, 0]: 0.1548234 -> 0.1444881
```

## Try a different input position

```python
probe("test_gru_with_initial_bias", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 3] -> [1, 3, 3]
changed = 3
first [0, 0, 0]: 0.2005366 -> 0.2058683
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gru_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GRU in ONNX — seq length](/blog/ai-onnx-gru-seq-length/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `GRU` runs. Each run changed 3 entries in `Y_h`. The first reported coordinates were `[0, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gru_with_initial_bias`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
