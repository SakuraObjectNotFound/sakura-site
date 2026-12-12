---
title: "QuantizeLinear in ONNX — blocked symmetric"
description: "Trace QuantizeLinear on fixture test_quantizelinear_blocked_symmetric at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察线性量化。固定 test_quantizelinear_blocked_symmetric 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 6 in `x`, change `4` to `5`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `6, -8, -10, 5` |
| `y_scale` | `float32` | `[3, 2]` | `1.5, 2.5, 3, 4.9` |

Explicit node attributes are `{"axis": 1, "block_size": 2, "output_dtype": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_blocked_symmetric", 6)
```

## What changed in the output

```text
x[flat 6]: 4 -> 5
y: [3, 4] -> [3, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_blocked_symmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_blocked_symmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [QuantizeLinear in ONNX — e4m3fn](/blog/ai-onnx-quantizelinear-e4m3fn/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Changing `x` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 12 values in `y` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
