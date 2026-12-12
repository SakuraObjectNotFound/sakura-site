---
title: "RNN in ONNX — seq length"
description: "Trace RNN on fixture test_rnn_seq_length at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察循环隐状态。固定 test_rnn_seq_length 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change at one step can propagate into later hidden states. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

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
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rnn_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rnn_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RNN in ONNX — simple rnn defaults](/blog/ai-onnx-simple-rnn-defaults/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Changing `X` produced no difference above tolerance in `Y_h`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
