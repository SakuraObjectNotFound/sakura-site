---
title: "BitwiseAnd in ONNX — i16 3d"
description: "Trace BitwiseAnd on fixture test_bitwise_and_i16_3d at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按位与。固定 test_bitwise_and_i16_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A cleared bit in the mask suppresses that bit in the result.

At flat index 30 in `x`, change `16946` to `16947`. All values in `bitwiseand` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |
| `y` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_and_i16_3d", 30)
```

## What changed in the output

```text
x[flat 30]: 16946 -> 16947
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_i16_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_i16_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Changing `x` produced no difference above tolerance in `bitwiseand`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 60 values in `bitwiseand` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
