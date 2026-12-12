---
title: "GRU in ONNX — with initial bias"
description: "Trace GRU on fixture test_gru_with_initial_bias at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察门控循环状态。固定 test_gru_with_initial_bias 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-12-01. First published on 2026-12-12.

Update and reset gates determine how a changed input is retained at later steps. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 9, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 9, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 18]` | `0.1, 0.1, 0.1, 0.1` |

Explicit node attributes are `{"hidden_size": 3}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_with_initial_bias", 4)
```

## See which outputs respond

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 3] -> [1, 3, 3]
changed = 3
first [0, 1, 0]: 0.1548234 -> 0.1444881
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gru_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GRU in ONNX — seq length](/blog/ai-onnx-gru-seq-length/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `Y_h` at `[0, 1, 0]`. It moves from `0.1548234` to `0.1444881`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
