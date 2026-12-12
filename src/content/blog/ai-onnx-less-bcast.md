---
title: "Less in ONNX — bcast"
description: "Trace Less on fixture test_less_bcast at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察小于比较。固定 test_less_bcast 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The strict boundary excludes equal values.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `less` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_less_bcast", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
less: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_less_bcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_less_bcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Less in ONNX — a one-element change](/blog/ai-onnx-less/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Changing `x` produced no difference above tolerance in `less`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 60 values in `less` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
