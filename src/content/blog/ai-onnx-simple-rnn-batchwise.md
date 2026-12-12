---
title: "RNN in ONNX — simple rnn batchwise"
description: "Trace RNN on fixture test_simple_rnn_batchwise at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察循环隐状态。固定 test_simple_rnn_batchwise 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change at one step can propagate into later hidden states. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 3 in `X`, change `4` to `5`. 4 values change in `Y`. 4 values change in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 4, 2]` | `0.5, 0.5, 0.5, 0.5` |
| `R` | `float32` | `[1, 4, 4]` | `0.5, 0.5, 0.5, 0.5` |

Explicit node attributes are `{"hidden_size": 4, "layout": 1}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_batchwise", 3)
```

## What changed in the output

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 4] -> [3, 1, 1, 4]
changed = 4
first [1, 0, 0, 0]: 0.9981779 -> 0.9993293
Y_h: [3, 1, 4] -> [3, 1, 4]
changed = 4
first [1, 0, 0]: 0.9981779 -> 0.9993293
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RNN in ONNX — seq length](/blog/ai-onnx-rnn-seq-length/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `Y` at `[1, 0, 0, 0]`. It moves from `0.9981779` to `0.9993293`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
