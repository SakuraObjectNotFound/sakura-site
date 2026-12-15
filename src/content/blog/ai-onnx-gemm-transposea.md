---
title: "Gemm in ONNX — transposeA"
description: "Spot the difference gets busy with 4 changed output values. Hold the other inputs fixed in test_gemm_transposeA (opset 13) while flat index 9 of a goes from 0.3834415 to 1.383441."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX Gemm 的 test_gemm_transposeA 样例里，a 展平后下标 9 处的值从 0.3834415 改为 1.383441，其余输入不动。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 9 in `a`, change `0.3834415` to `1.383441`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[6, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[6, 4]` | `0.7781568, 0.8700122, 0.9786183, 0.7991586` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

Explicit node attributes are `{"transA": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_transposeA", 9)
```

## What changed in the output

```text
a[flat 9]: 0.3834415 -> 1.383441
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9355881 -> 1.200143
```

## Try a different input position

```python
probe("test_gemm_transposeA", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9355881 -> 1.713745
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_transposeA](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_transposeA)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — beta](/blog/ai-onnx-gemm-beta/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 9 and 0 of `a` in separate `Gemm` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[0, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gemm_transposeA`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
