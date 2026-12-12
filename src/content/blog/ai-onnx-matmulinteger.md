---
title: "MatMulInteger in ONNX — a one-element change"
description: "Trace MatMulInteger on fixture test_matmulinteger at opset 10. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 10 号算子集中观察整数矩阵乘法。固定 test_matmulinteger 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Read the integer accumulator and zero points before comparing with a floating-point result.

At flat index 6 in `A`, change `9` to `10`. 2 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `A` | `uint8` | `[4, 3]` | `11, 7, 3, 10` |
| `B` | `uint8` | `[3, 2]` | `1, 4, 2, 5` |
| `a_zero_point` | `uint8` | `[1]` | `12` |
| `b_zero_point` | `uint8` | `[1]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmulinteger", 6)
```

## What changed in the output

```text
A[flat 6]: 9 -> 10
Y: [4, 2] -> [4, 2]
changed = 2
first [2, 0]: -50 -> -49
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmulinteger](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmulinteger)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `Y` at `[2, 0]`. It moves from `-50` to `-49`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 6 of 8 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
