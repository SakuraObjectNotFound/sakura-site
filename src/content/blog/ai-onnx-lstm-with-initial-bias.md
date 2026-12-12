---
title: "LSTM in ONNX — with initial bias"
description: "Trace LSTM on fixture test_lstm_with_initial_bias at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察长短期记忆状态。固定 test_lstm_with_initial_bias 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The cell state and hidden state carry different information across time.

At flat index 4 in `X`, change `5` to `6`. 4 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 16, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 16, 4]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 32]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lstm_with_initial_bias", 4)
```

## What changed in the output

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 1, 0]: 0.5367278 -> 0.5571486
```

## Try a different input position

```python
probe("test_lstm_with_initial_bias", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 0, 0]: 0.2560645 -> 0.2957163
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lstm_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LSTM in ONNX — batchwise](/blog/ai-onnx-lstm-batchwise/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `LSTM` runs. Each run changed 4 entries in `Y_h`. The first reported coordinates were `[0, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_lstm_with_initial_bias`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
