---
title: "GRU in ONNX — seq length"
description: "Trace GRU on fixture test_gru_seq_length at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察门控循环状态。固定 test_gru_seq_length 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-05-20. First published on 2026-12-12.

Update and reset gates determine how a changed input is retained at later steps. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 15, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `R` | `float32` | `[1, 15, 5]` | `-0.4380743, -1.252795, 0.7774904, -1.613898` |
| `B` | `float32` | `[1, 30]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

Explicit node attributes are `{"hidden_size": 5}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_seq_length", 9)
```

## See which outputs respond

```text
X[flat 9]: 10 -> 11
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 1
first [0, 0, 2]: 0.3930167 -> 0.3926246
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gru_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GRU in ONNX — batchwise](/blog/ai-onnx-gru-batchwise/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `Y_h` at `[0, 0, 2]`. It moves from `0.3930167` to `0.3926246`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
