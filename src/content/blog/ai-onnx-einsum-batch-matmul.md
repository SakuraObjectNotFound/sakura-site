---
title: "Einsum in ONNX — batch matmul"
description: "Trace Einsum on fixture test_einsum_batch_matmul at opset 12. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 12 号算子集中观察按下标做张量收缩。固定 test_einsum_batch_matmul 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Repeated and omitted index labels determine which axes are summed.

At flat index 15 in `x`, change `0.3336743` to `1.333674`. 4 values change in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[5, 2, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float64` | `[5, 3, 4]` | `0.1549474, 0.3781625, -0.8877857, -1.980796` |

Explicit node attributes are `{"equation": "bij, bjk -> bik"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_batch_matmul", 15)
```

## What changed in the output

```text
x[flat 15]: 0.3336743 -> 1.333674
z: [5, 2, 4] -> [5, 2, 4]
changed = 4
first [2, 1, 0]: -0.7903074 -> -0.8184896
```

## Try a different input position

```python
probe("test_einsum_batch_matmul", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [5, 2, 4] -> [5, 2, 4]
changed = 4
first [0, 0, 0]: -0.2449757 -> -0.09002823
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_batch_matmul](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_batch_matmul)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Einsum in ONNX — transpose](/blog/ai-onnx-einsum-transpose/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 15 and 0 of `x` in separate `Einsum` runs. Each run changed 4 entries in `z`. The first reported coordinates were `[2, 1, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_einsum_batch_matmul`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
