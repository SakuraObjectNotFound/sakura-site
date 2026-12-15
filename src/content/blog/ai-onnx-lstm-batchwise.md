---
title: "LSTM in ONNX — batchwise"
description: "One edit in the log, 14 changed output values on the tally. In test_lstm_batchwise (opset 22), flat index 3 of X goes from 4 to 5."
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 14 行变化要记。ONNX LSTM（opset 22，test_lstm_batchwise）中，X 展平后下标 3 处的值从 4 改为 5。"
---

The cell state and hidden state carry different information across time.

At flat index 3 in `X`, change `4` to `5`. 7 values change in `Y`. 7 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 28, 2]` | `0.3, 0.3, 0.3, 0.3` |
| `R` | `float32` | `[1, 28, 7]` | `0.3, 0.3, 0.3, 0.3` |

Explicit node attributes are `{"hidden_size": 7, "layout": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lstm_batchwise", 3)
```

## What changed in the output

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 7] -> [3, 1, 1, 7]
changed = 7
first [1, 0, 0, 0]: 0.6223932 -> 0.6575506
Y_h: [3, 1, 7] -> [3, 1, 7]
changed = 7
first [1, 0, 0]: 0.6223932 -> 0.6575506
```

## Try a different input position

```python
probe("test_lstm_batchwise", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3, 1, 1, 7] -> [3, 1, 1, 7]
changed = 7
first [0, 0, 0, 0]: 0.3336926 -> 0.4344973
Y_h: [3, 1, 7] -> [3, 1, 7]
changed = 7
first [0, 0, 0]: 0.3336926 -> 0.4344973
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lstm_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LSTM in ONNX — defaults](/blog/ai-onnx-lstm-defaults/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 3 and 0 of `X` in separate `LSTM` runs. Each run changed 7 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_lstm_batchwise`, can `first` tell you how much the two sets of 7 positions overlap? Which indices would you retain?
