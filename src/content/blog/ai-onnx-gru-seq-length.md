---
title: "GRU in ONNX — seq length"
description: "Who moved? Take attendance and just one output position answers. Hold the other inputs fixed in test_gru_seq_length (opset 22) while flat index 9 of X goes from 10 to 11."
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX GRU 的 test_gru_seq_length 样例里，X 展平后下标 9 处的值从 10 改为 11，其余输入不动。"
---

Update and reset gates determine how a changed input is retained at later steps.

At flat index 9 in `X`, change `10` to `11`. One value changes in `Y_h`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 15, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `R` | `float32` | `[1, 15, 5]` | `-0.4380743, -1.252795, 0.7774904, -1.613898` |
| `B` | `float32` | `[1, 30]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

Explicit node attributes are `{"hidden_size": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_seq_length", 9)
```

## What changed in the output

```text
X[flat 9]: 10 -> 11
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 1
first [0, 0, 2]: 0.3930167 -> 0.3926246
```

## Try a different input position

```python
probe("test_gru_seq_length", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 0, 0]: -0.001306729 -> -0.0002173711
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gru_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GRU in ONNX — batchwise](/blog/ai-onnx-gru-batchwise/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `GRU` fixture. Perturbing `X` at flat index 9 (`10` to `11`) changes one entry in `Y_h`, compared with 5 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gru_seq_length`, use the same starting value at indices 9 and 0 and repeat both runs. Would the counts follow the values or the positions?
