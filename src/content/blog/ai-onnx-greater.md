---
title: "Greater in ONNX — a one-element change"
description: "Trace Greater on fixture test_greater at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察大于比较。固定 test_greater 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Equality belongs on the false side of a strict greater-than comparison.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `greater` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_greater", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
greater: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_greater](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Greater in ONNX — bcast](/blog/ai-onnx-greater-bcast/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Changing `x` produced no difference above tolerance in `greater`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 60 values in `greater` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
