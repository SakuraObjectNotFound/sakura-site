---
title: "Gemm in ONNX — beta"
description: "Trace Gemm on fixture test_gemm_beta at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_beta 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 7 in `a`, change `0.891773` to `1.891773`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 7]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[7, 4]` | `0.07103606, 0.0871293, 0.0202184, 0.8326198` |
| `c` | `float32` | `[1, 4]` | `0.6976312, 0.06022547, 0.6667667, 0.6706378` |

Explicit node attributes are `{"beta": 0.5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_beta", 7)
```

## What changed in the output

```text
a[flat 7]: 0.891773 -> 1.891773
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 2.476617 -> 2.547653
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_beta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_beta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `y` at `[1, 0]`. It moves from `2.476617` to `2.547653`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 4 of 8 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
