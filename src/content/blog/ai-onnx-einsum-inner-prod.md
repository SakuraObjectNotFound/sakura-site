---
title: "Einsum in ONNX — inner prod"
description: "Trace Einsum on fixture test_einsum_inner_prod at opset 12. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 12 号算子集中观察按下标做张量收缩。固定 test_einsum_inner_prod 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Repeated and omitted index labels determine which axes are summed.

At flat index 2 in `x`, change `0.978738` to `1.978738`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float64` | `[5]` | `-0.9772779, 0.9500884, -0.1513572, -0.1032189` |

Explicit node attributes are `{"equation": "i,i"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_inner_prod", 2)
```

## What changed in the output

```text
x[flat 2]: 0.978738 -> 1.978738
z: [] -> []
changed = 1
first []: -0.9564096 -> -1.107767
```

## Try a different input position

```python
probe("test_einsum_inner_prod", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [] -> []
changed = 1
first []: -0.9564096 -> -1.933687
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_inner_prod](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_inner_prod)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Einsum in ONNX — batch diagonal](/blog/ai-onnx-einsum-batch-diagonal/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Edits at flat indices 2 and 0 both reach `[]` in `z`. Its original value of `-0.9564096` becomes `-1.107767` and `-1.933687` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_einsum_inner_prod`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
