---
title: "Momentum in ONNX — a one-element change"
description: "One edit in the log, 2 changed output values on the tally. Hold the other inputs fixed in test_momentum (opset 1) while flat index 0 of R goes from 0.1 to 1.1."
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 2 行变化要记。在 ONNX Momentum 的 test_momentum 样例里，R 展平后下标 0 处的值从 0.1 改为 1.1，其余输入不动。"
---

A change to an optimizer input can appear in both the parameter and its carried state.

At flat index 0 in `R`, change `0.1` to `1.1`. 2 values change in `X_new`. All values in `V_new` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[2]` | `1.2, 2.8` |
| `G` | `float32` | `[2]` | `-0.94, -2.5` |
| `V` | `float32` | `[2]` | `1.7, 3.6` |

Explicit node attributes are `{"alpha": 0.949999988079071, "beta": 0.10000000149011612, "mode": "standard", "norm_coefficient": 0.0010000000474974513}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_momentum", 0)
```

## What changed in the output

```text
R[flat 0]: 0.1 -> 1.1
X_new: [2] -> [2]
changed = 2
first [0]: 1.13238 -> 0.45618
V_new: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_momentum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_momentum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Momentum in ONNX — nesterov momentum](/blog/ai-onnx-nesterov-momentum/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I would put the first checkpoint on `X_new` at `[0]`. It moves from `1.13238` to `0.45618`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider

In `test_momentum`, replace the single input value while preserving its type and shape. Which output would you examine first?
