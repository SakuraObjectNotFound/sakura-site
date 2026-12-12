---
title: "RNN in ONNX — simple rnn with initial bias"
description: "Trace RNN on fixture test_simple_rnn_with_initial_bias at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察循环隐状态。固定 test_simple_rnn_with_initial_bias 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change at one step can propagate into later hidden states.

At flat index 4 in `X`, change `5` to `6`. 5 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 5, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 5, 5]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 10]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_with_initial_bias", 4)
```

## What changed in the output

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 1, 0]: 0.9216685 -> 0.9354091
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `Y_h` at `[0, 1, 0]`. It moves from `0.9216685` to `0.9354091`, with 5 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y_h`, 10 of 15 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
