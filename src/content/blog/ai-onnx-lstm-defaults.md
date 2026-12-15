---
title: "LSTM in ONNX — defaults"
description: "Hold the other inputs fixed in test_lstm_defaults (opset 22) while flat index 3 of X goes from 4 to 5. One number edited, 3 output differences to circle."
pubDate: 2026-01-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX LSTM 的 test_lstm_defaults 样例里，X 展平后下标 3 处的值从 4 改为 5，其余输入不动。只动了一个数，输出却要画 3 个圈才能标完。"
---

The cell state and hidden state carry different information across time.

At flat index 3 in `X`, change `4` to `5`. 3 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 12, 2]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 12, 3]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lstm_defaults", 3)
```

## What changed in the output

```text
X[flat 3]: 4 -> 5
Y_h: [1, 3, 3] -> [1, 3, 3]
changed = 3
first [0, 1, 0]: 0.2560645 -> 0.2957163
```

## Try a different input position

```python
probe("test_lstm_defaults", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 3] -> [1, 3, 3]
changed = 3
first [0, 0, 0]: 0.0952412 -> 0.1338827
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lstm_defaults](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_defaults)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 3 and 0 of `X` in separate `LSTM` runs. Each run changed 3 entries in `Y_h`. The first reported coordinates were `[0, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_lstm_defaults`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
