---
title: "Einsum in ONNX — transpose"
description: "Trace Einsum on fixture test_einsum_transpose at opset 12. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 12 号算子集中观察按下标做张量收缩。固定 test_einsum_transpose 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Repeated and omitted index labels determine which axes are summed.

At flat index 6 in `x`, change `0.9500884` to `1.950088`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"equation": "ij->ji"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_transpose", 6)
```

## What changed in the output

```text
x[flat 6]: 0.9500884 -> 1.950088
y: [4, 3] -> [4, 3]
changed = 1
first [2, 1]: 0.9500884 -> 1.950088
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_transpose](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_transpose)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Einsum in ONNX — inner prod](/blog/ai-onnx-einsum-inner-prod/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `y` at `[2, 1]`. It moves from `0.9500884` to `1.950088`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 11 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
