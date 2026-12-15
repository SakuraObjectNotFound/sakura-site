---
title: "RNN in ONNX — simple rnn defaults"
description: "One input stands up. 4 output positions follow. In test_simple_rnn_defaults (opset 22), flat index 3 of X goes from 4 to 5."
pubDate: 2026-06-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 4 处跟着起身。ONNX RNN（opset 22，test_simple_rnn_defaults）中，X 展平后下标 3 处的值从 4 改为 5。"
---

A change at one step can propagate into later hidden states.

At flat index 3 in `X`, change `4` to `5`. 4 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 4, 2]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 4, 4]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_defaults", 3)
```

## What changed in the output

```text
X[flat 3]: 4 -> 5
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 1, 0]: 0.6043678 -> 0.6640368
```

## Try a different input position

```python
probe("test_simple_rnn_defaults", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 0, 0]: 0.2913126 -> 0.379949
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_defaults](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_defaults)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RNN in ONNX — simple rnn with initial bias](/blog/ai-onnx-simple-rnn-with-initial-bias/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 3 and 0 of `X` in separate `RNN` runs. Each run changed 4 entries in `Y_h`. The first reported coordinates were `[0, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_simple_rnn_defaults`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
