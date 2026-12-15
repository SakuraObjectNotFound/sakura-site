---
title: "RNN in ONNX — seq length"
description: "In test_rnn_seq_length (opset 22), flat index 9 of X goes from 10 to 11. Yes, the edit went through. Every output difference is within tolerance."
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX RNN（opset 22，test_rnn_seq_length）中，X 展平后下标 9 处的值从 10 改为 11。先别怀疑没按保存，差异确实全在容差以内。"
---

A change at one step can propagate into later hidden states.

At flat index 9 in `X`, change `10` to `11`. All values in `Y_h` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 5, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `R` | `float32` | `[1, 5, 5]` | `0.3336743, 1.494079, -0.2051583, 0.3130677` |
| `B` | `float32` | `[1, 10]` | `-1.048553, -1.420018, -1.70627, 1.950775` |

Explicit node attributes are `{"hidden_size": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rnn_seq_length", 9)
```

## What changed in the output

```text
X[flat 9]: 10 -> 11
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 0
```

## Try a different input position

```python
probe("test_rnn_seq_length", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rnn_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rnn_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RNN in ONNX — simple rnn defaults](/blog/ai-onnx-simple-rnn-defaults/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

In `RNN`, neither the first edit (`10` to `11`) nor the second (`1` to `2`) changed `Y_h` beyond tolerance. That covers just two changes, at indices 9 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_rnn_seq_length`. Which value would you change first to make at least one difference visible in `Y_h`, and why?
