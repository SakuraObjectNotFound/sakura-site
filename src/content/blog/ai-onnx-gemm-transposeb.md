---
title: "Gemm in ONNX — transposeB"
description: "Trace Gemm on fixture test_gemm_transposeB at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_transposeB 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 9 in `a`, change `0.3834415` to `1.383441`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[3, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[4, 6]` | `0.7781568, 0.8700122, 0.9786183, 0.7991586` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

Explicit node attributes are `{"transB": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_transposeB", 9)
```

## What changed in the output

```text
a[flat 9]: 0.3834415 -> 1.383441
y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 3.144036 -> 3.943195
```

## Try a different input position

```python
probe("test_gemm_transposeB", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 2.774257 -> 3.552414
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_transposeB](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_transposeB)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — transposeA](/blog/ai-onnx-gemm-transposea/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I changed flat indices 9 and 0 of `a` in separate `Gemm` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gemm_transposeB`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
