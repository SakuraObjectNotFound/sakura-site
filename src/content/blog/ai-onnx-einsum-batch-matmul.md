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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_batch_matmul](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_batch_matmul)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Einsum in ONNX — transpose](/blog/ai-onnx-einsum-transpose/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `z` at `[2, 1, 0]`. It moves from `-0.7903074` to `-0.8184896`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `z`, 36 of 40 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
